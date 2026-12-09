import { test, expect } from '@playwright/test'
import { dashboard, seed } from './fixtures'

test.beforeEach(async ({ page }) => {
  await seed(page)
  await page.clock.setFixedTime(new Date('2026-12-09T18:00:00Z'))
  await page.route('**/data/quality-review.json', route => route.fulfill({ json: {
    schema_version: 1, reviewed_at: '2026-12-09', review_due: '2027-06-09', interval_months: 6,
    report: 'reports/2026-12-09-quality-pool.html', policy_version: 'quality100-v4', standards_report: 'reports/quality-pool-policy.html',
  } }))
})

test('两页标题区均有独立稳定标准链接，报告仍单独保留', async ({ page }) => {
  for (const route of ['quality', 'quality-boxes']) {
    await page.goto(`#/${route}`)
    const link = page.getByRole('link', { name: '选股标准与更新规则 ↗', exact: true })
    await expect(link).toHaveAttribute('href', '/tao-us-stock-dashboard/reports/quality-pool-policy.html')
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(page.getByRole('link', { name: '入选理由与研究报告 ↗', exact: true })).toHaveAttribute('href', '/tao-us-stock-dashboard/reports/2026-12-09-quality-pool.html')
    await expect(page.locator('.ranking-section .quality-list-info')).toHaveCount(0)
  }
  const response = await page.request.get('reports/quality-pool-policy.html')
  expect(response.ok()).toBe(true)
  const html = await response.text()
  expect(html).toContain('quality100-v4')
  expect(html).toContain('不随每日价格涨跌改企业质量评级')
  expect(html).toContain('融资续命')
})

test('S/A/B是独立质量评级，旧Q/R/C不映射，坏C级与混合字段拒绝', async ({ page }) => {
  const data = dashboard()
  for (const mode of ['raw', 'adjusted'] as const) for (const row of data.adjustments[mode].rows) {
    if (row.code === 'AAA') Object.assign(row, { quality_rating: 'S', quality_rating_reviewed_at: '2026-12-09' })
    if (row.code === 'DDD') Object.assign(row, { quality_class: 'C' })
  }
  await page.route('**/data/dashboard.json', route => route.fulfill({ json: data }))
  await page.goto('#/quality')
  await expect(page.locator('[data-code="AAA"] .stock-identity')).toContainText('S 级')
  await expect(page.locator('[data-code="DDD"] .stock-identity')).toContainText('评级待更新')
  await expect(page.getByRole('combobox', { name: '企业质量评级' }).locator('option')).toHaveText(['全部 S / A / B', 'S · 核心优质', 'A · 成熟优质', 'B · 重点复核'])
  await page.getByRole('combobox', { name: '企业质量评级' }).selectOption('S')
  await expect(page.locator('[data-code]')).toHaveCount(1)
  for (const bad of [{ quality_rating: 'C', quality_rating_reviewed_at: '2026-12-09' }, { quality_rating: 'A', quality_rating_reviewed_at: '2026-12-09', quality_class: 'Q' }, { quality_rating: 'A', quality_rating_reviewed_at: '2099-01-01' }]) {
    const invalid = dashboard()
    Object.assign(invalid.adjustments.raw.rows[0], bad)
    await page.route('**/data/dashboard.json', route => route.fulfill({ json: invalid }))
    await page.reload()
    await expect(page.getByRole('alert')).toContainText('行情暂不可用')
  }
})

test('标准链接白名单拒绝任意路径与版本混淆，可重试', async ({ page }) => {
  let bad = true
  await page.route('**/data/quality-review.json', route => route.fulfill({ json: {
    schema_version: 1, reviewed_at: '2026-12-09', review_due: '2027-06-09', interval_months: 6,
    report: 'reports/2026-12-09-quality-pool.html', policy_version: 'quality100-v4', standards_report: bad ? 'https://evil.example/policy' : 'reports/quality-pool-policy.html',
  } }))
  await page.goto('#/quality')
  await expect(page.locator('.quality-list-info [role="alert"]')).toBeVisible()
  await expect(page.getByRole('link', { name: '选股标准与更新规则 ↗' })).toHaveCount(0)
  bad = false
  await page.locator('.quality-list-info').getByRole('button', { name: '重试' }).click()
  await expect(page.getByRole('link', { name: '选股标准与更新规则 ↗' })).toBeVisible()
})

test('规则及本期报告320px完整显示', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 })
  for (const path of ['#/quality', '#/quality-boxes', 'reports/quality-pool-policy.html', 'reports/2026-12-09-quality-pool.html']) {
    await page.goto(path)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
  }
})
