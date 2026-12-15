/**
 * DEV-ONLY QA harness endpoint. Runs a product's REAL pipeline (prompt + schema
 * + model) directly, skipping payment/token/KV — the truest "review the output
 * minus payment." Hard-gated: 404 unless NODE_ENV !== 'production' AND
 * STORE_DEV_TOKENS=1.
 *
 * engine: 'claude-code' (default) runs against the local Claude Code CLI (local
 * auth, no key). engine: 'byok' uses a real provider key from x-test-byok-key.
 */
import { getProduct } from '../../../../lib/store/products'
import { makeAiRunner } from '../../../../lib/store/ai'
import { makeClaudeCodeRunner, type CcCallMeta } from '../../../../server/store/qa/ai-claude-code'
import type { AiProvider, AiRunner, RunEvent } from '../../../../lib/store/types'
import { storeClosedResponse, storeIsLive } from '../../../../lib/store/launch'

export const maxDuration = 300

export async function POST(req: Request): Promise<Response> {
  if (!storeIsLive()) return storeClosedResponse()
  if (process.env.NODE_ENV === 'production' || process.env['STORE_DEV_TOKENS'] !== '1') {
    return Response.json({ ok: false, error: 'disabled' }, { status: 404 })
  }

  const body = (await req.json().catch(() => null)) as {
    slug?: string
    input?: unknown
    provider?: AiProvider
    engine?: 'claude-code' | 'byok'
  } | null
  if (!body?.slug) return Response.json({ ok: false, error: 'missing slug' }, { status: 400 })

  const product = getProduct(body.slug)
  if (!product) return Response.json({ ok: false, error: `unknown ${body.slug}` }, { status: 400 })

  const engine = body.engine ?? 'claude-code'
  const key = req.headers.get('x-test-byok-key')
  if (engine === 'byok' && !key) {
    return Response.json({ ok: false, error: 'byok engine needs x-test-byok-key' }, { status: 400 })
  }

  const inputSchema = await product.inputSchema()
  const parsed = inputSchema.safeParse(body.input)
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: 'input invalid', issues: parsed.error.issues },
      { status: 422 }
    )
  }

  const ccMeta: CcCallMeta[] = []
  const ai: AiRunner =
    engine === 'byok'
      ? makeAiRunner(body.provider ?? 'anthropic', key!)
      : makeClaudeCodeRunner({ meta: ccMeta })

  const events: RunEvent[] = []
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 290_000)

  const t0 = Date.now()
  try {
    const pipeline = await product.pipeline()
    const output = await pipeline({
      input: parsed.data,
      ai,
      emit: (e: RunEvent) => events.push(e),
      signal: controller.signal,
    })
    const ms = Date.now() - t0
    const outputSchema = await product.outputSchema()
    const check = outputSchema.safeParse(output)
    return Response.json({
      ok: true,
      engine,
      ms,
      costUSD: ccMeta.reduce((s, m) => s + m.costUSD, 0),
      inTokens: ccMeta.reduce((s, m) => s + (m.inputTokens ?? 0), 0),
      outTokens: ccMeta.reduce((s, m) => s + (m.outputTokens ?? 0), 0),
      aiCalls: ccMeta.length,
      model: ccMeta[0]?.model,
      schemaValid: check.success,
      schemaIssues: check.success ? [] : check.error.issues.slice(0, 8),
      phases: events.map((e) => e.phase),
      output,
    })
  } catch (e) {
    const ms = Date.now() - t0
    const payload =
      e && typeof e === 'object' && 'payload' in e
        ? (e as { payload: unknown }).payload
        : { message: e instanceof Error ? e.message : String(e) }
    return Response.json({ ok: false, engine, ms, error: payload }, { status: 200 })
  } finally {
    clearTimeout(timer)
  }
}
