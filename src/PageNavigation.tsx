export default function PageNavigation({ page }: { page: 'watchlist' | 'research' | 'boxes' | 'pool' | 'pool-boxes' | 'quality' | 'quality-boxes' }) {
  return <nav aria-label="列表页面" className="page-navigation">
    {([['watchlist', '持仓股'], ['research', '活跃股观察列表'], ['boxes', '箱体观察'], ['quality', '高质量股观察列表'], ['quality-boxes', '高质量股箱体观察'], ['pool', '高风险公司股票池'], ['pool-boxes', '高风险公司箱体研究']] as const).filter(([id]) => SHOW_HIGH_RISK_POOL || !id.startsWith('pool')).map(([id, label]) =>
      <a key={id} href={`#/${id}`} className={`page-link ${page === id ? 'selected' : ''}`} aria-current={page === id ? 'page' : undefined}>{label}</a>)}
  </nav>
}
import { SHOW_HIGH_RISK_POOL } from './features'

