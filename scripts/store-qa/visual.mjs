// L1: visual + perf + console-error sweep over the redesigned store (no key, no cost).
// Renders storefront + all 15 sales pages; records load time + console/page errors;
// screenshots full-page (desktop) + mobile storefront. Writes VISUAL-RESULTS.md.
import { chromium } from 'playwright'
import { writeFile, mkdir } from 'node:fs/promises'

const BASE = process.env.QA_BASE ?? 'http://localhost:3217'
const OUT = 'docs/store/qa'
const SHOTS = `${OUT}/shots`
const SLUGS = [
  'agent-ready-kit',
  'conversion-teardown',
  'saas-pricing-teardown',
  'shopify-pdp-optimizer',
  'ad-hook-generator',
  'positioning-generator',
  'dtc-email-flows',
  'scan-my-mcp',
  'mcp-hardening-kit',
  'tool-permission-auditor',
  'agent-injection-suite',
  'prompt-eval-suite',
  'grade-my-agent',
  'golden-dataset-generator',
  'regression-guard',
]
const PAGES = [
  ['storefront', '/store'],
  ['success', '/store/checkout/success'],
  ...SLUGS.map((s) => [s, `/store/${s}`]),
]

await mkdir(SHOTS, { recursive: true })
const b = await chromium.launch()
const rows = []
for (const [name, path] of PAGES) {
  const page = await b.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 })
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 120)))
  page.on('pageerror', (e) => errors.push('PAGEERR: ' + e.message.slice(0, 120)))
  const t0 = Date.now()
  let status = 0
  try {
    const resp = await page.goto(BASE + path, { waitUntil: 'networkidle', timeout: 45000 })
    status = resp?.status() ?? 0
    await page.waitForTimeout(800)
    await page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: true })
  } catch (e) {
    errors.push('NAV: ' + e.message.slice(0, 120))
  }
  const ms = Date.now() - t0
  rows.push({ name, path, status, ms, errors: errors.slice(0, 3) })
  console.log(
    `${status === 200 ? '✓' : '✗'} ${name} ${status} ${ms}ms ${errors.length ? '⚠ ' + errors.length + ' err' : ''}`
  )
  await page.close()
}
// mobile storefront
const m = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
try {
  await m.goto(BASE + '/store', { waitUntil: 'networkidle' })
  await m.waitForTimeout(600)
  await m.screenshot({ path: `${SHOTS}/storefront-mobile.png`, fullPage: true })
} catch {}
await m.close()
await b.close()

const md = `# Store QA — L1 Visual/Perf Results\n\n${rows.length} pages · ${rows.filter((r) => r.status === 200 && !r.errors.length).length} clean\n\n| page | status | load(ms) | console/page errors |\n|---|---|---|---|\n${rows
  .map((r) => `| ${r.name} | ${r.status} | ${r.ms} | ${r.errors.join('; ') || '—'} |`)
  .join('\n')}\n\nShots in \`docs/store/qa/shots/\`.\n`
await writeFile(`${OUT}/VISUAL-RESULTS.md`, md)
console.log(`\nWrote ${OUT}/VISUAL-RESULTS.md`)
