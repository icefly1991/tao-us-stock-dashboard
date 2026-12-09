"""Validated manual research inputs; market refresh never renews research dates."""
from datetime import date
import math
from .indicators import calculate_quality_value


def add_quality_value_metrics(payload: dict, snapshot: dict, valuations: dict, today: date) -> None:
    if snapshot.get('schema_version') != 1 or snapshot.get('scope') != 'quality':
        raise ValueError('Invalid quality value research schema')
    members = next((set(c['codes']) for c in payload.get('collections', []) if c['id'] == 'quality'), set())
    inputs = {r['code']: r for r in snapshot['rows']}
    if len(inputs) != len(snapshot['rows']) or set(inputs) != members:
        raise ValueError('Quality value input scope differs from CSV membership')
    models = {r['code']: r for r in valuations.get('rows', [])}
    raw = {r['code']: r for r in payload['adjustments']['raw']['rows']}
    for adjustment in payload['adjustments'].values():
        for row in adjustment['rows']:
            if row['code'] not in members:
                continue
            entry = inputs[row['code']]
            if entry['symbol'] != row['symbol'] or entry.get('classification') not in ['Q', 'R', 'C']:
                raise ValueError('Invalid quality value company identity/classification')
            if row.get('quality_class') != entry['classification']:
                raise ValueError('Quality classification differs from CSV')
            for field in ['reference_price_usd', 'reference_market_cap_usd', 'usd_per_local']:
                value = entry.get(field)
                if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value) or value <= 0:
                    raise ValueError(f'Invalid quality value denominator: {row["code"]}/{field}')
            reviewed = date.fromisoformat(entry['reviewed_at'])
            for field in ['annual_pe', 'annual_cashflow']:
                samples = entry.get(field)
                if not isinstance(samples, list) or len(samples) > 5 or any(not isinstance(s, dict) for s in samples):
                    raise ValueError('Invalid quality annual samples')
                years = [s.get('year') for s in samples]
                if any(type(y) is not int or not reviewed.year - 5 <= y <= reviewed.year for y in years) or len(years) != len(set(years)):
                    raise ValueError('Duplicate or invalid quality fiscal years')
                if any('period_end' in s and date.fromisoformat(s['period_end']) > reviewed for s in samples):
                    raise ValueError('Quality fiscal period is not completed at review date')
            if entry['cashflow_method'] not in ['median_reported_fcf', 'not_applicable_financial']:
                raise ValueError('Invalid quality cashflow method')
            row['quality_class'] = entry['classification']
            base = raw.get(row['code'])
            if base is None:
                continue
            metrics = calculate_quality_value(entry, base['close'], models.get(row['code']), today)
            row['quality_value'] = metrics
            row['pe_vs_5y_median_pct'] = metrics['pe_vs_5y_median_pct']
            row['normalized_fcf_yield_pct'] = metrics['normalized_fcf_yield_pct']
            row['pessimistic_gap_pct'] = metrics['pessimistic_gap_pct']
