import { useEffect, useState } from 'react'

type Review = { reviewed_at: string; review_due: string; report: string; standards_report?: string }
const calendarDate = (value: unknown): value is string => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())

export default function QualityListInfo() {
  const [review, setReview] = useState<Review | null>(null)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [date, setDate] = useState(today)
  useEffect(() => {
    const timer = window.setInterval(() => setDate(today()), 60_000)
    return () => window.clearInterval(timer)
  }, [])
  useEffect(() => {
    const controller = new AbortController()
    fetch(`${import.meta.env.BASE_URL}data/quality-review.json`, { signal: controller.signal }).then(response => {
      if (!response.ok) throw new Error('unavailable')
      return response.json()
    }).then((data: unknown) => {
      const item = data as Record<string, unknown> | null
      if (!item || item.schema_version !== 1 || item.interval_months !== 6 || !calendarDate(item.reviewed_at) || !calendarDate(item.review_due) || item.reviewed_at > today() || typeof item.report !== 'string' || !/^reports\/\d{4}-\d{2}-\d{2}-quality-pool\.html$/.test(item.report)) throw new Error('invalid')
      const start = new Date(`${item.reviewed_at}T00:00:00Z`)
      const month = start.getUTCMonth() + 6
      const lastDay = new Date(Date.UTC(start.getUTCFullYear(), month + 1, 0)).getUTCDate()
      const due = new Date(Date.UTC(start.getUTCFullYear(), month, Math.min(start.getUTCDate(), lastDay))).toISOString().slice(0, 10)
      if (item.review_due !== due || item.report !== `reports/${item.reviewed_at}-quality-pool.html`) throw new Error('invalid')
      if ((item.policy_version !== undefined || item.standards_report !== undefined) && (item.policy_version !== 'quality100-v4' || item.standards_report !== 'reports/quality-pool-policy.html')) throw new Error('invalid policy link')
      setReview({ reviewed_at: item.reviewed_at, review_due: item.review_due, report: item.report, standards_report: item.standards_report as string | undefined })
      setError(false)
    }).catch(() => { if (!controller.signal.aborted) setError(true) })
    return () => controller.abort()
  }, [attempt])
  return <div className="quality-list-info mt-2 text-xs text-slate-500" aria-label="高质量名单研究">
    {error ? <span role="alert">名单研究资料暂不可用。<button className="underline" onClick={() => { setError(false); setAttempt(value => value + 1) }}>重试</button></span> : review ? <>
      <div className="flex flex-wrap gap-x-4 gap-y-1">
        <a className="underline text-sky-700" href={`${import.meta.env.BASE_URL}${review.report}`} target="_blank" rel="noopener noreferrer">入选理由与研究报告 ↗</a>
        {review.standards_report && <a className="underline text-sky-700" href={`${import.meta.env.BASE_URL}${review.standards_report}`} target="_blank" rel="noopener noreferrer">选股标准与更新规则 ↗</a>}
      </div>
      <p className="mt-1">名单复核 {review.reviewed_at} · 下次复核 {review.review_due}（北京时间）</p>
      {date >= review.review_due && <p className="mt-1 text-amber-700" role="status">已到半年复核日，请确认后手动更新名单和研究。</p>}
    </> : <span>正在读取名单研究资料…</span>}
  </div>
}
