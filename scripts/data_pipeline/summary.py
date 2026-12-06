from __future__ import annotations

from datetime import datetime
from typing import Any
from zoneinfo import ZoneInfo

from .config import WatchlistItem
from .sector_etf import sector_etf_holding


NEW_YORK_TZ = ZoneInfo("America/New_York")


def summarize_rows(rows: list[dict[str, Any]], watchlist_total: int) -> dict[str, int]:
    return {
        "watchlist_total": watchlist_total,
        "today_up": sum(1 for row in rows if row["today_return_pct"] > 0),
        "today_down": sum(1 for row in rows if row["today_return_pct"] < 0),
    }


def build_dashboard_payload(
    rows_by_adjustment: dict[str, list[dict[str, Any]]],
    errors: list[dict[str, str]],
    watchlist_total: int,
    updated_at: str | None = None,
    data_date: str | None = None,
    watchlist: list[WatchlistItem] | None = None,
) -> dict[str, Any]:
    payload = {
        "source": "yfinance",
        "updated_at": updated_at or datetime.now(NEW_YORK_TZ).isoformat(timespec="minutes"),
        "data_date": data_date,
        "adjustments": {
            key: {"summary": summarize_rows(rows, watchlist_total), "rows": rows}
            for key, rows in rows_by_adjustment.items()
        },
    }
    if errors:
        payload["errors"] = errors
    if watchlist is not None:
        payload["suspended"] = [
            {"code": item.code, "name": item.name, "symbol": item.symbol, "note": item.status_note, "business": item.business, "sector_etf": item.sector_etf, "sector_etf_holding": sector_etf_holding(item.code, item.symbol, item.sector_etf)}
            for item in watchlist if item.trading_status == "suspended"
        ]
        collections = []
        for key, label in (("original", "持仓股"), ("research", "活跃股观察列表"),
                           ("A", "A 档"), ("B", "B 档"), ("C", "C 档"), ("pool", "高风险公司股票池"), ("quality", "高质量股观察列表")):
            codes = [item.code for item in watchlist if
                     (item.quality if key == "quality" else item.pool if key == "pool" else item.watchlist == "original" if key == "original" else
                      bool(item.tier) if key == "research" else item.tier == key)]
            members = set(codes)
            collections.append({
                "id": key, "label": label, "codes": codes,
                "summaries": {
                    adjustment: summarize_rows([row for row in rows if row["code"] in members], len(codes))
                    for adjustment, rows in rows_by_adjustment.items()
                },
            })
        payload["collections"] = collections
    return payload
