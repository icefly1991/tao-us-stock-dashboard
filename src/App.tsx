import FinancingCell, { FinancingFilter } from './FinancingReview'
import { useFinancing, matchesFinancing } from './financingData'
import { GovernanceBadge, GovernanceFilter } from './GovernanceReview'
import { useGovernance, matchesGovernance } from './governanceData'
import VolatilityCell from './VolatilityCell'
import PriceResearchCell from './PriceResearchCell'
import { useAnalystTargets } from './AnalystTargets'
import { useValuations } from './valuationData'
import DataFreshness from './DataFreshness'
import PageNavigation from './PageNavigation'
import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { CopyStockButton, StockCopyProvider } from './StockCopy'
import { StockHistoryCode, StockHistoryProvider } from './StockHistoryPreview'
import BoxScreener from './BoxScreener'
import ListReviewNotice from './ListReviewNotice'
import QualityListInfo from './QualityListInfo'
import RsiCell from './RsiCell'
import { FundamentalBadge, FundamentalPhrases, PoolFilter } from './PoolReview'
import { usePoolReview, matchesPoolReview } from './poolReviewData'
import { isDashboardData } from './dataValidation'
import type { AdjustmentKey, MetricKey, SummaryKey, Row, DashboardData } from './dashboardData'
import { compareRows, sortLabels, sortValue } from './dashboardSort'
import type { SortKey, SortOrder } from './dashboardSort'
import { SHOW_HIGH_RISK_POOL } from './features'
import SectorEtf from './SectorEtf'
import MetricLine from './MetricLine'
import QualityValueCell from './QualityValueCell'

const tabs: { id: MetricKey; label: string }[] = [
  { id: 'position_52w_pct', label: '52周内进度' },
  { id: 'distance_ma250_pct', label: '距年线' },
  { id: 'ytd_return_pct', label: '今年涨跌幅' },
  { id: 'distance_52w_high_pct', label: '距52周高点' },
  { id: 'distance_52w_low_pct', label: '距52周低点' },
  { id: 'pe_vs_5y_median_pct', label: 'PE相对5年中位数' },
  { id: 'normalized_fcf_yield_pct', label: '正常化FCF收益率' },
  { id: 'pessimistic_gap_pct', label: '悲观合理价差' },
]
const qualityMetrics: MetricKey[] = ['pe_vs_5y_median_pct', 'normalized_fcf_yield_pct', 'pessimistic_gap_pct']

const cards: { key: SummaryKey; label: string }[] = [
  { key: 'watchlist_total', label: '自选总数' },
  { key: 'today_up', label: '今日上涨' },
  { key: 'today_down', label: '今日下跌' },
]

const metricText: Record<MetricKey, string> = {
  pe_vs_5y_median_pct: 'PE相对5年中位数',
  normalized_fcf_yield_pct: '正常化FCF收益率',
  pessimistic_gap_pct: '悲观合理价差',
  distance_ma250_pct: '距年线',
  ytd_return_pct: '今年涨跌幅',
  distance_52w_high_pct: '距52周高点',
  distance_52w_low_pct: '距52周低点',
  position_52w_pct: '52周内进度',
}

const adjustmentText = { adjusted: '复权价', raw: '未复权价' }
const dashboardUrl = `${import.meta.env.BASE_URL}data/dashboard.json`

const getCollectionFromHash = () => {
  const path = window.location.hash.replace(/^#/, '')
  if (path === '/boxes') return 'boxes'
  if (path === '/pool') return 'pool'
  if (path === '/quality' || path === '/quality-boxes') return path.slice(1)
  if (path === '/pool-boxes') return 'pool-boxes'
  if (path === '/research') return 'research'
  const tier = path.match(/^\/research\/([ABC])$/)?.[1]
  return tier ?? 'original'
}

type MetricValue = number | null | undefined

const formatPct = (value: MetricValue) =>
  typeof value !== 'number' ? '—' : `${value > 0 ? '+' : value < 0 ? '-' : ''}${Math.abs(value).toFixed(1)}%`

const formatMetric = (metric: MetricKey, value: MetricValue) =>
  metric === 'position_52w_pct'
    ? typeof value !== 'number'
      ? '—'
      : `${value.toFixed(1)}%`
    : formatPct(value)

const getMetricTextClass = (value: MetricValue) =>
  typeof value !== 'number' ? 'text-slate-400' : value > 0 ? 'text-emerald-700' : value < 0 ? 'text-rose-600' : 'text-slate-500'

const getActiveMetricTextClass = (metric: MetricKey, value: MetricValue) =>
  metric === 'position_52w_pct'
    ? typeof value !== 'number'
      ? 'text-slate-400'
      : 'text-sky-700'
    : getMetricTextClass(value)

const getMetricBarWidth = (metric: MetricKey, value: MetricValue, maxMetric: number) => {
  if (typeof value !== 'number') return 0
  if (metric === 'position_52w_pct') return Math.min(Math.max(value, 0), 100)
  return (Math.abs(value) / maxMetric) * 100
}

const formatPrice = (row: Row, value: MetricValue) => {
  if (typeof value !== 'number') return '—'
  const prefix = row.asset_type === 'stock' || row.asset_type === 'etf' ? '$' : ''
  const digits = value < 1 ? 6 : 2
  return `${prefix}${value.toLocaleString('en-US', { maximumFractionDigits: digits })}`
}

const rangePrice = (row: Row, metric: MetricKey) =>
  typeof row[metric] === 'number' && (metric === 'distance_52w_high_pct' || metric === 'distance_52w_low_pct')
    ? <small className="range-price">（{formatPrice(row, metric === 'distance_52w_high_pct' ? row.high_52w : row.low_52w)}）</small>
    : null

const getActiveMetricCellClass = (metric: MetricKey, activeMetric: MetricKey) =>
  metric === activeMetric
    ? 'metric-bubble mx-auto w-[84%] rounded-[1.1rem] border border-sky-100/90 bg-[linear-gradient(180deg,rgba(249,252,255,0.98),rgba(242,248,252,0.94))] px-3.5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_24px_rgba(15,23,42,0.06)]'
    : 'w-full px-2 py-2'

function App() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [adjustment, setAdjustment] = useState<AdjustmentKey>('adjusted')
  const [tab, setTab] = useState<MetricKey>('position_52w_pct')
  const [sort, setSort] = useState<SortOrder>({ key: 'position_52w_pct', direction: 'asc' })
  const volatilitySort = sort.key === 'volatility_3m'
  const toggleSort = (key: SortKey) => setSort(current => ({ key, direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc' }))
  const toggleVolatilitySort = () => setSort(current => current.key === 'volatility_3m' ? { key: tab, direction: 'asc' } : { key: 'volatility_3m', direction: 'desc' })
  const sortHeading = (key: SortKey, label = sortLabels[key]) => <div className="sort-heading" role="columnheader" aria-sort={sort.key === key ? sort.direction === 'asc' ? 'ascending' : 'descending' : 'none'}>
    <button type="button" aria-label={`按${sortLabels[key]}排序`} onClick={() => toggleSort(key)}>{label}{sort.key === key ? sort.direction === 'asc' ? ' ↑' : ' ↓' : ' ↕'}</button>
  </div>
  const [error, setError] = useState(false)
  const [collectionId, setCollectionId] = useState(getCollectionFromHash)
  const qualityPage = collectionId === 'quality'
  const poolPage = collectionId === 'pool'
  const pausedPool = !SHOW_HIGH_RISK_POOL && (poolPage || collectionId === 'pool-boxes')
  const poolReview = usePoolReview(poolPage && !pausedPool)
  const governance = useGovernance()
  const financing = useFinancing()
  const financingRows = useMemo(() => new Map(financing.data?.rows.map(row => [row.code, row])), [financing.data])
  const [financingFilter, setFinancingFilter] = useState('all')
  const financingFor = (code: string, symbol?: string, assetType?: string) => {
    const row = financingRows.get(code)
    return !financing.error && row && row.symbol === symbol && (!assetType || row.asset_type === assetType) ? row : undefined
  }
  const valuations = useValuations()
  const targets = useAnalystTargets()
  const targetRows = useMemo(() => new Map(targets.snapshot?.rows.map(row => [row.code, row])), [targets.snapshot])
  const [riskFilter, setRiskFilter] = useState('all')
  const [qualityRating, setQualityRating] = useState('all')
  const [grade, setGrade] = useState('all')
  const [category, setCategory] = useState('all')
  const researchPage = collectionId !== 'original'

  useEffect(() => {
    const navigate = () => {
      setCollectionId(getCollectionFromHash())
      setTab('position_52w_pct')
      setSort({ key: 'position_52w_pct', direction: 'asc' })
      setGrade('all')
      setCategory('all')
      setRiskFilter('all')
      setFinancingFilter('all')
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => {
    document.title = `${collectionId === 'quality-boxes' ? '高质量股箱体观察' : collectionId === 'quality' ? '高质量股观察列表' : collectionId === 'pool-boxes' ? '高风险公司箱体研究' : poolPage ? '高风险公司股票池' : collectionId === 'boxes' ? '箱体观察' : researchPage ? '活跃股观察列表' : '持仓股'} · Tao 美股趋势看板`
  }, [researchPage, collectionId, poolPage])

  useEffect(() => {
    let mounted = true
    fetch(dashboardUrl)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((json: unknown) => {
        if (!isDashboardData(json)) throw new Error('invalid dashboard')
        if (mounted) setData(json)
      })
      .catch(() => mounted && setError(true))
    return () => {
      mounted = false
    }
  }, [])

  const current = data?.adjustments[adjustment]
  const rawRows = useMemo(() => new Map(data?.adjustments.raw.rows.map(row => [row.code, row])), [data])
  const valuationRows = useMemo(() => new Map(valuations.data?.rows.map(row => [row.code, row])), [valuations.data])
  const collection = useMemo(() => data?.collections?.find((item) => item.id === collectionId), [data, collectionId])
  const dataErrors = qualityPage ? data?.errors?.filter(item => item.code === '*' || collection?.codes.includes(item.code)) : data?.errors
  const valuationCoverage = useMemo(() => {
    if (!valuations.data || !qualityPage || !collection) return valuations.data?.coverage
    const members = valuations.data.rows.filter(row => collection.codes.includes(row.code) && rawRows.get(row.code)?.symbol === row.symbol)
    const available = members.filter(row => row.status === 'available').length
    const notApplicable = members.filter(row => row.status === 'not_applicable').length
    return { available, pending: collection.codes.length - available - notApplicable, not_applicable: notApplicable }
  }, [valuations.data, qualityPage, collection, rawRows])
  const financingCounts = useMemo(() => {
    if (!financing.data || !collection) return undefined
    const reviewed = financing.data.rows.filter(row => collection.codes.includes(row.code) && (!qualityPage || rawRows.get(row.code)?.symbol === row.symbol))
    return {
      complete: reviewed.filter(row => row.completeness === 'complete').length,
      partial: reviewed.filter(row => row.completeness === 'partial').length,
      pending: reviewed.filter(row => row.completeness === 'unreviewed').length + (qualityPage ? collection.codes.filter(code => !reviewed.some(row => row.code === code)).length : 0),
    }
  }, [financing.data, collection, qualityPage, rawRows])
  const summary = collection?.summaries[adjustment] ?? current?.summary
  const suspended = data?.suspended?.filter((item) => (!collection || collection.codes.includes(item.code)) && matchesGovernance(governance.data?.rows.find(row => row.code === item.code), riskFilter) && matchesFinancing(financingFor(item.code, item.symbol), 'stock', financingFilter)) ?? []
  const missingCodes = collection?.codes.filter((code) => !current?.rows.some((row) => row.code === code) && !data?.suspended?.some((item) => item.code === code)) ?? []
  const rows = useMemo(
    () =>
      current
        ? current.rows.filter((row) => (!qualityPage || qualityRating === 'all' || row.quality_rating === qualityRating) && matchesGovernance(governance.data?.rows.find(item => item.code === row.code), riskFilter) && matchesFinancing(!financing.error && financingRows.get(row.code)?.symbol === row.symbol && financingRows.get(row.code)?.asset_type === row.asset_type ? financingRows.get(row.code) : undefined, row.asset_type, financingFilter) && (!collection || collection.codes.includes(row.code)) && (!poolPage || matchesPoolReview(poolReview.data?.rows.find(item => item.code === row.code), grade, category))).sort((a, b) => {
          return compareRows(a, b, sort)
        })
        : [],
    [current, collection, poolPage, qualityPage, qualityRating, grade, category, poolReview.data, sort, governance.data, riskFilter, financingRows, financing.error, financingFilter],
  )
  const maxMetric = useMemo(
    () => Math.max(...rows.map((row) => Math.abs(row[tab] ?? 0)), 1),
    [rows, tab],
  )
  const contextMetrics: MetricKey[] = tab === 'distance_ma250_pct'
    ? ['ytd_return_pct', 'distance_52w_high_pct']
    : tab === 'ytd_return_pct'
      ? ['distance_ma250_pct', 'distance_52w_high_pct']
      : tab === 'position_52w_pct'
        ? ['distance_ma250_pct', 'ytd_return_pct', 'distance_52w_low_pct', 'distance_52w_high_pct']
        : ['distance_ma250_pct', 'ytd_return_pct']

  if (pausedPool) return <StateView text="高风险研究暂时隐藏，名单及历史资料已保留。" />
  if (collectionId === 'quality-boxes') return <BoxScreener key="quality-boxes" quality financing={financing} />
  if (collectionId === 'boxes') return <BoxScreener financing={financing} />
  if (collectionId === 'pool-boxes') return <BoxScreener key="pool-boxes" pool financing={financing} />
  if (error || (data && !current)) return <StateView text="行情暂不可用，请刷新重试。" error />
  if (data && !collection && (researchPage || data.collections)) return <StateView text="当前列表数据缺失，请刷新重试。" error />
  if (!data || !current) return <StateView text="加载中..." />

  return (
    <StockCopyProvider>
    <StockHistoryProvider key={`${collectionId}:${adjustment}`}>
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(186,230,253,0.2),transparent_30%),linear-gradient(180deg,#fcfbf8_0%,#f5f1ea_58%,#f1ece5_100%)] px-4 py-6 text-slate-900 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-[1440px] space-y-6">
        <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-[linear-gradient(135deg,rgba(255,255,255,0.97),rgba(247,242,234,0.94))] p-5 shadow-[0_24px_60px_rgba(15,23,42,0.06)] sm:p-7">
          <div className="absolute inset-x-0 top-0 h-28 bg-[radial-gradient(circle_at_top,rgba(191,219,254,0.32),transparent_72%)]" />
          <div className="absolute right-[-5rem] top-[-5rem] h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95),rgba(255,255,255,0))]" />
          <div className="relative flex flex-col gap-5">
            <PageNavigation page={qualityPage ? 'quality' : poolPage ? 'pool' : researchPage ? 'research' : 'watchlist'} />
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{qualityPage ? 'Quality 100 V4 · 高质量股观察列表' : poolPage ? '高风险公司股票池' : researchPage ? '活跃股观察列表' : '持仓股'}</h1>
                {qualityPage && <QualityListInfo />}
                <p className="mt-2 text-xs text-slate-500">{poolPage ? '经营困境与潜在反转跟踪 · yfinance 日线' : 'yfinance 日线 · 仅供研究'}</p>
              </div>
              <DataFreshness updatedAt={data.updated_at} dataDate={data.data_date} />
            </div>

            {researchPage && !poolPage && !qualityPage && <ListReviewNotice />}

            <div className="rounded-[1.6rem] border border-slate-200/80 bg-white/70 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
              <div className="grid grid-cols-2 gap-1">
                {(['adjusted', 'raw'] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={adjustment === key}
                    onClick={() => setAdjustment(key)}
                    className={`rounded-[1.2rem] px-4 py-3 text-sm font-medium transition ${adjustment === key ? 'bg-white text-slate-950 shadow-[0_8px_18px_rgba(15,23,42,0.08)]' : 'text-slate-500 hover:bg-white/60'}`}
                  >
                    {adjustmentText[key]}
                  </button>
                ))}
              </div>
            </div>


            <div className="grid grid-cols-3 gap-2 sm:gap-4" aria-label="列表概况">
              {cards.map((card, index) => (
                <motion.div key={card.key} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + index * 0.06, duration: 0.3 }} className="rounded-[1.75rem] border border-white/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,245,239,0.95))] p-3 sm:p-4 shadow-[0_18px_40px_rgba(15,23,42,0.05)]">
                  <p className="text-xs text-slate-500">{card.label}</p>
                  <p className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950">{summary?.[card.key]}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <section data-holdings={!researchPage} data-since={!poolPage} data-pool={poolPage} data-position-view={tab === 'position_52w_pct'} data-range-active={tab === 'distance_52w_high_pct' || tab === 'distance_52w_low_pct'} data-range-context={contextMetrics.filter(metric => metric === 'distance_52w_high_pct' || metric === 'distance_52w_low_pct').length} className="ranking-section rounded-[2rem] border border-white/80 bg-white/80 p-3 shadow-[0_24px_60px_rgba(15,23,42,0.05)] sm:p-6">
          {poolPage && <PoolFilter review={poolReview.data} error={poolReview.error} value={grade} onChange={setGrade} category={category} onCategoryChange={setCategory} />}
          {missingCodes.length > 0 && (
            <div role="status" className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              暂无可用行情：{missingCodes.join('、')}。列表总数包含这些标的，涨跌统计仅含可用行情。
            </div>
          )}
          {dataErrors?.length ? <p className="mb-4 text-sm text-amber-800">本次有 {dataErrors.length} 条数据提示；可用标的继续展示。</p> : null}
          <GovernanceFilter value={riskFilter} onChange={setRiskFilter} date={governance.data?.reviewed_at} error={governance.error} />
          {researchPage && !poolPage && !qualityPage && data.collections && (
            <nav aria-label="活跃股观察列表分档" className="mb-4 flex flex-wrap gap-2">
              {data.collections.filter((item) => ['research', 'A', 'B', 'C'].includes(item.id)).map((item) => (
                <a key={item.id} href={item.id === 'research' ? '#/research' : `#/research/${item.id}`}
                  aria-current={collectionId === item.id ? 'page' : undefined}
                  className={`page-link ${collectionId === item.id ? 'selected' : ''}`}>
                  {item.id === 'research' ? '全部' : item.label} · {item.codes.length}
                </a>
              ))}
            </nav>
          )}
          <details className="page-help mb-3">
            <summary>使用说明与选股标准</summary>
            <p>点击代码复制；悬停代码或点图标看 K 线，点 RSI 看走势。窄屏按字段分组展示，无需左右滑动。</p>
            <p>业务下方仅显示发行商官方持仓中已核实含有该股的行业/主题ETF；点击代码查看官方来源，日期为持仓截至日。持仓会变化，超过30天提示待复核；未找到证据不推定归属，也不以宽基ETF替代。</p>
            <p>点击表头可切换升降序，窄屏使用排序选项；缺失与停牌始终置后。本月涨跌以上月最后一个交易日收盘价为基准；52周内进度是价格在52周高低区间的位置。</p>
            {!qualityPage && <a href="https://github.com/icefly1991/tao-us-stock-dashboard/blob/main/docs/LIST_REVIEW.md" target="_blank" rel="noreferrer">选股标准</a>}
            <a href="https://github.com/icefly1991/tao-us-stock-dashboard/blob/main/docs/METRIC_DEFINITIONS.md" target="_blank" rel="noreferrer">指标定义</a>
          </details>
          <details className="page-help mb-2"><summary>价格研究 · 情景 {valuationCoverage ? `已建模 ${valuationCoverage.available}/${valuationCoverage.available + valuationCoverage.pending} · 待估值 ${valuationCoverage.pending} · 跳过 ${valuationCoverage.not_applicable}` : valuations.error ? '资料读取失败' : '读取中'}</summary><p>乐观／保守／极端保守是按估值日信息折现到今天的情景价值。比较使用未复权收盘价；压力情景可能为零，不是保证底价。</p><p>待估值表示情景模型尚未完成，不是没有找到行情或机构报价。</p><a href="https://github.com/icefly1991/tao-us-stock-dashboard/blob/main/docs/VALUATION_SCENARIOS.md" target="_blank" rel="noreferrer">情景估值规则</a></details>
          <FinancingFilter value={financingFilter} onChange={setFinancingFilter} error={financing.error} retry={financing.retry} counts={financingCounts} />
          {qualityPage && <label className="mb-3 block text-sm">企业质量评级 <select aria-label="企业质量评级" value={qualityRating} onChange={event => setQualityRating(event.target.value)}>
            <option value="all">全部 S / A / B</option><option value="S">S · 核心优质</option><option value="A">A · 成熟优质</option><option value="B">B · 重点复核</option>
          </select></label>}
          <div className="ranking-sticky" data-testid="ranking-sticky">
            <div className="py-2" aria-label="指标选项">
              <div className="flex flex-wrap gap-2">
                {tabs.filter(item => qualityPage || !qualityMetrics.includes(item.id)).map((item) => (
                  <button key={item.id} type="button" onClick={() => { setTab(item.id); setSort({ key: item.id, direction: item.id === 'normalized_fcf_yield_pct' || item.id === 'pessimistic_gap_pct' ? 'desc' : 'asc' }) }} aria-pressed={tab === item.id && !volatilitySort}
                    className={`rounded-full border px-4 py-2 text-sm font-medium ${tab === item.id && !volatilitySort ? 'border-slate-400 bg-slate-100 text-slate-950' : 'border-slate-200 bg-white text-slate-600'}`}>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-b border-slate-200 px-2 py-3">
              <h2 className="text-lg font-semibold text-slate-950">{collection?.label ?? '自选'} · {sortLabels[sort.key]}榜单</h2>
              <p className="mt-1 text-xs text-slate-600">{adjustmentText[adjustment]} · {sort.direction === 'asc' ? '数值从小到大' : '数值从大到小'} · 缺失与停牌置后</p>
            </div>
            <div className="market-sort-controls">
              <label>排序 <select aria-label="排序字段" value={sort.key} onChange={event => setSort({ key: event.target.value as SortKey, direction: 'asc' })}>
                {Object.entries(sortLabels).filter(([key]) => (key !== 'since_20261120_pct' || !poolPage) && (qualityPage || !qualityMetrics.includes(key as MetricKey))).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
              </select></label>
              <button type="button" aria-label="切换排序方向" onClick={() => setSort(current => ({ ...current, direction: current.direction === 'asc' ? 'desc' : 'asc' }))}>{sort.direction === 'asc' ? '升序 ↑' : '降序 ↓'}</button>
            </div>
            <button className="market-mobile-sort volatility-sort" aria-pressed={volatilitySort} onClick={toggleVolatilitySort}>近3月日均波幅{volatilitySort ? ' ↓' : ' ↕'}</button>
            <div className="ranking-header-scroll">
              <div className="market-grid market-header" data-testid="column-header">
                <div>#</div><div className="stock-identity text-left">标的</div><div className="business-cell">业务/板块</div><div className="financing-heading">融资／稀释风险</div>{poolPage && <><div className="fundamental-column-heading">基本面亮点</div><div className="fundamental-column-heading">基本面风险</div></>}<div>收盘价</div>{sortHeading('today_return_pct', '今日')}
                {sortHeading('month_return_pct')}
                {contextMetrics.map((metric) => <div key={metric}>{sortHeading(metric)}</div>)}
                {!poolPage && <div title="相对于2026-11-20同口径收盘价；括号内为当日收盘价">{sortHeading('since_20261120_pct')}</div>}
                <div className="target-column-heading" title="前三档为情景建议价；分析师低位为目标价参考"><b>建议价</b><span>乐观</span><span>保守</span><span>极端保守</span><span>分析师低位</span></div>
                <div><button className="volatility-sort" aria-pressed={volatilitySort} onClick={toggleVolatilitySort} title="近三个自然月日均真实波幅百分比，含跳空；点击按波动从大到小排序">近3月日均波幅{volatilitySort ? ' ↓' : ' ↕'}</button></div>
                <div title="日线Wilder RSI(14)与该股票自身年内百分位">RSI(14) / 年内分位</div>
                {sortHeading(tab)}
              </div>
            </div>
          </div>
          <div className="ranking-body-scroll" data-testid="table-scroll">
            <div className="market-body">
              {rows.map((row, index) => (
                <div key={row.code} data-code={row.code} data-metric={row[tab] ?? 'missing'} data-sort-value={sortValue(row, sort.key) ?? 'missing'} className="market-grid market-row">
                  <div className="text-xs text-slate-400">{index + 1}</div>
                  <div className="stock-identity min-w-0 text-left">
                    <span title={row.name} className="block truncate font-medium text-slate-900">{row.name}</span>
                    {qualityPage && <span className="text-[10px] text-sky-700" title={`${row.quality_rating === 'S' ? '多年验证的商业模式、强现金创造能力和财务缓冲' : row.quality_rating === 'A' ? '成熟优质、财务总体健康，存在正常经营风险' : row.quality_rating === 'B' ? '真实成熟业务，但财务、竞争或经营不确定性需要重点复核' : '旧快照缺少V4评级；不将旧Q/R/C映射为S/A/B'} · 评级记录 ${row.quality_rating_reviewed_at ?? '待更新'}；不代表当前价格吸引力或已完成全量财务审计`}>{row.quality_rating ? `${row.quality_rating} 级` : '评级待更新'}</span>}
                    <StockHistoryCode code={row.code} name={row.name} updatedAt={data.updated_at} adjustment={adjustment} available={row.history_available}>
                      <CopyStockButton value={row.code} label="代码" target={`${row.code}-code`} secondary />
                    </StockHistoryCode>
                    <GovernanceBadge row={governance.data?.rows.find(item => item.code === row.code)} reviewedAt={governance.data?.reviewed_at} />
                  </div>
                  <div data-label="业务/板块" className="business-cell"><span>{row.business || '—'}</span><SectorEtf code={row.sector_etf} symbol={row.symbol} assetType={row.asset_type} holding={row.sector_etf_holding} />{poolPage && <FundamentalBadge assessment={poolReview.data?.rows.find(item => item.code === row.code)} />}</div>
                  <FinancingCell code={row.code} assetType={row.asset_type} row={financingFor(row.code, row.symbol, row.asset_type)} error={financing.error} />
                  {poolPage && <><FundamentalPhrases assessment={poolReview.data?.rows.find(item => item.code === row.code)} kind="highlights" /><FundamentalPhrases assessment={poolReview.data?.rows.find(item => item.code === row.code)} kind="risks" /></>}
                  <div data-label="收盘价" className="font-medium text-slate-900">{formatPrice(row, row.close)}</div>
                  <div data-label="今日" className={getMetricTextClass(row.today_return_pct)}>{formatPct(row.today_return_pct)}</div>
                  <div data-label="本月涨跌幅" className={getMetricTextClass(row.month_return_pct)}>{formatPct(row.month_return_pct)}</div>
                  {contextMetrics.map((metric) => <div key={metric} data-label={metricText[metric]} className={getMetricTextClass(row[metric])}>{metric === 'distance_52w_high_pct' || metric === 'distance_52w_low_pct' ? <MetricLine>{formatMetric(metric, row[metric])}{rangePrice(row, metric)}</MetricLine> : formatMetric(metric, row[metric])}</div>)}
                  {!poolPage && <div data-label="since 11/20" title="基准：2026-11-20收盘价" className={getMetricTextClass(row.since_20261120_pct)}><MetricLine>{formatPct(row.since_20261120_pct)}{typeof row.since_20261120_pct === 'number' && <small className="range-price">（{formatPrice(row, row.close_20261120)}）</small>}</MetricLine></div>}
                  <PriceResearchCell code={row.code} assetType={row.asset_type} valuation={valuationRows.get(row.code)?.symbol === row.symbol ? valuationRows.get(row.code) : undefined} valuationAvailable={!!valuations.data} rawClose={rawRows.get(row.code)?.close} comparison={rawRows.get(row.code)?.scenario_comparison} target={targetRows.get(row.code)?.symbol === row.symbol ? targetRows.get(row.code) : undefined} targetsLoaded={!!targets.snapshot} targetsError={targets.error} targetsDate={targetRows.get(row.code)?.fetched_at ?? targets.snapshot?.fetched_at} />
                  <div data-label="近3月日均波幅"><VolatilityCell value={row.volatility_3m} /></div>
                  <RsiCell key={`${row.code}/${adjustment}/${data.updated_at}`} rsi={row.rsi} stock={{ code: row.code, name: row.name, adjustment, updatedAt: data.updated_at }} />
                  <div data-label={metricText[tab]}>
                    <div className={getActiveMetricCellClass(tab, tab)}>
                      {qualityMetrics.includes(tab) ? <QualityValueCell row={row} metric={tab} /> : <MetricLine className={getActiveMetricTextClass(tab, row[tab])}>{formatMetric(tab, row[tab])}{rangePrice(row, tab)}</MetricLine>}
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
                        <div className={`h-full rounded-full ${tab === 'position_52w_pct' ? 'bg-sky-400' : (row[tab] ?? 0) >= 0 ? 'bg-emerald-400' : 'bg-rose-400'}`}
                          style={{ width: `${getMetricBarWidth(tab, row[tab], maxMetric)}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {rows.length === 0 && <p className="p-4 text-sm text-slate-500">当前列表暂无可用行情。</p>}
              {suspended.map((item) => (
                <div key={item.code} data-trading-status="suspended" className="market-grid market-row text-slate-400">
                  <div>—</div>
                  <div className="stock-identity text-left">
                    <span title={item.name} className="block truncate font-medium text-slate-900">{item.name}</span>
                    <CopyStockButton value={item.code} label="代码" target={`${item.code}-code`} secondary />
                    <span className="mt-2 inline-block rounded bg-slate-200 px-2 py-1 text-xs text-slate-600">停牌</span>
                    {item.note && <p className="mt-1 text-xs">{item.note}</p>}
                    <GovernanceBadge row={governance.data?.rows.find(row => row.code === item.code)} reviewedAt={governance.data?.reviewed_at} />
                  </div>
                  <div data-label="业务/板块" className="business-cell"><span>{item.business || '—'}</span><SectorEtf code={item.sector_etf} symbol={item.symbol} assetType="stock" holding={item.sector_etf_holding} /></div><FinancingCell code={item.code} assetType="stock" row={financingFor(item.code, item.symbol)} error={financing.error} />{poolPage && <><FundamentalPhrases assessment={poolReview.data?.rows.find(row => row.code === item.code)} kind="highlights" /><FundamentalPhrases assessment={poolReview.data?.rows.find(row => row.code === item.code)} kind="risks" /></>}
                  {['收盘价', '今日', '本月涨跌幅', ...contextMetrics.map(metric => metricText[metric]), ...(!poolPage ? ['since 11/20'] : []), '建议价', '近3月日均波幅', 'RSI(14) / 年内分位', metricText[tab]].map((label, column) => <div key={column} data-label={label}>—</div>)}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
    </StockHistoryProvider>
    </StockCopyProvider>
  )
}

function StateView({ text, error = false }: { text: string; error?: boolean }) {
  const id = getCollectionFromHash()
  const page = id === 'original' ? 'watchlist' : id === 'quality' || id === 'quality-boxes' || id === 'boxes' || id === 'pool-boxes' || id === 'pool' ? id : 'research'
  return (
    <main className="flex min-h-screen items-center justify-center bg-[linear-gradient(180deg,#fcfbf8_0%,#f5f1ea_100%)] px-4">
      <div className="space-y-4"><PageNavigation page={page} /><div role={error ? 'alert' : 'status'} className={`rounded-[1.6rem] border px-5 py-4 text-sm shadow-[0_16px_40px_rgba(15,23,42,0.05)] ${error ? 'border-rose-200 bg-rose-50 text-rose-600' : 'border-slate-200 bg-white text-slate-600'}`}>{text}{error && <button className="ml-3 underline" onClick={() => window.location.reload()}>刷新</button>}</div></div>
    </main>
  )
}

export default App
