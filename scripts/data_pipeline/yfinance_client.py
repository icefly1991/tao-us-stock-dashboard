from __future__ import annotations

from dataclasses import dataclass, field
from math import ceil
import hashlib
from io import StringIO
import os
from pathlib import Path
import time
from typing import Any

import pandas as pd
import yfinance as yf

from .config import RuntimeConfig, WatchlistItem
from .indicators import build_metrics, merge_name_and_metrics, build_rsi_history, normalize_history
from .history import build_chart_history
from .diagnostics import DiagnosticSession
from .sector_etf import sector_etf_holding


class IncompleteLatestBarError(ValueError):
    """A returned session exists but is missing required ranking prices."""


@dataclass(frozen=True)
class PipelineRunResult:
    rows_by_adjustment: dict[str, list[dict[str, Any]]]
    errors: list[dict[str, str]]
    latest_trade_date: str | None
    successful_stocks: int
    failed_stocks: int
    histories: dict[str, dict[str, dict[str, Any]]] = field(default_factory=dict)
    history_errors: list[dict[str, str]] = field(default_factory=list)
    incomplete_latest_errors: list[dict[str, str]] = field(default_factory=list)


class YFinancePipelineClient:
    def __init__(self, config: RuntimeConfig) -> None:
        self.config = config
        cache_dir = config.root_dir / ".cache" / "yfinance"
        cache_dir.mkdir(parents=True, exist_ok=True)
        yf.set_tz_cache_location(str(cache_dir))
        self.session = DiagnosticSession()

    def build_adjustment_rows(self) -> PipelineRunResult:
        rows_by_adjustment = {adjustment: [] for adjustment in self.config.adjustments}
        errors: list[dict[str, str]] = []
        latest_trade_date: str | None = None
        latest_any_date: str | None = None
        successful_codes: set[str] = set()
        failed_codes: set[str] = set()
        histories = {adjustment: {} for adjustment in self.config.adjustments}
        history_errors = []
        incomplete_latest_errors = []

        active_items = [item for item in self.config.watchlist if item.trading_status == "active"]
        symbols = [item.symbol for item in active_items]
        try:
            history = self.download_history(symbols) if symbols else pd.DataFrame()
        except Exception as exc:  # noqa: BLE001
            history = pd.DataFrame()
            errors.append({"code": "*", "name": "批量下载", "error": str(exc)})

        market_dates: dict[str, str] = {}
        if isinstance(history, pd.DataFrame) and not history.empty:
            for item in active_items:
                if item.asset_type == "crypto":
                    continue
                try:
                    # Check the untrimmed latest row first. A missing new price must
                    # still block publication under the latest-bar safety rule.
                    frame = extract_symbol_frame(history, item.symbol, adjusted=True)
                    market_dates[item.code] = str(frame["trade_date"].max())
                except IncompleteLatestBarError as exc:
                    incomplete_latest_errors.append({"code": item.code, "error": str(exc)})
                except (KeyError, ValueError):
                    # The ordinary per-symbol pass below reports missing symbols.
                    pass
        common_date = choose_common_market_date(active_items, market_dates)
        if common_date:
            covered = sum(date >= common_date for date in market_dates.values())
            ahead = sum(date > common_date for date in market_dates.values())
            print(f"Common market date: {common_date}; covered={covered}/{len(market_dates)}; "
                  f"later symbol dates deferred={ahead}")
            market_history = history.loc[pd.to_datetime(history.index).strftime("%Y%m%d") <= common_date]
        else:
            market_history = history

        for item in active_items:
            item_failed = False
            item_history = history if item.asset_type == "crypto" else market_history
            for adjustment in self.config.adjustments:
                try:
                    row, trade_date = self.build_row(item, item_history, adjustment)
                    rows_by_adjustment[adjustment].append(row)
                    latest_any_date = max_known_trade_date(latest_any_date, trade_date)
                    if item.asset_type != "crypto":
                        latest_trade_date = max_known_trade_date(latest_trade_date, trade_date)
                    try:
                        chart_frame = extract_symbol_frame(item_history, item.symbol, adjustment == "adjusted", include_ohlcv=True)
                        chart = build_chart_history(chart_frame, item.code, adjustment, self.config.updated_at, self.config.start_date)
                        if chart["actual_end"].replace("-", "") != trade_date:
                            raise ValueError("Chart and ranking last dates differ.")
                        ranking_frame = normalize_history(extract_symbol_frame(item_history, item.symbol, adjustment == "adjusted"))
                        chart["rsi_history"] = build_rsi_history(ranking_frame)
                        histories[adjustment][item.code] = chart
                        row["history_available"] = True
                    except Exception as exc:
                        row["history_available"] = False
                        history_errors.append({"code": item.code, "error": f"{adjustment}: {exc}"})
                except Exception as exc:  # noqa: BLE001
                    item_failed = True
                    if isinstance(exc, IncompleteLatestBarError):
                        incomplete_latest_errors.append({"code": item.code, "error": f"{adjustment}: {exc}"})
                    errors.append(
                        {
                            "code": item.code,
                            "name": item.name,
                            "error": f"{adjustment}: {exc}",
                        }
                    )
            if item_failed:
                failed_codes.add(item.code)
            else:
                successful_codes.add(item.code)

        return PipelineRunResult(
            rows_by_adjustment=rows_by_adjustment,
            errors=errors,
            # Prefer the latest regular-market date so weekend crypto bars do not
            # make the US stock data appear fresher than it is.
            latest_trade_date=common_date or latest_trade_date or latest_any_date,
            successful_stocks=len(successful_codes),
            failed_stocks=len(failed_codes),
            histories=histories,
            history_errors=history_errors,
            incomplete_latest_errors=incomplete_latest_errors,
        )

    def download_history(self, symbols: list[str]) -> pd.DataFrame:
        target = os.environ.get("DASHBOARD_TARGET_DATE")
        cache_dir = os.environ.get("DASHBOARD_RETRY_CACHE")
        if target and cache_dir:
            return self.download_with_cache(symbols, target, Path(cache_dir))
        return self.fetch_history(symbols)

    def download_with_cache(self, symbols, target, directory):
        """Reuse only complete target-session series; retry all other symbols."""
        directory.mkdir(parents=True, exist_ok=True)
        frames = {}
        pending = []

        def path(symbol):
            key = f"{symbol}:{self.config.start_date}:{self.config.end_date}:{target}"
            return directory / (hashlib.sha256(key.encode()).hexdigest() + ".json")

        def complete(frame, symbol):
            candidate = pd.concat({symbol: frame}, axis=1)
            latest = extract_symbol_frame(candidate, symbol, adjusted=True, include_ohlcv=True)["trade_date"].max()
            return latest == target

        for symbol in symbols:
            try:
                frame = pd.read_json(StringIO(path(symbol).read_text(encoding="utf-8")), orient="split")
                frame.index = pd.to_datetime(frame.index)
                frame.index.name = "Date"
                if not complete(frame, symbol):
                    raise ValueError("Cached session is not complete")
                frames[symbol] = frame
            except (OSError, ValueError, KeyError, TypeError):
                pending.append(symbol)
        print(f"Target-session cache: reused={len(frames)}; fetching={len(pending)}")
        if pending:
            downloaded = self.fetch_history(pending)
            for symbol in pending:
                if isinstance(downloaded.columns, pd.MultiIndex):
                    if symbol not in downloaded.columns.get_level_values(0):
                        continue
                    frame = downloaded[symbol].copy()
                else:
                    frame = downloaded.copy()
                frames[symbol] = frame
                try:
                    if complete(frame, symbol):
                        path(symbol).write_text(frame.to_json(orient="split", date_format="iso", double_precision=15), encoding="utf-8")
                except (OSError, ValueError, KeyError, TypeError):
                    # Partial responses still reach the existing price safety gate.
                    pass
        return pd.concat(frames, axis=1) if frames else pd.DataFrame()

    def fetch_history(self, symbols: list[str]) -> pd.DataFrame:
        retry_delays = (0, 15, 45)
        for attempt, delay in enumerate(retry_delays, start=1):
            if delay:
                print(f"yfinance download retry {attempt}/{len(retry_delays)} after {delay}s")
                time.sleep(delay)
            frame = yf.download(
                tickers=symbols,
                start=self.config.start_date,
                end=self.config.end_date,
                interval="1d",
                group_by="ticker",
                auto_adjust=False,
                repair=False,
                actions=False,
                # Concurrent requests can trigger Yahoo throttling and lock its cache database.
                threads=False,
                progress=False,
                multi_level_index=True,
                timeout=30,
                session=self.session,
            )
            if frame is not None and not frame.empty:
                return frame
        raise RuntimeError("yfinance returned no rows after three attempts.")

    def build_row(
        self,
        item: WatchlistItem,
        downloaded: pd.DataFrame,
        adjustment: str,
    ) -> tuple[dict[str, Any], str]:
        frame = extract_symbol_frame(
            downloaded,
            item.symbol,
            adjusted=adjustment == "adjusted",
        )
        trade_date = str(frame["trade_date"].astype(str).max())
        target = os.environ.get("DASHBOARD_TARGET_DATE")
        if target and item.asset_type != "crypto" and trade_date != target:
            raise ValueError(f"Target session {target} unavailable for {item.symbol}; last usable {trade_date}")
        metrics = build_metrics(frame, self.config.year_start)
        row = merge_name_and_metrics(item.code, item.name, metrics)
        row["business"] = item.business
        if item.quality_class:
            row["quality_class"] = item.quality_class
        if item.quality_rating:
            row["quality_rating"] = item.quality_rating
            row["quality_rating_reviewed_at"] = item.quality_rating_reviewed_at
        row["sector_etf"] = item.sector_etf
        row["sector_etf_holding"] = sector_etf_holding(item.code, item.symbol, item.sector_etf)
        row["symbol"] = item.symbol
        row["asset_type"] = item.asset_type
        row["adjustment"] = adjustment
        return row, trade_date


def choose_common_market_date(items: list[WatchlistItem], latest: dict[str, str]) -> str | None:
    """Choose the newest date reached by at least 80% of each market collection."""
    groups = (
        [item.code for item in items if item.asset_type != "crypto"],
        [item.code for item in items if item.asset_type != "crypto" and item.watchlist == "original"],
        [item.code for item in items if item.asset_type != "crypto" and item.tier],
        [item.code for item in items if item.asset_type != "crypto" and item.pool],
    )
    cutoffs = []
    for group in groups:
        dates = sorted((latest[code] for code in group if code in latest), reverse=True)
        if dates:
            cutoffs.append(dates[ceil(len(dates) * 0.8) - 1])
    return min(cutoffs) if cutoffs else None


def extract_symbol_frame(downloaded: pd.DataFrame, symbol: str, adjusted: bool, include_ohlcv: bool = False) -> pd.DataFrame:
    if downloaded is None or downloaded.empty:
        raise ValueError("No history returned by yfinance.")

    if isinstance(downloaded.columns, pd.MultiIndex):
        first_level = downloaded.columns.get_level_values(0)
        second_level = downloaded.columns.get_level_values(1)
        if symbol in first_level:
            frame = downloaded[symbol].copy()
        elif symbol in second_level:
            frame = downloaded.xs(symbol, axis=1, level=1).copy()
        else:
            raise ValueError(f"Ticker '{symbol}' was not returned by yfinance.")
    else:
        frame = downloaded.copy()

    frame = frame.reset_index()
    date_column = "Date" if "Date" in frame.columns else "Datetime"
    required_columns = {date_column, "Close", "High", "Low"}
    if adjusted:
        required_columns.add("Adj Close")
    if include_ohlcv:
        required_columns.add("Open")
    missing = required_columns.difference(frame.columns)
    if missing:
        raise ValueError(f"Missing yfinance columns: {', '.join(sorted(missing))}")

    # Inspect before dropna: otherwise an incomplete new session silently falls
    # back to an older close and is incorrectly counted as a successful update.
    # Ignore all-empty rows introduced by the multi-symbol/crypto date union.
    price_columns = [column for column in ("Open", "High", "Low", "Close", "Adj Close") if column in frame]
    prices_present = frame[price_columns].apply(pd.to_numeric, errors="coerce").notna().any(axis=1)
    if "Volume" in frame:
        prices_present |= pd.to_numeric(frame["Volume"], errors="coerce").gt(0)
    sessions = frame.loc[prices_present].sort_values(date_column)
    if not sessions.empty:
        latest = sessions.iloc[-1]
        ranking_columns = ["Close", "High", "Low"] + (["Adj Close"] if adjusted else [])
        missing_prices = [column for column in ranking_columns if pd.isna(pd.to_numeric(latest[column], errors="coerce"))]
        if missing_prices:
            complete = sessions[ranking_columns].apply(pd.to_numeric, errors="coerce").notna().all(axis=1)
            previous = sessions.loc[complete, date_column]
            last_valid = pd.Timestamp(previous.iloc[-1]).strftime("%Y-%m-%d") if not previous.empty else "none"
            session_date = pd.Timestamp(latest[date_column]).strftime("%Y-%m-%d")
            raise IncompleteLatestBarError(
                f"Yahoo daily prices incomplete: symbol={symbol}, session={session_date}, "
                f"missing={','.join(missing_prices)}, last_usable={last_valid}. "
                "The latest session cannot be replaced with an older daily bar.")

    if adjusted:
        raw_close = pd.to_numeric(frame["Close"], errors="coerce")
        factor = pd.to_numeric(frame["Adj Close"], errors="coerce") / raw_close
        for column in (("Open", "Close", "High", "Low") if include_ohlcv else ("Close", "High", "Low")):
            frame[column] = pd.to_numeric(frame[column], errors="coerce") * factor

    if include_ohlcv:
        frame["Volume"] = pd.to_numeric(frame.get("Volume", pd.Series(float("nan"), index=frame.index)), errors="coerce")
    frame = frame.rename(columns={date_column: "trade_date", "Close": "close", "High": "high", "Low": "low", "Open": "open", "Volume": "volume"})
    prices = ["close", "high", "low"] + (["open"] if include_ohlcv else [])
    frame = frame[["trade_date", *prices, *(["volume"] if include_ohlcv else [])]].dropna(subset=prices)
    frame["trade_date"] = pd.to_datetime(frame["trade_date"]).dt.strftime("%Y%m%d")
    if frame.empty:
        raise ValueError(f"Ticker '{symbol}' has no usable daily bars.")
    return frame


def max_known_trade_date(current: str | None, candidate: str | None) -> str | None:
    if not candidate:
        return current
    if not current:
        return candidate
    return max(current, candidate)
