/**
 * DEV/QA ONLY — an AiRunner backed by the local Claude Code CLI instead of a BYOK
 * API key. Lets us run real product pipelines against Opus with local auth (no key,
 * no separate billing setup) for testing. NEVER imported by production routes; only
 * the dev-gated /api/store/qa-run uses it. Output is coerced to each product's Zod
 * schema (schema → JSON Schema instruction → parse → validate → one retry).
 */
import { spawn } from 'node:child_process'
import { tmpdir } from 'node:os'
import { z } from 'zod'
import type { AiRunner } from '../../../lib/store/types'
import { StoreErr } from '../../../lib/store/errors'

export interface CcCallMeta {
  costUSD: number
  ms: number
  model: string
  inputTokens?: number
  outputTokens?: number
}

interface CcEnvelope {
  result?: string
  total_cost_usd?: number
  duration_ms?: number
  is_error?: boolean
  modelUsage?: Record<string, { inputTokens?: number; outputTokens?: number }>
}

function runClaude(prompt: string, model: string): Promise<CcEnvelope> {
  return new Promise((resolve, reject) => {
    const child = spawn(
      'claude',
      [
        '-p',
        '--output-format',
        'json',
        '--model',
        model,
        '--no-session-persistence',
        '--max-budget-usd',
        '1',
      ],
      { cwd: tmpdir(), env: process.env }
    )
    let out = ''
    let err = ''
    const kill = setTimeout(() => child.kill('SIGKILL'), 280_000)
    child.stdout.on('data', (d) => (out += d))
    child.stderr.on('data', (d) => (err += d))
    child.on('error', (e) => {
      clearTimeout(kill)
      reject(e)
    })
    child.on('close', (code) => {
      clearTimeout(kill)
      if (code !== 0 && !out)
        return reject(new Error(`claude exited ${code}: ${err.slice(0, 300)}`))
      try {
        resolve(JSON.parse(out) as CcEnvelope)
      } catch {
        reject(new Error(`claude output not JSON: ${out.slice(0, 300)}`))
      }
    })
    child.stdin.write(prompt)
    child.stdin.end()
  })
}

/** Pull the first balanced JSON object out of model text (handles fences/prose). */
function extractJson(text: string): unknown {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/)
  const body = fenced ? fenced[1]! : text
  const start = body.indexOf('{')
  const end = body.lastIndexOf('}')
  if (start < 0 || end <= start) throw new Error('no JSON object in output')
  return JSON.parse(body.slice(start, end + 1))
}

export function makeClaudeCodeRunner(opts?: { model?: string; meta?: CcCallMeta[] }): AiRunner {
  const model = opts?.model ?? 'opus'

  async function structured<T>(o: {
    system: string
    prompt: string
    schema: z.ZodSchema<T>
  }): Promise<T> {
    let jsonSchema: unknown
    try {
      jsonSchema = z.toJSONSchema(o.schema as z.ZodType)
    } catch {
      jsonSchema = { note: 'schema-unavailable — infer from the field names in the instructions' }
    }
    let lastErr = ''
    for (let attempt = 0; attempt < 2; attempt++) {
      const prompt =
        `${o.system}\n\n` +
        `Respond with ONLY a single JSON object (no prose, no markdown fences) that validates against this JSON Schema:\n${JSON.stringify(jsonSchema)}\n\n` +
        (attempt
          ? `Your previous output FAILED validation: ${lastErr}\nReturn corrected JSON only.\n\n`
          : '') +
        `TASK:\n${o.prompt}`
      const env = await runClaude(prompt, model)
      if (opts?.meta) {
        const mu = env.modelUsage ? Object.values(env.modelUsage)[0] : undefined
        opts.meta.push({
          costUSD: env.total_cost_usd ?? 0,
          ms: env.duration_ms ?? 0,
          model: env.modelUsage ? Object.keys(env.modelUsage)[0]! : model,
          inputTokens: mu?.inputTokens,
          outputTokens: mu?.outputTokens,
        })
      }
      try {
        const obj = extractJson(env.result ?? '')
        const parsed = o.schema.safeParse(obj)
        if (parsed.success) return parsed.data
        lastErr = JSON.stringify(parsed.error.issues.slice(0, 6))
      } catch (e) {
        lastErr = e instanceof Error ? e.message : String(e)
      }
    }
    throw new StoreErr({
      code: 'PROVIDER_ERROR',
      userMessage: 'Claude Code output did not validate against the contract.',
      retryable: true,
      quotaSpent: false,
      detail: lastErr,
    })
  }

  return {
    structured,
    // QA doesn't need true streaming — resolve once, emit a single partial.
    async structuredStream(o) {
      const r = await structured(o as Parameters<typeof structured>[0])
      o.onPartial(r as Parameters<typeof o.onPartial>[0])
      return r as never
    },
    async ping() {
      /* local auth — no pre-check needed */
    },
  }
}
