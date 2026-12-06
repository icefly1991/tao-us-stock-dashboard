import { readFile, mkdir, copyFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const metadata = JSON.parse(await readFile(new URL('public/data/quality-review.json', root), 'utf8'))
if (!/^reports\/\d{4}-\d{2}-\d{2}-quality-pool\.html$/.test(metadata.report) || metadata.report !== `reports/${metadata.reviewed_at}-quality-pool.html`) throw new Error('Invalid quality report path')
const basename = metadata.report.slice('reports/'.length, -5)
const snapshot = JSON.parse(await readFile(new URL(`docs/reviews/${basename}.json`, root), 'utf8'))
if (snapshot.research_date !== metadata.reviewed_at || snapshot.review_due !== metadata.review_due || snapshot.rows.length !== 100 || new Set(snapshot.rows.map(row => row.symbol)).size !== 100) throw new Error('Quality report and metadata disagree')
await mkdir(new URL('public/reports/', root), { recursive: true })
for (const extension of ['html', 'json']) {
  await copyFile(new URL(`docs/reviews/${basename}.${extension}`, root), new URL(`public/reports/${basename}.${extension}`, root))
}
console.log(`Quality report copied: ${fileURLToPath(new URL(metadata.report, new URL('public/', root)))}`)
