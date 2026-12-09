import type { RsiData } from './RsiCell'
import type { EtfHolding } from './sectorEtfData'

export type AdjustmentKey = 'adjusted' | 'raw'
export type MetricKey =
  | 'distance_ma250_pct'
  | 'ytd_return_pct'
  | 'distance_52w_high_pct'
  | 'distance_52w_low_pct'
  | 'position_52w_pct'
  | 'pe_vs_5y_median_pct'
  | 'normalized_fcf_yield_pct'
  | 'pessimistic_gap_pct'
export type SummaryKey = 'watchlist_total' | 'today_up' | 'today_down'
export type VolatilityData = { value: number | null; window_start: string; window_end: string; sample_count: number; status: 'available' | 'insufficient' | 'invalid' }

export type Row = {
  quality_class?: 'Q' | 'R' | 'C'
  quality_rating?: 'S' | 'A' | 'B'
  quality_rating_reviewed_at?: string
  pe_vs_5y_median_pct?: number | null
  normalized_fcf_yield_pct?: number | null
  pessimistic_gap_pct?: number | null
  quality_value?: {
    reviewed_at: string; raw_close: number; status: 'available' | 'expired' | 'unavailable'
    current_pe: number | null; pe_5y_median: number | null; pe_sample_count: number
    pe_vs_5y_median_pct: number | null; normalized_fcf_usd_m: number | null
    fcf_sample_count: number; normalized_fcf_yield_pct: number | null; cashflow_method: string
    pessimistic_value: number | null; pessimistic_gap_pct: number | null; valued_at: string | null
    notes: string[]; sources: { title: string; url: string }[]
  }
  analyst_comparison?: { value: number; raw_close: number; gap_pct: number }
  scenario_comparison?: Record<'optimistic' | 'conservative' | 'stress', { value: number; raw_close: number; gap_pct: number }>
  business?: string
  sector_etf?: string
  sector_etf_holding?: EtfHolding | null
  rsi?: RsiData | null
  volatility_3m?: VolatilityData | null
  code: string
  name: string
  symbol: string
  asset_type: 'stock' | 'etf' | 'index' | 'crypto'
  close: number
  today_return_pct: number
  month_return_pct?: number | null
  since_20261120_pct?: number | null
  close_20261120?: number | null
  distance_ma250_pct: number | null
  ytd_return_pct: number | null
  distance_52w_high_pct: number | null
  distance_52w_low_pct: number | null
  high_52w?: number | null
  low_52w?: number | null
  position_52w_pct: number | null
  history_days: number
  history_available?: boolean
}

export type DashboardData = {
  source: string
  updated_at: string
  data_date: string | null
  suspended?: { code: string; name: string; business?: string; sector_etf?: string; sector_etf_holding?: EtfHolding | null; symbol: string; note: string }[]
  collections?: {
    id: string
    label: string
    codes: string[]
    summaries: Record<AdjustmentKey, Record<SummaryKey, number>>
  }[]
  adjustments: Record<AdjustmentKey, { summary: Record<SummaryKey, number>; rows: Row[] }>
  errors?: { code: string; name: string; error: string }[]
}

