import { useState } from 'react'
import type { MetricKey, Row } from './dashboardData'
import MetricLine from './MetricLine'

export default function QualityValueCell({ row, metric }: { row: Row; metric: MetricKey }) {
  const [open, setOpen] = useState(false)
  const value = row.quality_value
  const metricValue = row[metric]
  const notApplicable = metric === 'normalized_fcf_yield_pct' && value?.cashflow_method === 'not_applicable_financial'
  const insufficientPe = metric === 'pe_vs_5y_median_pct' && value?.status === 'available' && value.pe_sample_count < 3
  const text = notApplicable ? '不适用' : typeof metricValue === 'number' ? `${metricValue > 0 ? '+' : ''}${metricValue.toFixed(1)}%` : value?.status === 'expired' ? '已过期' : insufficientPe ? '样本不足' : '待核实'
  return <>
    <button className="w-full text-sky-700" aria-label={`${row.code}价值指标详情`} onClick={() => setOpen(true)}>
      <MetricLine>{text}</MetricLine>
      {metric === 'pe_vs_5y_median_pct' && <small className="block text-[10px] text-slate-500">{value?.current_pe?.toFixed(1) ?? '—'} / {value?.pe_5y_median?.toFixed(1) ?? '—'}倍</small>}
      {metric === 'pessimistic_gap_pct' && <small className="block text-[10px] text-slate-500">{value?.pessimistic_value == null ? '—' : `$${value.pessimistic_value.toFixed(2)}`}</small>}
    </button>
    {open && <div className="fixed inset-0 z-[100] grid place-items-center bg-slate-900/40 p-4" role="presentation" onClick={() => setOpen(false)}>
      <section role="dialog" aria-modal="true" aria-label={`${row.code}价值指标详情`} className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 text-left text-sm text-slate-700 shadow-xl" onClick={event => event.stopPropagation()} onKeyDown={event => { if (event.key === 'Escape') setOpen(false) }}>
        <div className="flex items-center justify-between gap-3"><h3 className="font-semibold">{row.code} · 价值指标口径</h3><button autoFocus onClick={() => setOpen(false)}>关闭</button></div>
        {value ? <>
          <p className="mt-3">研究输入 {value.reviewed_at} · 未复权收盘 ${value.raw_close.toFixed(2)} · {value.status === 'available' ? '研究输入有效' : value.status === 'expired' ? '研究输入已过期' : '研究输入不可用'}</p>
          <p className="mt-3">PE比较 = 当前PE / 五年年末正PE中位数 − 1。当前 {value.current_pe?.toFixed(2) ?? '—'} 倍；年度中位数 {value.pe_5y_median?.toFixed(2) ?? '—'} 倍，{value.pe_sample_count} 个年度有效样本。属于财年年末回顾比较，不是五年月度/每日中位数；亏损年不按负PE算便宜。</p>
          <p className="mt-3">正常化FCF收益率：最近五个完整财年标准FCF的中位数 / 当前上市经济股权市值；{value.fcf_sample_count} 年样本。标准FCF未扣股权薪酬与并购款，不是可分配FCFE。{value.cashflow_method === 'not_applicable_financial' ? '本股金融现金流口径不适用。' : `历史中位数 ${value.normalized_fcf_usd_m?.toLocaleString('en-US') ?? '—'} 百万美元。`}</p>
          <p className="mt-3">悲观合理价：既有独立压力情景，估值日 {value.valued_at ?? '未核实或已过期'}，60天有效；价差 = 合理价 / 未复权现价 − 1。完整假设见本行建议价详情，不是保底价格。</p>
          {value.notes.map((note, index) => <p className="mt-2" key={index}>{note}</p>)}
          <ul className="mt-3 space-y-2">{value.sources.map(source => <li key={source.url}><a className="text-sky-700 underline" href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a></li>)}</ul>
        </> : <p className="mt-3">旧快照尚未包含价值研究字段，请等待本批数据生成。缺失不代表收益率为零或公司安全。</p>}
      </section>
    </div>}
  </>
}
