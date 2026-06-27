'use client'

/**
 * Generic tool UI — the run state machine (doc 06 §4). Consumes the /run SSE
 * stream over fetch (POST). Data plumbing is unchanged; presentation is the
 * Quiet-Modern redesign: dark engine-room run, designed artifact, trust-first
 * key input, designed error/quota states.
 */
import { useState, useEffect } from 'react'
import { Lock, Check, X, Loader2 } from 'lucide-react'
import { toViewModel } from '../../lib/store/artifact-view-model'
import type { InputField } from '../../lib/store/input-field'
import { RunProgress, type LogLine, type LiveFinding } from './run-progress'
import { ArtifactView } from './artifact/artifact-view'
import { Button } from './ui/button'

type Phase = 'collecting' | 'running' | 'success' | 'error' | 'quota'
type Provider = 'anthropic' | 'openai' | 'google'

interface Props {
  token: string
  slug: string
  productName: string
  providers: Provider[]
  fields: InputField[]
  estSeconds?: number
  runsPerPurchase?: number
}

const PHASE_COPY: Record<string, string> = {
  auth: 'Authorizing',
  validate: 'Validating input',
  key: 'Checking your key',
  crawl: 'Reading your page',
  analyze: 'Analyzing',
  generate: 'Generating',
  render: 'Formatting your result',
  persist: 'Saving',
  done: 'Done',
  error: 'Error',
}
const EDU_TIPS = [
  'A CTA below the fold on mobile can cost 20–30% of conversions on its own.',
  'The best results repeat one specific proof point right beside the action.',
  'Outcome-first headlines beat feature-first ones in most A/B tests.',
]

export function ToolRunner({
  token,
  slug,
  productName,
  providers,
  fields,
  estSeconds = 60,
  runsPerPurchase = 3,
}: Props) {
  const [phase, setPhase] = useState<Phase>('collecting')
  const [inputs, setInputs] = useState<Record<string, string>>({})
  const setField = (key: string, value: string) => setInputs((s) => ({ ...s, [key]: value }))
  const [provider, setProvider] = useState<Provider>(providers[0] ?? 'anthropic')
  const [apiKey, setApiKey] = useState('')
  const [keyState, setKeyState] = useState<'idle' | 'checking' | 'ok' | 'bad'>('idle')
  const [pct, setPct] = useState(0)
  const [runPhase, setRunPhase] = useState('auth')
  const [message, setMessage] = useState('')
  const [log, setLog] = useState<LogLine[]>([])
  const [findings, setFindings] = useState<LiveFinding[]>([])
  const [done, setDone] = useState(false)
  const [artifact, setArtifact] = useState<Record<string, unknown> | null>(null)
  const [error, setError] = useState('')
  const [runId, setRunId] = useState('')

  // Log timestamps derive from progress (pure — no wall clock) so they stay
  // stable across renders.
  function fmtTime(p: number): string {
    return `00:${String(Math.round((p / 100) * estSeconds)).padStart(2, '0')}`
  }

  async function checkKey() {
    if (!apiKey) return
    setKeyState('checking')
    try {
      const res = await fetch('/api/store/key-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider, apiKey }),
      })
      const data = await res.json()
      setKeyState(res.ok && data.valid ? 'ok' : 'bad')
    } catch {
      setKeyState('bad')
    }
  }

  async function run() {
    setPhase('running')
    setPct(5)
    setRunPhase('auth')
    setMessage('Starting…')
    setLog([])
    setFindings([])
    setDone(false)
    setError('')
    const id = crypto.randomUUID()
    setRunId(id)
    let lastPct = 5

    let res: Response
    try {
      res = await fetch(`/api/store/run/${slug}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          byokKey: apiKey,
          provider,
          input: buildInput(),
          runId: id,
        }),
      })
    } catch {
      return fail('Network error — please retry.')
    }

    if (!res.ok || !res.body || !res.headers.get('content-type')?.includes('event-stream')) {
      const body = await res.json().catch(() => null)
      return fail(
        body?.error?.userMessage ?? 'Something went wrong — please retry.',
        body?.error?.code
      )
    }

    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    let buf = ''
    while (true) {
      const { done: streamDone, value } = await reader.read()
      if (streamDone) break
      buf += decoder.decode(value, { stream: true })
      let idx: number
      while ((idx = buf.indexOf('\n\n')) >= 0) {
        const frame = buf.slice(0, idx)
        buf = buf.slice(idx + 2)
        const line = frame.split('\n').find((l) => l.startsWith('data: '))
        if (!line) continue
        let data: Record<string, unknown>
        try {
          data = JSON.parse(line.slice(6))
        } catch {
          continue
        }
        if (data.error) {
          const err = data.error as { userMessage?: string; code?: string }
          return fail(err.userMessage ?? 'Run failed.', err.code)
        }
        if (data.done) {
          setDone(true)
          await loadArtifact(String(data.runId ?? id))
          return
        }
        if (typeof data.pct === 'number') {
          lastPct = data.pct
          setPct(data.pct)
        }
        if (typeof data.phase === 'string') setRunPhase(data.phase)
        if (typeof data.message === 'string') {
          setMessage(data.message)
          const status =
            typeof data.phase === 'string' && data.phase === 'error' ? 'fix' : undefined
          setLog((l) => [...l, { time: fmtTime(lastPct), text: data.message as string, status }])
        }
        if (data.partial) {
          const vm = toViewModel(data.partial)
          const next: LiveFinding[] = vm.dimensions
            .flatMap((d) => (d.findings ?? []).map((f) => ({ text: f, status: d.status })))
            .slice(0, 6)
          if (next.length) setFindings(next)
        }
      }
    }
  }

  async function loadArtifact(runId: string) {
    try {
      const res = await fetch(`/api/store/artifact/${runId}?token=${encodeURIComponent(token)}`)
      if (!res.ok) return fail('Your result was produced but couldn’t be loaded — try refreshing.')
      setArtifact(await res.json())
      // stay on the run panel showing "ready"; user clicks "View result"
    } catch {
      fail('Couldn’t load your result — please retry.')
    }
  }

  function fail(msg: string, code?: string) {
    setError(msg)
    setPhase(code === 'QUOTA_EXHAUSTED' ? 'quota' : 'error')
  }

  function buildInput(): Record<string, string> {
    const out: Record<string, string> = {}
    for (const f of fields) {
      const v = inputs[f.key]?.trim()
      if (v) out[f.key] = v
    }
    return out
  }

  // Deep link from the artifact-ready email: /store/use/[token]?run=<runId>
  useEffect(() => {
    const deepRun = new URLSearchParams(window.location.search).get('run')
    if (!deepRun) return
    void (async () => {
      setRunId(deepRun)
      setPhase('running')
      setPct(100)
      setDone(true)
      await loadArtifact(deepRun)
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const requiredFilled = fields.every((f) => !f.required || (inputs[f.key]?.trim().length ?? 0) > 0)
  const canRun = requiredFilled && keyState === 'ok'
  const targetUrl = fields.find((f) => f.type === 'url')
    ? inputs[fields.find((f) => f.type === 'url')!.key]
    : undefined
  const eduTip = EDU_TIPS[Math.min(EDU_TIPS.length - 1, Math.floor(pct / 34))]

  return (
    <main className="mx-auto max-w-[1080px] px-7 py-10">
      <header className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[11px] tracking-[0.14em] text-[var(--color-accent-text)] uppercase">
            Your tool
          </span>
          <h1 className="mt-1 text-[clamp(1.5rem,3vw,1.85rem)] font-extrabold tracking-[-0.03em] text-[var(--color-text-primary)]">
            {productName}
          </h1>
        </div>
        <span className="rounded-full border border-[var(--color-border)] px-3.5 py-1.5 font-mono text-[12px] text-[var(--color-text-muted)]">
          Runs remaining · {runsPerPurchase}
        </span>
      </header>

      {phase === 'collecting' && (
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1fr_320px]">
          <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6">
            {fields.map((field) => (
              <label key={field.key} className="mb-5 block">
                <span className="mb-2 block text-[14px] font-semibold text-[var(--color-text-primary)]">
                  {field.label}
                  {!field.required && (
                    <span className="font-normal text-[var(--color-text-faint)]"> (optional)</span>
                  )}
                </span>
                {field.type === 'url' ? (
                  <input
                    type="url"
                    value={inputs[field.key] ?? ''}
                    onChange={(e) => setField(field.key, e.target.value)}
                    className="h-11 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3.5 text-sm text-[var(--color-text-primary)] outline-none placeholder:text-[var(--color-text-faint)] focus-visible:border-[var(--color-accent)]"
                    placeholder="https://your-page.com"
                  />
                ) : (
                  <textarea
                    value={inputs[field.key] ?? ''}
                    onChange={(e) => setField(field.key, e.target.value)}
                    rows={fields.length > 2 ? 3 : 5}
                    className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-2)] p-3.5 text-sm text-[var(--color-text-primary)] outline-none placeholder:text-[var(--color-text-faint)] focus-visible:border-[var(--color-accent)]"
                    placeholder={`Your ${field.label.toLowerCase()}…`}
                  />
                )}
              </label>
            ))}

            {/* KeyInput — trust UI */}
            <fieldset className="border-0 p-0">
              <legend className="mb-2 text-[14px] font-semibold text-[var(--color-text-primary)]">
                Your API key
              </legend>
              <div className="mb-2.5 flex gap-2.5">
                <select
                  value={provider}
                  onChange={(e) => {
                    setProvider(e.target.value as Provider)
                    setKeyState('idle')
                  }}
                  aria-label="AI provider"
                  className="h-11 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 font-mono text-[13px] text-[var(--color-text-primary)] outline-none focus-visible:border-[var(--color-accent)]"
                >
                  {providers.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
                <div className="flex h-11 flex-1 items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3.5 focus-within:border-[var(--color-accent)]">
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => {
                      setApiKey(e.target.value)
                      setKeyState('idle')
                    }}
                    onBlur={checkKey}
                    placeholder="sk-…"
                    aria-label="API key"
                    className="flex-1 bg-transparent font-mono text-[14px] text-[var(--color-text-primary)] outline-none placeholder:text-[var(--color-text-faint)]"
                  />
                  <span aria-live="polite" className="flex items-center font-mono text-[11px]">
                    {keyState === 'checking' && (
                      <Loader2 className="size-3.5 animate-spin text-[var(--color-text-faint)]" />
                    )}
                    {keyState === 'ok' && (
                      <span className="flex items-center gap-1 text-[var(--color-success)]">
                        <Check className="size-3.5" /> valid
                      </span>
                    )}
                    {keyState === 'bad' && (
                      <span className="flex items-center gap-1 text-[var(--color-error)]">
                        <X className="size-3.5" /> invalid
                      </span>
                    )}
                  </span>
                </div>
              </div>
              <p className="flex items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-accent-soft)] px-3 py-2.5 text-[12.5px] text-[var(--color-text-muted)]">
                <Lock className="size-3.5 flex-none text-[var(--color-accent-text)]" aria-hidden />
                Used for this run only and never stored.
              </p>
            </fieldset>

            <div className="mt-6">
              <Button variant="primary" size="lg" onClick={run} disabled={!canRun}>
                Run on my key ▶
              </Button>
            </div>
          </div>

          {/* before you run */}
          <aside className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5">
            <div className="mb-3.5 font-mono text-[11px] tracking-[0.12em] text-[var(--color-text-faint)] uppercase">
              Before you run
            </div>
            <div className="flex flex-col gap-3.5 text-[13px] leading-relaxed text-[var(--color-text-muted)]">
              <div>
                <strong className="text-[var(--color-text-primary)]">~{estSeconds} seconds.</strong>{' '}
                Public pages only — your code is never retained.
              </div>
              <div>
                <strong className="text-[var(--color-text-primary)]">≈ $0.40.</strong> Billed to
                your key, not to us. You’ll see the exact run cost after.
              </div>
              <div>
                <strong className="text-[var(--color-text-primary)]">
                  Uses 1 of {runsPerPurchase} runs.
                </strong>{' '}
                Re-run anytime while runs remain.
              </div>
            </div>
          </aside>
        </div>
      )}

      {phase === 'running' && (
        <RunProgress
          phaseLabel={done ? 'Done' : (PHASE_COPY[runPhase] ?? 'Working')}
          phaseSub={done ? 'Your artifact is ready' : message}
          pct={pct}
          log={log}
          findings={findings}
          eduTip={eduTip}
          done={done && !!artifact}
          onCancel={() => setPhase('collecting')}
          onView={() => setPhase('success')}
        />
      )}

      {phase === 'success' && artifact && (
        <ArtifactView
          artifact={artifact}
          productName={productName}
          target={targetUrl}
          runId={runId}
          token={token}
          runMeta={`Run · ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`}
          runsLeft={runsPerPurchase - 1}
          onRunAgain={() => {
            setPhase('collecting')
            setArtifact(null)
          }}
        />
      )}

      {phase === 'error' && (
        <div className="mx-auto max-w-xl rounded-[var(--radius-xl)] border border-[var(--color-error)] bg-[var(--color-bg-card)] p-7">
          <h2 tabIndex={-1} className="text-[18px] font-bold text-[var(--color-text-primary)]">
            That run didn’t complete
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-text-muted)]">{error}</p>
          <p className="mt-1.5 text-[13px] text-[var(--color-text-faint)]">
            Your inputs are kept — just try again.
          </p>
          <div className="mt-5">
            <Button variant="primary" size="md" onClick={() => setPhase('collecting')}>
              Try again
            </Button>
          </div>
        </div>
      )}

      {phase === 'quota' && (
        <div className="mx-auto max-w-xl rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-7 text-center">
          <h2 className="text-[18px] font-bold text-[var(--color-text-primary)]">
            You’ve used all your runs
          </h2>
          <p className="mx-auto mt-2 max-w-[44ch] text-[14px] leading-relaxed text-[var(--color-text-muted)]">
            {error ||
              'This pass is out of runs. Grab another to keep going — pay once, no subscription.'}
          </p>
          <div className="mt-5 flex justify-center">
            <a href={`/store/${slug}`} className="inline-flex">
              <Button variant="primary" size="md">
                Buy another pass
              </Button>
            </a>
          </div>
        </div>
      )}
    </main>
  )
}
