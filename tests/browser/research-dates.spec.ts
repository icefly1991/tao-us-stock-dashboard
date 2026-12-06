import { test, expect } from '@playwright/test'
import { seed } from './fixtures'

test.beforeEach(async ({ page }) => {
  await seed(page)
  await page.clock.setFixedTime(new Date('2026-12-07T12:00:00Z'))
})

const governance = () => ({ schema_version: 1, reviewed_at: '2026-12-05', rows: [{ code: 'AAA', coverage: 'targeted', reviewed_at: '2026-11-06', filing_date: '2026-11-01', sources: [{ title: 'Synthetic source', url: 'https://www.sec.gov/' }], events: [{ kind: 'controls', label: '测试内控事项', detail: '虚构测试数据，不是证券事实', state: 'current', legal_status: 'disclosed', severity: 'elevated', disclosed_at: '2026-11-01', sources: [{ title: 'Synthetic source', url: 'https://www.sec.gov/' }] }] }] })

test('部分更新批次不续期旧公司治理记录', async ({ page }) => {
  await page.route('**/data/governance-review.json', route => route.fulfill({ json: governance() }))
  await page.goto('#/quality')
  const button = page.getByRole('button', { name: 'AAA 重大事项依据' })
  await expect(button).toContainText('复核已逾期')
  await button.click()
  const dialog = page.getByRole('dialog', { name: 'AAA 重大事项' })
  await expect(dialog).toContainText('复核 2026-11-06')
  await expect(dialog).toContainText('下次复核 2026-12-06（已逾期）')
})

test('公司核查日期不能晚于批次日期', async ({ page }) => {
  const data = governance()
  data.rows[0].reviewed_at = '2026-12-06'
  await page.route('**/data/governance-review.json', route => route.fulfill({ json: data }))
  await page.goto('#/quality')
  await expect(page.getByText('风险资料不可用，不能视为安全')).toBeVisible()
  await expect(page.locator('[data-code="AAA"]')).toBeVisible()
})

test('分析师逐股抓取日期优先，保留未知原始报告日期', async ({ page }) => {
  await page.route('**/data/analyst-targets.json', route => route.fulfill({ json: { schema_version: 1, source: 'Synthetic fixture', fetched_at: '2026-09-01T12:00-04:00', rows: [{ code: 'AAA', symbol: 'AAA', status: 'available', low: 80, mean: 120, high: 160, fetched_at: '2026-12-05T12:00-05:00', quoted_at: null, source_url: 'https://www.sec.gov/' }] } }))
  await page.goto('#/quality')
  const cell = page.locator('[data-code="AAA"] .scenario-prices [data-scenario="analyst-low"]')
  await expect(cell).toHaveAttribute('title', /抓取 2026-12-05/)
  await expect(cell).toHaveAttribute('title', /报告日期未核实/)
  await page.getByRole('button', { name: 'AAA 价格研究依据' }).click()
  const dialog = page.getByRole('dialog', { name: 'AAA 价格研究' })
  await expect(dialog.locator('.analyst-reference')).toContainText('抓取 2026-12-05')
  await expect(dialog.locator('.analyst-reference')).not.toContainText('历史快照')
})
