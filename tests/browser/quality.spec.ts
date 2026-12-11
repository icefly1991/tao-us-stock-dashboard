import { test, expect } from '@playwright/test'
import { seed, dashboard, boxes } from './fixtures'

test.beforeEach(async ({ page }) => {
  await seed(page)
  await page.clock.setFixedTime(new Date('2026-12-05T12:00:00Z'))
  page.on('pageerror', error => { throw error })
})

test('高质量列表独立成员，报告仅在小标题，保留两口径五视图', async ({ page }) => {
  await page.route('**/data/financing-review.json', route => route.fulfill({ json: { schema_version: 1, generated_at: '2026-12-05T12:00-05:00', rows: [] } }))
  await page.goto('#/quality')
  await expect(page.getByRole('heading', { name: 'Quality 100 V4 · 高质量股观察列表', exact: true })).toBeVisible()
  await expect(page.locator('[data-code]')).toHaveCount(2)
  await expect(page.locator('[data-code="BBB"]')).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'A 档', exact: true })).toHaveCount(0)
  const link = page.getByRole('link', { name: '入选理由与研究报告 ↗' })
  await expect(link).toHaveAttribute('href', '/tao-us-stock-dashboard/reports/2026-12-05-quality-pool.html')
  await expect(page.locator('h1').locator('..').locator('.quality-list-info')).toContainText('2027-06-05')
  await expect(page.locator('.ranking-section .quality-list-info')).toHaveCount(0)
  await expect(page.locator('.page-help summary').filter({ hasText: '价格研究' })).toContainText('已建模 1/2 · 待估值 1')
  await expect(page.locator('.financing-controls')).toContainText('本列表三维核实 0 · 部分核实 0 · 待核 2')
  for (const name of ['复权价', '未复权价']) {
    await page.getByRole('button', { name, exact: true }).click()
    for (const label of ['52周内进度', '距52周高点', '距52周低点', '距年线', '今年涨跌幅']) {
      await page.getByRole('combobox', { name: '排序字段' }).selectOption({ label })
      await expect(page.locator('[data-code]')).toHaveCount(2)
    }
  }
  await page.getByRole('link', { name: '活跃股观察列表', exact: true }).click()
  await expect(page.locator('[data-code="BBB"]')).toBeVisible()
  await expect(page.locator('[data-code="AAA"]')).toHaveCount(0)
})

test('高质量箱体只用独立扫描文件，保留量价RSI窗口', async ({ page }) => {
  await page.goto('#/quality-boxes')
  await expect(page.getByRole('heading', { name: '高质量股箱体观察', exact: true })).toBeVisible()
  await expect(page.locator('.box-table tbody tr')).toHaveCount(2)
  await expect(page.locator('.box-table')).toContainText('DDD')
  await expect(page.getByRole('button', { name: '查看 CRWV 对照' })).toHaveCount(0)
  await expect(page.locator('header .quality-list-info a')).toBeVisible()
  await expect(page.getByTestId('box-volume-panel')).toBeVisible()
  await expect(page.getByTestId('box-rsi-panel')).toBeVisible()
  await page.getByRole('button', { name: '最近一年背景', exact: true }).click()
  await expect(page.getByTestId('box-chart-date')).toHaveText('2026-09-25')
})

for (const [instant, overdue] of [['2027-06-04T15:59:59Z', false], ['2027-06-04T16:00:00Z', true]] as const) {
  test(`半年复核北京时间到期边界 ${overdue}`, async ({ page }) => {
    await page.clock.setFixedTime(new Date(instant))
    await page.goto('#/quality')
    await expect(page.locator('.quality-list-info')).toContainText('2027-06-05')
    await expect(page.getByText('已到半年复核日，请确认后手动更新名单和研究。')).toHaveCount(overdue ? 1 : 0)
  })
}

test('研究资料失败可以重试，错误日期及链接不显示', async ({ page }) => {
  let bad = true
  await page.route('**/data/quality-review.json', route => route.fulfill({ json: bad ? { schema_version: 1, reviewed_at: '2026-02-30', review_due: '2026-08-30', interval_months: 6, report: 'javascript:alert(1)' } : { schema_version: 1, reviewed_at: '2026-12-05', review_due: '2027-06-05', interval_months: 6, report: 'reports/2026-12-05-quality-pool.html' } }))
  await page.goto('#/quality')
  await expect(page.locator('.quality-list-info [role="alert"]')).toBeVisible()
  await expect(page.locator('.quality-list-info a')).toHaveCount(0)
  bad = false
  await page.getByRole('button', { name: '重试', exact: true }).click()
  await expect(page.locator('.quality-list-info a')).toBeVisible()
})

test('旧快照缺少quality集合与误接活跃箱体均明确报错', async ({ page }) => {
  const data = dashboard()
  data.collections = data.collections.filter(row => row.id !== 'quality')
  await page.route('**/data/dashboard.json', route => route.fulfill({ json: data }))
  await page.goto('#/quality')
  await expect(page.getByRole('alert')).toContainText('当前列表数据缺失')
  await expect(page.locator('[data-code]')).toHaveCount(0)
  await page.route('**/data/quality-boxes.json', route => route.fulfill({ json: boxes() }))
  await page.goto('#/quality-boxes')
  await expect(page.getByRole('alert')).toContainText('箱体数据暂不可用')
})

for (const width of [320, 390, 768, 1024, 1279, 1440, 1920]) {
  test(`新两页与报告移动桌面边界 ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 })
    for (const route of ['quality', 'quality-boxes']) {
      await page.goto(`#/${route}`)
      await expect(page.locator('.quality-list-info a')).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
    }
    const response = await page.request.get('reports/2026-12-05-quality-pool.html')
    expect(response.ok()).toBe(true)
    expect(await response.text()).toContain('100只')
  })
}
