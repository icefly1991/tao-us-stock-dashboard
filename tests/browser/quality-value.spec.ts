import { test, expect } from '@playwright/test'
import { seed, dashboard } from './fixtures'

test.beforeEach(async ({ page }) => {
  await seed(page)
  await page.clock.setFixedTime(new Date('2026-12-08T18:00:00Z'))
  const data = dashboard()
  for (const mode of ['raw', 'adjusted'] as const) for (const row of data.adjustments[mode].rows) {
    if (!['AAA', 'DDD'].includes(row.code)) continue
    const financial = row.code === 'DDD'
    Object.assign(row, {
      quality_rating: financial ? 'B' : 'S', quality_rating_reviewed_at: '2026-12-08',
      pe_vs_5y_median_pct: financial ? 50 : 25,
      normalized_fcf_yield_pct: financial ? null : 4,
      pessimistic_gap_pct: financial ? 50 : -40,
      quality_value: {
        reviewed_at: '2026-12-08', raw_close: 100, status: 'available',
        current_pe: financial ? 45 : 10, pe_5y_median: financial ? 30 : 8, pe_sample_count: 5,
        pe_vs_5y_median_pct: financial ? 50 : 25, normalized_fcf_usd_m: financial ? null : 40,
        fcf_sample_count: 5, normalized_fcf_yield_pct: financial ? null : 4,
        cashflow_method: financial ? 'not_applicable_financial' : 'median_reported_fcf',
        pessimistic_value: financial ? 150 : 60, pessimistic_gap_pct: financial ? 50 : -40,
        valued_at: '2026-12-08', notes: ['这是研究假设，不是公司预测。'], sources: [{ title: '年度PE与现金流来源', url: 'https://stockanalysis.com/stocks/aapl/financials/ratios/' }],
      },
    })
  }
  await page.route('**/data/dashboard.json', route => route.fulfill({ json: data }))
})

test('价值两列同时显示、两口径一致、数字排序、金融不适用及评级', async ({ page }) => {
  await page.goto('#/quality')
  for (const mode of ['复权价', '未复权价']) {
    await page.getByRole('button', { name: mode, exact: true }).click()
    await page.getByRole('combobox', { name: '排序字段' }).selectOption({ label: 'PE相对5年中位数' })
    await expect(page.locator('[data-code]').first()).toHaveAttribute('data-code', 'AAA')
    await expect(page.locator('[data-code="AAA"] [data-label="PE相对5年中位数"]')).toContainText('+25.0%')
    await page.getByRole('combobox', { name: '排序字段' }).selectOption({ label: '正常化FCF收益率' })
    await expect(page.locator('[data-code="AAA"] [data-label="正常化FCF收益率"]')).toContainText('+4.0%')
    await expect(page.locator('[data-code="DDD"] [data-label="正常化FCF收益率"]')).toContainText('不适用')
    await expect(page.locator('[data-code]').first()).toHaveAttribute('data-code', 'AAA')
    await expect(page.locator('[data-label="悲观合理价差"]')).toHaveCount(0)
    await expect(page.locator('option[value="pessimistic_gap_pct"]')).toHaveCount(0)
    await expect(page.locator('[data-code="AAA"] .scenario-prices')).toBeVisible()
  }
  await page.getByRole('combobox', { name: '企业质量评级' }).selectOption('S')
  await expect(page.locator('[data-code]')).toHaveCount(1)
  await expect(page.locator('[data-code]')).toHaveAttribute('data-code', 'AAA')
  await page.getByRole('link', { name: '活跃股观察列表', exact: true }).click()
  await expect(page.getByRole('button', { name: '正常化FCF收益率', exact: true })).toHaveCount(0)
})

test('指标详情解释年度样本与假设，键盘关闭', async ({ page }) => {
  await page.goto('#/quality')
  await page.getByRole('combobox', { name: '排序字段' }).selectOption({ label: 'PE相对5年中位数' })
  await page.locator('[data-code="AAA"] [data-label="PE相对5年中位数"]').getByRole('button', { name: 'AAA价值指标详情', exact: true }).click()
  const dialog = page.getByRole('dialog', { name: 'AAA价值指标详情' })
  await expect(dialog).toContainText('不是五年月度/每日中位数')
  await expect(dialog).toContainText('未扣股权薪酬与并购款')
  await expect(dialog).toContainText('2026-12-08')
  await expect(dialog.getByRole('link', { name: '年度PE与现金流来源' })).toHaveAttribute('href', /stockanalysis\.com/)
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
})

for (const width of [320, 390, 768, 1024, 1279, 1440, 1920]) {
  test(`价值指标边界 ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 })
    await page.goto('#/quality')
    for (const metric of ['PE相对5年中位数', '正常化FCF收益率']) {
      await page.getByRole('combobox', { name: '排序字段' }).selectOption({ label: metric })
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
      const bounds = await page.locator('[data-code="AAA"]').evaluate(row => [...row.querySelectorAll('.metric-line-content')].map(cell => {
        const box = cell.getBoundingClientRect()
        const outer = cell.closest('.metric-line')!.getBoundingClientRect()
        return { right: box.right, left: box.left, outerRight: outer.right, outerLeft: outer.left, size: parseFloat(getComputedStyle(cell).fontSize), height: box.height }
      }))
      expect(bounds.every(b => b.left >= b.outerLeft - 1 && b.right <= b.outerRight + 1 && b.size >= 10)).toBe(true)
    }
  })
}

test('旧快照新指标不挪用其他值，坏数值不展示', async ({ page }) => {
  await page.route('**/data/dashboard.json', route => route.fulfill({ json: dashboard() }))
  await page.goto('#/quality')
  await page.getByRole('combobox', { name: '排序字段' }).selectOption({ label: '正常化FCF收益率' })
  await expect(page.locator('[data-code="AAA"] [data-label="正常化FCF收益率"]')).toContainText('待核实')
  const bad = dashboard()
  Object.assign(bad.adjustments.raw.rows[0], { quality_value: { current_pe: '10' } })
  await page.route('**/data/dashboard.json', route => route.fulfill({ json: bad }))
  await page.reload()
  await expect(page.getByRole('alert')).toContainText('行情暂不可用')
})

for (const width of [390, 1440]) {
  test(`全部七项固定显示与逐项双向排序 ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 })
    await page.goto('#/quality')
    await expect(page.locator('[aria-label="指标选项"]')).toHaveCount(0)
    await expect(page.getByRole('combobox', { name: '排序字段' })).toHaveValue('position_52w_pct')
    const metrics = ['52周内进度', '距年线', '今年涨跌幅', '距52周高点', '距52周低点', 'PE相对5年中位数', '正常化FCF收益率']
    const row = page.locator('[data-code="AAA"]')
    const labels = await row.locator(':scope > [data-label]').evaluateAll(cells => cells.map(cell => cell.getAttribute('data-label')))
    expect(labels).toEqual(['业务/板块', '融资／稀释风险', '收盘价', '今日', '本月涨跌幅', '距年线', '今年涨跌幅', '距52周低点', '距52周高点', 'PE相对5年中位数', '正常化FCF收益率', 'since 11/20', '建议价 · 乐观 / 保守 / 极端保守 / 分析师低位', '近3月日均波幅', 'RSI(14) / 年内分位', '52周内进度'])
    await expect(page.getByTestId('column-header').locator(':scope > div')).toHaveCount(18)

    for (const mode of ['复权价', '未复权价']) {
      await page.getByRole('button', { name: mode, exact: true }).click()
      for (const metric of metrics) {
        await page.getByRole('combobox', { name: '排序字段' }).selectOption({ label: metric })
        for (const direction of ['asc', 'desc']) {
          const values = await page.locator('[data-code]').evaluateAll(rows => rows.map(row => row.getAttribute('data-sort-value')))
          const numeric = values.filter(value => value !== 'missing').map(Number)
          expect(numeric).toEqual([...numeric].sort((a, b) => direction === 'asc' ? a - b : b - a))
          expect(values.slice(numeric.length).every(value => value === 'missing')).toBe(true)
          for (const label of metrics) await expect(row.locator(`[data-label="${label}"]`)).toBeVisible()
          expect(await row.locator(':scope > [data-label]').evaluateAll(cells => cells.map(cell => cell.getAttribute('data-label')))).toEqual(labels)
          if (direction === 'asc') await page.getByRole('button', { name: '切换排序方向' }).click()
        }
      }
    }
    await page.getByRole('button', { name: '按52周内进度排序', exact: true }).click()
    await expect(page.getByRole('combobox', { name: '排序字段' })).toHaveValue('position_52w_pct')
    await expect(page.getByRole('button', { name: '切换排序方向' })).toHaveText('升序 ↑')
    await page.getByRole('button', { name: '按52周内进度排序', exact: true }).click()
    await expect(page.getByRole('button', { name: '切换排序方向' })).toHaveText('降序 ↓')
    await row.scrollIntoViewIfNeeded()
    await page.screenshot({ path: `.cache/cr061-quality-${width}.png` })
  })
}
