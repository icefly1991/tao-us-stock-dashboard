import { test, expect } from '@playwright/test'
import { dashboard, boxes, seed, enablePoolForRegression } from './fixtures'

for (const width of [320, 390, 768, 1024, 1279, 1440, 1920]) {
  for (const route of ['watchlist', 'research', 'quality', 'pool']) {
    test(`每股紧凑单行与表头同步 ${route} ${width}`, async ({ page }) => {
      if (route === 'pool') await enablePoolForRegression(page)
      await page.setViewportSize({ width, height: 900 })
      await seed(page)
      const data = dashboard()
      for (const mode of ['adjusted', 'raw'] as const) {
        Object.assign(data.adjustments[mode].rows.find(row => row.code === 'AAA')!, {
          high_52w: 123456.78, low_52w: .000123,
          distance_52w_high_pct: -99.9, distance_52w_low_pct: 98765.4,
        })
      }
      data.collections.push({ id: 'pool', label: '高风险公司股票池', codes: ['AAA', 'SUSP'], summaries: { adjusted: { watchlist_total: 2, today_up: 1, today_down: 0 }, raw: { watchlist_total: 2, today_up: 1, today_down: 0 } } })
      await page.route('**/data/dashboard.json', r => r.fulfill({ json: data }))
      await page.goto(`#/${route}`)
      const sort = page.getByRole('button', { name: /近3月日均波幅/ })
      await sort.click()
      await expect(sort).toHaveAttribute('aria-pressed', 'true')
      await sort.click()
      for (const mode of ['复权价', '未复权价']) {
        await page.getByRole('button', { name: mode, exact: true }).click()
        for (const metric of ['距年线', '今年涨跌幅', '距52周高点', '距52周低点', '52周内进度']) {
          await page.getByRole('combobox', { name: '排序字段' }).selectOption({ label: metric })
          await expect(page.locator('.market-row').first()).toBeVisible()
          expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
          const scroll = page.getByTestId('table-scroll')
          if (route === 'pool') {
            expect(await scroll.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
          } else {
            if (width >= 1024) {
              expect(await scroll.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
              await scroll.evaluate(el => { el.scrollLeft = 500 })
              expect(await scroll.evaluate(el => el.scrollLeft)).toBe(0)
            } else {
              expect(await scroll.evaluate(el => el.scrollWidth > el.clientWidth)).toBe(true)
              await scroll.evaluate(el => { el.scrollLeft = 500 })
              await expect.poll(() => page.locator('.ranking-header-scroll').evaluate(el => el.scrollLeft)).toBe(500)
              await page.locator('.ranking-header-scroll').evaluate(el => { el.scrollLeft = 300 })
              await expect.poll(() => scroll.evaluate(el => el.scrollLeft)).toBe(300)
              await scroll.evaluate(el => { el.scrollLeft = 0 })
            }
            expect(await page.locator('.market-row').evaluateAll(rows => rows.every(row => {
              const rect = row.getBoundingClientRect()
              return rect.height <= 170 && [...row.children].every(cell => {
                const bounds = cell.getBoundingClientRect()
                return bounds.top >= rect.top - 1 && bounds.bottom <= rect.bottom + 1
              })
            }))).toBe(true)
          }
          // Check actual cells, including long labels and the final column; hiding overflow cannot pass.
          expect(await page.locator('.market-row').evaluateAll(rows => rows.flatMap(row => Array.from(row.children).flatMap(cell => {
            const box = cell.getBoundingClientRect(), parent = row.getBoundingClientRect()
            return box.left >= parent.left - 1 && box.right <= parent.right + 1 && cell.scrollWidth <= cell.clientWidth + 1 ? [] : [{ text: cell.textContent, width: cell.clientWidth, scroll: cell.scrollWidth }]
          })))).toEqual([])
          expect(await page.locator('.market-row .metric-bubble, .market-row .financing-block, .market-row .scenario-prices, .market-row .rsi-cell').evaluateAll(bubbles => bubbles.every(el => getComputedStyle(el).textAlign === 'center'))).toBe(true)
          expect(await page.locator('.market-row .metric-line').evaluateAll(values => values.every(el => {
            const inner = el.querySelector('.metric-line-content')!
            const bounds = el.getBoundingClientRect(), text = inner.getBoundingClientRect()
            const lines = innerWidth >= 1024 && innerWidth < 1400 && el.querySelector('.range-price') ? 2 : 1
            return text.height <= Number.parseFloat(getComputedStyle(el).lineHeight) * lines + 1 && text.left >= bounds.left - 1 && text.right <= bounds.right + 1 && el.scrollWidth <= el.clientWidth + 1
          }))).toBe(true)
          if (route === 'pool' && width < 1024) {
            await expect(page.getByTestId('column-header')).toBeHidden()
            await expect(page.locator('.market-row [data-label]').first()).toBeVisible()
          } else await expect(page.getByTestId('column-header')).toBeVisible()
        }
      }
    })
  }
  for (const route of ['boxes', 'pool-boxes']) {
    test(`箱体所有字段无需横滑 ${route} ${width}`, async ({ page }) => {
      if (route === 'pool-boxes') await enablePoolForRegression(page)
      await page.setViewportSize({ width, height: 900 })
      await seed(page)
      await page.route('**/data/pool-boxes.json', r => r.fulfill({ json: boxes() }))
      await page.goto(`#/${route}`)
      await expect(page.locator('.box-table tbody tr')).toHaveCount(2)
      const scroll = page.locator('.box-table-scroll')
      expect(await scroll.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
      await scroll.evaluate(el => { el.scrollLeft = 500 })
      expect(await scroll.evaluate(el => el.scrollLeft)).toBe(0)
      expect(await page.locator('.box-table tbody td').evaluateAll(cells => cells.every(cell => cell.scrollWidth <= cell.clientWidth + 1))).toBe(true)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
    })
  }
}
