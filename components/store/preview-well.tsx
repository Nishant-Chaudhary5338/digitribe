import { ScoreRing } from './ui/score-ring'
import { SeverityChip } from './ui/severity-chip'
import type { Preview } from '../../lib/store/previews'

/** The artifact-preview thumbnail inside a ProductCard — quality visible before paying. */
export function PreviewWell({ preview }: { preview: Preview }) {
  return (
    <div className="flex h-32 items-center gap-3.5 border-b border-[var(--color-hairline)] bg-[var(--color-surface-2)] p-4">
      {preview.kind === 'grade' && (
        <>
          <ScoreRing
            score={preview.score}
            grade={preview.grade}
            size={64}
            stroke={6}
            showScore={false}
          />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            {preview.rows.map((r) => (
              <div key={r.label} className="flex items-center gap-2 text-[12px]">
                <span className="truncate text-[var(--color-text-muted)]">{r.label}</span>
                <SeverityChip status={r.severity} className="ml-auto" />
              </div>
            ))}
          </div>
        </>
      )}

      {preview.kind === 'files' && (
        <div className="flex w-full flex-col gap-1.5">
          {preview.files.slice(0, 4).map((f) => (
            <div
              key={f}
              className="flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-elevated)] px-2.5 py-1.5 font-mono text-[11.5px] text-[var(--color-text-primary)]"
            >
              <span className="size-1.5 rounded-full bg-[var(--color-success)]" aria-hidden />
              {f}
            </div>
          ))}
        </div>
      )}

      {preview.kind === 'list' && (
        <div className="flex w-full flex-col gap-2">
          {preview.items.slice(0, 3).map((it, i) => (
            <div key={i} className="flex items-baseline gap-2.5">
              <span className="font-mono text-[11px] text-[var(--color-accent-text)]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex-1 text-[12px] leading-snug text-[var(--color-text-muted)]">
                {it}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
