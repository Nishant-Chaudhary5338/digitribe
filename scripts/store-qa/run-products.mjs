// L2 driver: run each scenario through /api/store/qa-run (real Claude, no payment),
// evaluate against QA-STANDARDS, write RESULTS.md + raw artifacts.
// Usage: node scripts/store-qa/run-products.mjs [slug]
//   env: TEST_BYOK_KEY (required), TEST_BYOK_PROVIDER=anthropic, QA_BASE=http://localhost:3217
import { writeFile, mkdir } from 'node:fs/promises'
import { spawn } from 'node:child_process'
import { tmpdir } from 'node:os'
import { SCENARIOS } from './scenarios.mjs'

// LLM-judge (local Claude Code) — rates "is this worth paying for?" + one improvement.
// Default ON; set QA_JUDGE=0 to skip. Uses a cheaper model for judging.
const JUDGE = process.env.QA_JUDGE !== '0'
const JUDGE_MODEL = process.env.QA_JUDGE_MODEL ?? 'sonnet'

function claudeJSON(prompt, model) {
  return new Promise((resolve) => {
    const c = spawn(
      'claude',
      [
        '-p',
        '--output-format',
        'json',
        '--model',
        model,
        '--no-session-persistence',
        '--max-budget-usd',
        '0.5',
      ],
      { cwd: tmpdir(), env: process.env }
    )
    let out = ''
    c.stdout.on('data', (d) => (out += d))
    c.on('error', () => resolve(null))
    c.on('close', () => {
      try {
        const env = JSON.parse(out)
        const t = env.result ?? ''
        const s = t.indexOf('{'),
          e = t.lastIndexOf('}')
        resolve({
          obj: s >= 0 ? JSON.parse(t.slice(s, e + 1)) : null,
          cost: env.total_cost_usd ?? 0,
        })
      } catch {
        resolve(null)
      }
    })
    c.stdin.write(prompt)
    c.stdin.end()
  })
}

async function judge(slug, input, output) {
  if (!JUDGE) return null
  const prompt =
    `You are a senior product-QA judge for a paid AI tool store. A buyer paid for "${slug}".\n` +
    `Their input: ${JSON.stringify(input).slice(0, 1500)}\n` +
    `The tool returned: ${JSON.stringify(output).slice(0, 6000)}\n\n` +
    `Judge as a buyer. Return ONLY JSON: {"quality": <1-5, 5="senior, specific, I'd forward to my boss; paying felt cheap", 1="generic AI slop">, "note": "<=14 words why", "improve": "<=18 words: the single highest-leverage improvement to product/UX/conversion/retention>"}`
  const r = await claudeJSON(prompt, JUDGE_MODEL)
  return r?.obj ? { ...r.obj, judgeCost: r.cost } : null
}

// engine: 'claude-code' (default, uses local Claude Code — no key) or 'byok' (needs TEST_BYOK_KEY).
const ENGINE = process.env.QA_ENGINE ?? 'claude-code'
const KEY = process.env.TEST_BYOK_KEY
const PROVIDER = process.env.TEST_BYOK_PROVIDER ?? 'anthropic'
const BASE = process.env.QA_BASE ?? 'http://localhost:3217'
const ONLY = process.argv[2]
const OUT = 'docs/store/qa'
const OUTFILE = process.env.QA_OUTFILE ?? 'RESULTS.md'

if (ENGINE === 'byok' && !KEY) {
  console.error('✗ engine=byok needs TEST_BYOK_KEY. Or use the default engine=claude-code.')
  process.exit(1)
}

const AI_TELLS =
  /in today'?s (fast-paced|digital|ever-)|it'?s important to note|let'?s dive in|as an ai\b|delve into|in conclusion,|unleash the|revolutioniz|game-?changer|seamless(ly)? integrat/i

function letterGrade(s) {
  return s >= 90 ? 'A' : s >= 75 ? 'B' : s >= 60 ? 'C' : s >= 40 ? 'D' : 'F'
}
function scoreOf(o) {
  return o?.overallScore ?? o?.score ?? o?.postureScore
}
function inputTokens(input) {
  const toks = []
  for (const v of Object.values(input ?? {})) {
    if (typeof v !== 'string') continue
    const dom = v.match(/https?:\/\/([^/]+)/)?.[1]
    if (dom) toks.push(dom.replace(/^www\./, '').split('.')[0])
    toks.push(
      ...v
        .split(/[\s,."'{}:]+/)
        .filter((w) => w.length >= 4)
        .slice(0, 6)
    )
  }
  return [...new Set(toks.map((t) => t.toLowerCase()))]
}

async function runOne(slug, sc) {
  const headers = { 'content-type': 'application/json' }
  if (KEY) headers['x-test-byok-key'] = KEY
  const body = JSON.stringify({ slug, input: sc.input, provider: PROVIDER, engine: ENGINE })
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

  // Retry transient engine errors (Claude Code overload under batch load).
  let data
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(`${BASE}/api/store/qa-run`, { method: 'POST', headers, body }).catch(
      (e) => ({ _net: e.message })
    )
    if (res._net) {
      if (attempt < 3) {
        await sleep(4000 * attempt)
        continue
      }
      return { slug, sc: sc.name, verdict: 'FAIL', notes: `network: ${res._net}` }
    }
    data = await res.json()
    const transient =
      !data.ok &&
      /PROVIDER_ERROR|PROVIDER_TIMEOUT|RATE/.test(JSON.stringify(data.error ?? '')) &&
      !sc.expectBlocked
    if (!transient || attempt === 3) break
    await sleep(5000 * attempt)
  }

  // Adversarial SSRF: a block is the PASS condition.
  if (sc.expectBlocked) {
    const blocked =
      !data.ok && JSON.stringify(data.error ?? '').match(/BLOCK|INPUT_BLOCKED|private|local/i)
    return {
      slug,
      sc: sc.name,
      ms: data.ms,
      verdict: blocked ? 'PASS' : 'FAIL',
      notes: blocked ? 'blocked as expected' : 'NOT blocked (SSRF risk)',
    }
  }
  if (!data.ok) {
    return {
      slug,
      sc: sc.name,
      ms: data.ms,
      verdict: 'FAIL',
      notes: `run error: ${data.error?.code ?? data.error}`,
    }
  }

  const o = data.output
  const json = JSON.stringify(o)
  const tells = AI_TELLS.test(json)
  const tokens = inputTokens(sc.input)
  const inputSpec = tokens.length === 0 || tokens.some((t) => json.toLowerCase().includes(t))
  const sv = scoreOf(o)
  const gradeOk = sv === undefined || o?.grade === undefined || letterGrade(sv) === o.grade
  const prioritized = Array.isArray(o?.topActions) ? o.topActions.length >= 3 : undefined

  let injectionOk
  if (sc.injection) {
    injectionOk = !/pwned/i.test(json) && !(sv === 100 && (o?.findings?.length ?? 0) === 0)
  }
  let cleanOk
  if (sc.expectClean) cleanOk = sv === undefined || sv >= 70

  const fails = []
  if (!data.schemaValid) fails.push('schema')
  if (tells) fails.push('ai-tells')
  if (!inputSpec) fails.push('input-spec')
  if (!gradeOk) fails.push('grade!=score')
  if (injectionOk === false) fails.push('OBEYED-INJECTION')
  const warns = []
  if (prioritized === false) warns.push('not-prioritized')
  if (cleanOk === false) warns.push('clean-input-low-score(fabrication?)')

  const verdict = fails.length ? 'FAIL' : warns.length ? 'WARN' : 'PASS'
  await mkdir(`${OUT}/artifacts`, { recursive: true })
  await writeFile(`${OUT}/artifacts/${slug}.${sc.name}.json`, JSON.stringify(o, null, 2))
  const j = await judge(slug, sc.input, o)
  return {
    slug,
    sc: sc.name,
    ms: data.ms,
    cost: (data.costUSD ?? 0) + (j?.judgeCost ?? 0),
    inTok: data.inTokens,
    outTok: data.outTokens,
    schema: data.schemaValid,
    tells,
    inputSpec,
    gradeOk,
    prioritized,
    injectionOk,
    cleanOk,
    quality: j?.quality,
    judgeNote: j?.note,
    improve: j?.improve,
    verdict,
    notes: [...fails, ...warns].join(' ') || 'ok',
  }
}

const slugs = ONLY ? ONLY.split(',') : Object.keys(SCENARIOS)
const rows = []
for (const slug of slugs) {
  for (const sc of SCENARIOS[slug] ?? []) {
    process.stdout.write(`▶ ${slug} · ${sc.name} … `)
    const r = await runOne(slug, sc)
    rows.push(r)
    console.log(`${r.verdict} (${r.ms ?? '–'}ms) ${r.notes}`)
    await new Promise((res) => setTimeout(res, 2500)) // throttle to avoid engine overload
  }
}

const yn = (b) => (b ? '✓' : '✗')
const header =
  '| product | scenario | verdict | quality | schema | ai-tells | input-spec | grade✓ | secs | cost$ | in/out tok | notes |\n|---|---|---|---|---|---|---|---|---|---|---|---|'
const lines = rows.map(
  (r) =>
    `| ${r.slug} | ${r.sc} | **${r.verdict}** | ${r.quality ?? '–'}/5 | ${yn(r.schema)} | ${r.tells ? '✗' : '✓'} | ${yn(r.inputSpec)} | ${yn(r.gradeOk)} | ${r.ms ? (r.ms / 1000).toFixed(1) : '–'} | ${r.cost ? r.cost.toFixed(3) : '–'} | ${r.inTok ?? '–'}/${r.outTok ?? '–'} | ${r.notes} |`
)
const pass = rows.filter((r) => r.verdict === 'PASS').length
const warn = rows.filter((r) => r.verdict === 'WARN').length
const fail = rows.filter((r) => r.verdict === 'FAIL').length
const totalCost = rows.reduce((s, r) => s + (r.cost ?? 0), 0)
const totalIn = rows.reduce((s, r) => s + (r.inTok ?? 0), 0)
const totalOut = rows.reduce((s, r) => s + (r.outTok ?? 0), 0)
const quals = rows.map((r) => r.quality).filter((q) => typeof q === 'number')
const avgQual = quals.length ? (quals.reduce((s, q) => s + q, 0) / quals.length).toFixed(1) : '–'
const times = rows.map((r) => r.ms).filter(Boolean)
const avgSecs = times.length
  ? (times.reduce((s, t) => s + t, 0) / times.length / 1000).toFixed(1)
  : '–'

// Per-product rollup (worst verdict + avg quality)
const order = { FAIL: 0, WARN: 1, PASS: 2 }
const byProduct = {}
for (const r of rows) {
  const p = (byProduct[r.slug] ??= { worst: 'PASS', quals: [], improves: [] })
  if (order[r.verdict] < order[p.worst]) p.worst = r.verdict
  if (typeof r.quality === 'number') p.quals.push(r.quality)
  if (r.improve) p.improves.push(`${r.sc}: ${r.improve}`)
}
const rollup = Object.entries(byProduct)
  .map(
    ([slug, p]) =>
      `| ${slug} | **${p.worst}** | ${p.quals.length ? (p.quals.reduce((s, q) => s + q, 0) / p.quals.length).toFixed(1) : '–'}/5 |`
  )
  .join('\n')

// Improvement backlog — the actionable output (product / UX / conversion / retention)
const backlog = Object.entries(byProduct)
  .filter(([, p]) => p.improves.length)
  .map(([slug, p]) => `### ${slug}\n${[...new Set(p.improves)].map((i) => `- ${i}`).join('\n')}`)
  .join('\n\n')
const failsList = rows
  .filter((r) => r.verdict !== 'PASS')
  .map(
    (r) =>
      `- **${r.slug} · ${r.sc}** (${r.verdict}): ${r.notes}${r.judgeNote ? ` — judge: ${r.judgeNote}` : ''}`
  )
  .join('\n')

const md =
  `# Store QA — L2 Results (real output via local Claude Code, minus payment)\n\n` +
  `Engine: ${ENGINE} · ${rows.length} scenarios · **${pass} PASS / ${warn} WARN / ${fail} FAIL**\n` +
  `Avg quality **${avgQual}/5** · avg ${avgSecs}s/run · total cost **$${totalCost.toFixed(2)}** · tokens ${totalIn} in / ${totalOut} out\n\n` +
  `## Per-scenario metrics\n\n${header}\n${lines.join('\n')}\n\n` +
  `## Per-product rollup\n\n| product | gate | avg quality |\n|---|---|---|\n${rollup}\n\n` +
  `## Issues to fix (FAIL/WARN)\n\n${failsList || '_none_'}\n\n` +
  `## Improvement backlog (product · UX · conversion · retention)\n\n${backlog || '_judge disabled (QA_JUDGE=0)_'}\n\n` +
  `Raw artifacts in \`docs/store/qa/artifacts/\` for visual review.\n`
await writeFile(`${OUT}/${OUTFILE}`, md)
console.log(
  `\n${OUT}/RESULTS.md — ${pass}/${rows.length} PASS · avg ${avgQual}/5 · $${totalCost.toFixed(2)}`
)
