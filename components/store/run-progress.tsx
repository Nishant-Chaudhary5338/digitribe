'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Button } from './ui/button'
import { fadeUp, springSnappy } from '../../lib/store/motion'
import { severityStyle } from '../../lib/store/severity'

export interface LogLine {
  time: string
  text: string
  status?: string
}
export interface LiveFinding {
  text: string
  status?: string
}

/**
 * The run "engine-room" (doc 03 §3) — narrated, live, on the deepest surface.
 * Progress animates scaleX (not width); findings spring in; phase changes are
 * announced (not every tick).
 */
export function RunProgress({
  phaseLabel,
  phaseSub,
  pct,
  log,
  findings,
  eduTip,
  done,
  onCancel,
  onView,
}: {
  phaseLabel: string
  phaseSub?: string
  pct: number
  log: LogLine[]
  findings: LiveFinding[]
  eduTip?: string
  done: boolean
  onCancel: () => void
  onView: () => void
}) {
  const reduce = useReducedMotion()
  return (
    <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg-inverse)] p-6 sm:p-7">
      {/* top: agent + queue */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="relative flex size-12 flex-none items-center justify-center">
            {!done && (
              <>
                <span className="absolute inset-0 [animation:storePulse_1.8s_ease-out_infinite] rounded-full border-2 border-[var(--color-accent)]" />
                <span className="absolute inset-0 [animation:storePulse_1.8s_ease-out_infinite_0.9s] rounded-full border-2 border-[var(--color-accent)]" />
              </>
            )}
            <span className="size-3.5 rounded-full bg-[var(--color-accent)]" />
          </span>
          <div role="status" aria-live="polite">
            <div className="text-[18px] font-bold tracking-[-0.02em] text-[var(--color-text-primary)]">
              {phaseLabel}
            </div>
            {phaseSub && (
              <div className="mt-0.5 font-mono text-[12px] text-[var(--color-text-muted)]">
                {phaseSub}
              </div>
            )}
          </div>
        </div>
        <div className="text-right">
          <div className="text-[32px] leading-none font-extrabold tracking-[-0.03em] text-[var(--color-text-primary)]">
            {pct}%
          </div>
        </div>
      </div>

      {/* progress bar (scaleX, not width) */}
      <div className="my-6 h-1.5 w-full overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--color-text-primary)_12%,transparent)]">
        <motion.div
          className="h-full origin-left rounded-full bg-[var(--color-accent)]"
          initial={false}
          animate={{ scaleX: Math.max(0, Math.min(100, pct)) / 100 }}
          transition={reduce ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-[1.3fr_1fr]">
        {/* live log */}
        <div>
          <div className="mb-3 font-mono text-[11px] tracking-[0.12em] text-[var(--color-text-faint)] uppercase">
            Live log
          </div>
          <div className="max-h-[200px] overflow-y-auto font-mono text-[12.5px] leading-[1.9]">
            {log.map((l, i) => (
              <motion.div
                key={i}
                {...(reduce ? {} : fadeUp)}
                transition={springSnappy}
                className="flex gap-3"
              >
                <span className="text-[var(--color-text-faint)]">{l.time}</span>
                <span style={{ color: l.status ? severityStyle(l.status).color : undefined }}>
                  {l.text}
                </span>
              </motion.div>
            ))}
            {!done && (
              <span className="ml-1 inline-block h-3.5 w-2 [animation:storeBlink_1s_step-end_infinite] bg-[var(--color-accent)] align-middle" />
            )}
          </div>
        </div>

        {/* findings so far */}
        <div>
          <div className="mb-3 font-mono text-[11px] tracking-[0.12em] text-[var(--color-text-faint)] uppercase">
            Found so far · {findings.length}
          </div>
          <div className="flex flex-col gap-2.5">
            <AnimatePresence initial={false}>
              {findings.map((f, i) => (
                <motion.div
                  key={i}
                  layout={!reduce}
                  {...(reduce ? {} : fadeUp)}
                  transition={springSnappy}
                  className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-text-primary)_4%,transparent)] px-3 py-2.5"
                >
                  <span
                    aria-hidden
                    className="mt-1 size-2 flex-none rounded-[2px]"
                    style={{ background: severityStyle(f.status).color }}
                  />
                  <div className="text-[13px] leading-snug text-[var(--color-text-body)]">
                    {f.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3.5 border-t border-[var(--color-hairline)] pt-5">
        {done ? (
          <>
            <span className="text-[15px] font-semibold text-[var(--color-text-primary)]">
              Your result is ready.
            </span>
            <Button variant="primary" size="sm" onClick={onView}>
              View result <ArrowRight className="size-3.5" aria-hidden />
            </Button>
          </>
        ) : (
          <>
            <span className="max-w-[60ch] font-mono text-[12px] leading-relaxed text-[var(--color-text-muted)]">
              {eduTip}
            </span>
            <button
              type="button"
              onClick={onCancel}
              className="font-mono text-[12px] text-[var(--color-text-faint)] underline hover:text-[var(--color-text-muted)]"
            >
              Cancel run
            </button>
          </>
        )}
      </div>
    </div>
  )
}
