from __future__ import annotations

import csv
import calendar
import os
from .sector_etf import reviewed_funds, validate_sector_etf_assignments
from dataclasses import dataclass
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo


ROOT_DIR = Path(__file__).resolve().parents[2]
SCRIPTS_DIR = ROOT_DIR / "scripts"
STOCK_LIST_FILE = SCRIPTS_DIR / "stock_list.csv"
OUTPUT_JSON_FILE = ROOT_DIR / "public" / "data" / "dashboard.json"
SUPPORTED_ADJUSTMENTS = ("adjusted", "raw")
NEW_YORK_TZ = ZoneInfo("America/New_York")


@dataclass(frozen=True)
class WatchlistItem:
    code: str
    name: str
    symbol: str
    asset_type: str
    watchlist: str = "original"
    tier: str = ""
    trading_status: str = "active"
    status_note: str = ""
    business: str = ""
    pool: bool = False
    sector_etf: str = ""
    quality: bool = False
    quality_class: str = ""
    quality_rating: str = ""
    quality_rating_reviewed_at: str = ""


@dataclass(frozen=True)
class RuntimeConfig:
    root_dir: Path
    stock_list_file: Path
    output_json_file: Path
    watchlist: list[WatchlistItem]
    adjustments: tuple[str, ...]
    updated_at: str
    start_date: str
    end_date: str
    year_start: str


def get_new_york_now() -> datetime:
    return datetime.now(NEW_YORK_TZ)


def build_runtime_config(today: date | None = None) -> RuntimeConfig:
    market_today = today or get_new_york_now().date()
    if os.environ.get("DASHBOARD_TARGET_DATE"):
        market_today = datetime.strptime(os.environ["DASHBOARD_TARGET_DATE"], "%Y%m%d").date()
    year_start = date(market_today.year, 1, 1)
    history_start = date(market_today.year - 5, market_today.month,
                         min(market_today.day, calendar.monthrange(market_today.year - 5, market_today.month)[1]))

    return RuntimeConfig(
        root_dir=ROOT_DIR,
        stock_list_file=STOCK_LIST_FILE,
        output_json_file=OUTPUT_JSON_FILE,
        watchlist=load_watchlist(STOCK_LIST_FILE),
        adjustments=SUPPORTED_ADJUSTMENTS,
        updated_at=get_new_york_now().isoformat(timespec="minutes"),
        start_date=history_start.isoformat(),
        # yfinance treats end as exclusive, so request tomorrow to include today.
        end_date=(market_today + timedelta(days=1)).isoformat(),
        year_start=year_start.strftime("%Y%m%d"),
    )


def load_watchlist(path: Path) -> list[WatchlistItem]:
    with path.open("r", encoding="utf-8-sig", newline="") as file:
        reader = csv.DictReader(file)
        items = []
        for row_number, row in enumerate(reader, start=2):
            code = (row.get("code") or "").strip().upper()
            name = (row.get("name") or "").strip()
            symbol = (row.get("symbol") or code).strip().upper()
            asset_type = (row.get("asset_type") or "stock").strip().lower()
            watchlist = row.get("watchlist", "original").strip()
            tier = (row.get("tier") or "").strip().upper()
            trading_status = (row.get("trading_status") or "active").strip()
            status_note = (row.get("status_note") or "").strip()
            quality_value = (row.get("quality") or "").strip()
            quality_class = (row.get("quality_class") or "").strip()
            quality_rating = (row.get("quality_rating") or "").strip()
            rating_date = (row.get("quality_rating_reviewed_at") or "").strip()
            if quality_rating not in {'', 'S', 'A', 'B'} or (quality_rating and quality_value != 'quality') or (quality_class and quality_rating):
                raise RuntimeError(f"Invalid quality rating on row {row_number} in {path}")
            if quality_rating:
                try:
                    valid_rating_date = date.fromisoformat(rating_date)
                except ValueError as error:
                    raise RuntimeError(f"Missing quality rating date on row {row_number} in {path}") from error
                if valid_rating_date.isoformat() != rating_date or valid_rating_date > get_new_york_now().date():
                    raise RuntimeError(f"Invalid quality rating date on row {row_number} in {path}")
            elif rating_date:
                raise RuntimeError(f"Unexpected quality rating date on row {row_number} in {path}")
            if quality_class not in {'', 'Q', 'R', 'C'} or (quality_class and quality_value != 'quality'):
                raise RuntimeError(f"Invalid quality classification on row {row_number} in {path}")
            if quality_value not in {"", "quality"}:
                raise RuntimeError(f"Unsupported quality membership on row {row_number} in {path}")
            pool_value = (row.get("pool") or "").strip()
            if pool_value not in {"", "tradingview"}:
                raise RuntimeError(f"Unsupported pool on row {row_number} in {path}")
            if pool_value and tier:
                raise RuntimeError(f"Pool and active list membership overlap on row {row_number} in {path}")
            if trading_status not in {"active", "suspended"}:
                raise RuntimeError(f"Unsupported trading_status on row {row_number} in {path}")
            if watchlist not in {"", "original"} or tier not in {"", "A", "B", "C"}:
                raise RuntimeError(f"Unsupported list membership on row {row_number} in {path}")
            if not watchlist and not tier and not pool_value and not quality_value:
                raise RuntimeError(f"Missing list membership on row {row_number} in {path}")
            if not code:
                continue
            if asset_type not in {"stock", "etf", "index", "crypto"}:
                raise RuntimeError(f"Unsupported asset_type '{asset_type}' on row {row_number} in {path}")
            items.append(
                WatchlistItem(
                    code=code,
                    name=name or code,
                    symbol=symbol,
                    asset_type=asset_type,
                    watchlist=watchlist,
                    tier=tier,
                    trading_status=trading_status,
                    status_note=status_note,
                    business=(row.get("business") or "").strip(),
                    pool=pool_value == "tradingview",
                    quality=quality_value == "quality",
                    quality_class=quality_class,
                    quality_rating=quality_rating,
                    quality_rating_reviewed_at=rating_date,
                    sector_etf=(row.get("sector_etf") or "").strip(),
                )
            )

    if not items:
        raise RuntimeError(f"No watchlist rows found in {path}")

    seen: set[str] = set()
    duplicate_codes: set[str] = set()
    for item in items:
        if item.sector_etf and (item.asset_type != "stock" or item.sector_etf not in reviewed_funds()):
            raise RuntimeError(f"Invalid sector ETF for {item.code}: {item.sector_etf}")
        if item.code in seen:
            duplicate_codes.add(item.code)
        seen.add(item.code)
    if duplicate_codes:
        raise RuntimeError(f"Duplicate display codes in {path}: {', '.join(sorted(duplicate_codes))}")
    if path.resolve() == STOCK_LIST_FILE.resolve():
        validate_sector_etf_assignments(items)
    return items
