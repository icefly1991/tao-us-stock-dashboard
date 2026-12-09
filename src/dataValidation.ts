import type { DashboardData } from './dashboardData'
import { isEtfHolding } from './sectorEtfData'

const record = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const finite = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value)
const text = (value: unknown): value is string => typeof value === 'string'
const nullable = (value: unknown) => value === null || finite(value)
const sectorEtf = (value: unknown) => value === undefined || value === '' || typeof value === 'string' && /^[A-Z][A-Z0-9]{1,9}$/.test(value)
const etfEvidence = (row: Record<string, unknown>) => row.sector_etf_holding == null || isEtfHolding(row.sector_etf_holding, row.symbol, row.sector_etf)
const summary = (value: unknown) => record(value) && ['watchlist_total', 'today_up', 'today_down'].every(key => Number.isInteger(value[key]) && Number(value[key]) >= 0)
const uniqueCodes = (items: Record<string, unknown>[]) => new Set(items.map(item => item.code)).size === items.length
const errors = (value: unknown) => Array.isArray(value) && value.every(item => record(item) && text(item.code) && text(item.error))

function rsi(value: unknown): boolean {
  if (value == null) return true
  return record(value) && value.period === 14 && nullable(value.value) && nullable(value.percentile_ytd) &&
    text(value.state) && ['oversold', 'neutral', 'overbought', 'unavailable'].includes(value.state) &&
    text(value.percentile_state) && ['low', 'high', 'normal', 'insufficient', 'unavailable'].includes(value.percentile_state) &&
    finite(value.sample_count)
}

export function validVolatility(value: unknown): boolean {
  if (value == null) return true
  return record(value) && text(value.window_start) && text(value.window_end) && Number.isInteger(value.sample_count) && Number(value.sample_count) >= 0 &&
    (value.status === 'available' ? finite(value.value) && value.value >= 0 && Number(value.sample_count) > 0 : ['insufficient', 'invalid'].includes(String(value.status)) && value.value === null)
}

function qualityValue(row: Record<string, unknown>): boolean {
  if (row.quality_class !== undefined && !['Q', 'R', 'C'].includes(String(row.quality_class))) return false
  if (row.quality_rating !== undefined) {
    if (!['S', 'A', 'B'].includes(String(row.quality_rating)) || row.quality_class !== undefined) return false
    const day = row.quality_rating_reviewed_at
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
    if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day) || !Number.isFinite(Date.parse(day)) || new Date(day).toISOString().slice(0,10) !== day || day > today) return false
  } else if (row.quality_rating_reviewed_at !== undefined) return false
  const keys = ['pe_vs_5y_median_pct', 'normalized_fcf_yield_pct', 'pessimistic_gap_pct']
  if (!keys.every(key => row[key] === undefined || nullable(row[key]))) return false
  const value = row.quality_value
  if (value === undefined) return true
  return record(value) && text(value.reviewed_at) && finite(value.raw_close) && value.raw_close > 0 &&
    ['available', 'expired', 'unavailable'].includes(String(value.status)) &&
    ['current_pe', 'pe_5y_median', 'normalized_fcf_usd_m', 'pessimistic_value'].every(key => nullable(value[key])) &&
    keys.every(key => nullable(value[key]) && row[key] === value[key]) &&
    ['pe_sample_count', 'fcf_sample_count'].every(key => Number.isInteger(value[key]) && Number(value[key]) >= 0 && Number(value[key]) <= 5) &&
    ['median_reported_fcf', 'not_applicable_financial'].includes(String(value.cashflow_method)) &&
    (value.valued_at === null || text(value.valued_at)) &&
    Array.isArray(value.notes) && value.notes.every(text) && Array.isArray(value.sources) && value.sources.every(source => record(source) && text(source.title) && text(source.url) && /^https:\/\//.test(source.url))
}

export function isDashboardData(value: unknown): value is DashboardData {
  if (!record(value) || !text(value.updated_at) || !text(value.source) || !(value.data_date === null || text(value.data_date)) || !record(value.adjustments)) return false
  for (const mode of ['adjusted', 'raw']) {
    const current = value.adjustments[mode]
    if (!record(current) || !summary(current.summary) || !Array.isArray(current.rows)) return false
    if (!current.rows.every(row => record(row) && text(row.code) && text(row.name) && text(row.symbol) &&
      ['stock', 'etf', 'index', 'crypto'].includes(String(row.asset_type)) && finite(row.close) && finite(row.today_return_pct) &&
      ['distance_ma250_pct', 'ytd_return_pct', 'distance_52w_high_pct', 'distance_52w_low_pct', 'position_52w_pct'].every(key => nullable(row[key])) &&
      (row.month_return_pct === undefined || nullable(row.month_return_pct)) && qualityValue(row) &&
      (row.since_20261120_pct === undefined || nullable(row.since_20261120_pct)) &&
      ['close_20261120', 'high_52w', 'low_52w'].every(key => row[key] == null || finite(row[key]) && row[key] > 0) &&
      (row.business === undefined || text(row.business)) && sectorEtf(row.sector_etf) && etfEvidence(row) && (row.asset_type === 'stock' || !row.sector_etf_holding) && rsi(row.rsi) && validVolatility(row.volatility_3m)) || !uniqueCodes(current.rows)) return false
  }
  if (value.collections !== undefined && (!Array.isArray(value.collections) || !value.collections.every(item =>
    record(item) && text(item.id) && text(item.label) && Array.isArray(item.codes) && item.codes.every(text) &&
    new Set(item.codes).size === item.codes.length && record(item.summaries) && summary(item.summaries.adjusted) && summary(item.summaries.raw)))) return false
  if (Array.isArray(value.collections) && new Set(value.collections.map(item => item.id)).size !== value.collections.length) return false
  if (value.suspended !== undefined && (!Array.isArray(value.suspended) || !value.suspended.every(item =>
    record(item) && text(item.code) && text(item.name) && text(item.symbol) && text(item.note) && (item.business === undefined || text(item.business)) && sectorEtf(item.sector_etf) && etfEvidence(item)))) return false
  return value.errors === undefined || errors(value.errors)
}

// Reject malformed scans before chart rendering can dereference their indices.
export function isBoxScan(value: unknown): boolean {
  if (!record(value) || value.schema_version !== 4 || !text(value.updated_at) || !text(value.data_date) ||
    !finite(value.universe_count) || !Array.isArray(value.rows) || !errors(value.errors)) return false
  const statuses = ['match', 'watch', 'rejected', 'slow', 'broken', 'breakout', 'outside', 'insufficient', 'excluded']
  const validWindow = (window: unknown, size: number) => {
    if (!record(window) || !statuses.includes(String(window.status)) || !text(window.reason)) return false
    const numbers = ['window_days', 'window_start_index', 'low', 'high', 'width_pct', 'inner_space_pct', 'position_pct', 'occupancy_pct', 'up_days', 'down_days', 'cycle_days', 'latest_cycle_days', 'round_count', 'pending_days', 'efficiency', 'passed_count']
    if (!numbers.every(key => window[key] == null || finite(window[key]))) return false
    if (window.window_start_index != null && (!Number.isInteger(window.window_start_index) || Number(window.window_start_index) < 0 || Number(window.window_start_index) >= size)) return false
    if (window.trips !== undefined && (!Array.isArray(window.trips) || !window.trips.every(trip => record(trip) &&
      ['start_index', 'end_index'].every(key => Number.isInteger(trip[key]) && Number(trip[key]) >= 0 && Number(trip[key]) < size) && finite(trip.days) && nullable(trip.return_pct)))) return false
    if (window.rounds !== undefined && (!Array.isArray(window.rounds) || !window.rounds.every(round => record(round) &&
      finite(round.calendar_days) && finite(round.trading_days) && Array.isArray(round.turns) && round.turns.every(turn => record(turn) && text(turn.time) && text(turn.side))))) return false
    return true
  }
  return value.rows.every(row => record(row) && text(row.code) && text(row.name) && Array.isArray(row.bars) && row.bars.length > 0 &&
    row.bars.every(bar => record(bar) && text(bar.time) && ['open', 'high', 'low', 'close'].every(key => finite(bar[key])) &&
      (bar.volume == null || finite(bar.volume)) && (bar.rsi_value == null || finite(bar.rsi_value))) &&
    Array.isArray(row.long_bars) && row.long_bars.every(bar => record(bar) && text(bar.time) && finite(bar.close)) &&
    ['long_low', 'long_high', 'long_position_pct', 'year_return_pct', 'year_low_gain_pct'].every(key => row[key] == null || finite(row[key])) &&
    sectorEtf(row.sector_etf) && etfEvidence(row) && validVolatility(row.volatility_3m) && validWindow(row, row.bars.length) && (row.windows === undefined || (Array.isArray(row.windows) && row.windows.every(window => validWindow(window, (row.bars as unknown[]).length))))) && uniqueCodes(value.rows)
}
