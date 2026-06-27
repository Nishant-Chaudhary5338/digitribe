'use client'

import { Download, FileDown, Mail, RotateCcw } from 'lucide-react'
import { ScoreRing } from '../ui/score-ring'
import { SeverityChip } from '../ui/severity-chip'
import { FileViewer } from './file-viewer'
import { Button } from '../ui/button'
import { buttonVariants } from '../ui/button'
import { toViewModel, type VmDimension } from '../../../lib/store/artifact-view-model'
import { scoreGrade, toSeverity } from '../../../lib/store/severity'

/**
 * Generic artifact view (doc 06 §2/§6) — replaces the JSON dump. Answer-first:
 * verdict hero → prioritized fixes → every dimension → files. Works for every
 * product via toViewModel (scored / files / list shapes).
 */
const SEV_RANK = { fix: 0, partial: 1, good: 2 } as const

export function ArtifactView({
  artifact,
  productName,
  target,
  runId,
  token,
  runMeta,
  runsLeft,
  onRunAgain,
}: {
  artifact: Record<string, unknown>
  productName: string
  target?: string
  runId: string
  token: string
  runMeta?: string
  runsLeft?: number
  onRunAgain?: () => void
}) {
  const vm = toViewModel(artifact)
  const scored = vm.score !== undefined
  const grade = vm.grade ?? (scored ? scoreGrade(vm.score as number) : undefined)

  // Prioritized "fix these first": dimensions with findings, worst severity first.
  const ranked = [...vm.dimensions]
    .filter((d) => (d.findings?.length ?? 0) > 0)
    .sort((a, b) => SEV_RANK[toSeverity(a.status)] - SEV_RANK[toSeverity(b.status)])
    .slice(0, 3)

  const zipHref = `/api/store/artifact/${runId}?fmt=zip&token=${encodeURIComponent(token)}`

  return (
    <div>
      {/* header / shell */}
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-hairline)] pb-5">
        <div>
          <span className="font-mono text-[11px] tracking-[0.14em] text-[var(--color-accent-text)] uppercase">
            {productName}
          </span>
          <h1 className="mt-1.5 text-[clamp(1.4rem,3vw,1.6rem)] font-extrabold tracking-[-0.025em] text-[var(--color-text-primary)]">
            {target ?? 'Your result'}
          </h1>
          {runMeta && (
            <div className="mt-1.5 font-mono text-[11.5px] text-[var(--color-text-faint)]">
              {runMeta}
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="ghost" size="sm">
            <Mail className="size-3.5" aria-hidden /> Email me
          </Button>
          <a href={zipHref} className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
            <Download className="size-3.5" aria-hidden /> Download .zip
          </a>
          <a
            href={`${zipHref.replace('fmt=zip', 'fmt=pdf')}`}
            className={buttonVariants({ variant: 'primary', size: 'sm' })}
          >
            <FileDown className="size-3.5" aria-hidden /> Download PDF
          </a>
        </div>
      </header>

      {/* verdict hero */}
      {scored ? (
        <div className="grid grid-cols-1 items-center gap-8 border-b border-[var(--color-hairline)] py-8 sm:grid-cols-[auto_1fr]">
          <ScoreRing score={vm.score as number} grade={grade} size={132} layoutId="score-ring" />
          <div>
            <span className="font-mono text-[11px] tracking-[0.12em] text-[var(--color-text-muted)] uppercase">
              The verdict
            </span>
            {vm.headline && (
              <h2
                tabIndex={-1}
                className="mt-2.5 max-w-[34ch] text-[clamp(1.25rem,2.4vw,1.7rem)] leading-[1.2] font-bold tracking-[-0.025em] text-balance text-[var(--color-text-primary)]"
              >
                {vm.headline}
              </h2>
            )}
          </div>
        </div>
      ) : (
        vm.headline && (
          <div className="border-b border-[var(--color-hairline)] py-8">
            <span className="font-mono text-[11px] tracking-[0.12em] text-[var(--color-text-muted)] uppercase">
              Summary
            </span>
            <h2
              tabIndex={-1}
              className="mt-2.5 max-w-[60ch] text-[clamp(1.15rem,2.2vw,1.5rem)] leading-[1.25] font-bold tracking-[-0.02em] text-[var(--color-text-primary)]"
            >
              {vm.headline}
            </h2>
          </div>
        )
      )}

      {/* prioritized fixes */}
      {ranked.length > 0 && (
        <section className="py-8">
          <div className="mb-5 flex items-baseline gap-3">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)]">
              Fix these first
            </h2>
            <span className="font-mono text-[12px] text-[var(--color-text-faint)]">
              {ranked.length} of {vm.dimensions.length}, ranked by impact
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            {ranked.map((d, i) => (
              <FixRow key={d.key} rank={i + 1} dim={d} />
            ))}
          </div>
        </section>
      )}

      {/* every dimension */}
      {vm.dimensions.length > 0 && (
        <section className="pb-8">
          <h2 className="mb-5 text-xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)]">
            Every dimension, scored
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {vm.dimensions.map((d) => (
              <DimensionCard key={d.key} dim={d} />
            ))}
          </div>
        </section>
      )}

      {/* lists */}
      {vm.lists.map((list) => (
        <section key={list.title} className="pb-8">
          <h2 className="mb-4 text-xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)]">
            {list.title}
          </h2>
          <ol className="flex flex-col gap-2">
            {list.items.map((it, i) => (
              <li
                key={i}
                className="flex items-baseline gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-card)] px-4 py-3"
              >
                <span className="font-mono text-[12px] text-[var(--color-accent-text)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-[14px] text-[var(--color-text-body)]">{it}</span>
              </li>
            ))}
          </ol>
        </section>
      ))}

      {/* files */}
      {vm.files.length > 0 && (
        <section className="pb-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)]">
              Your files
            </h2>
            <a href={zipHref} className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
              <Download className="size-3.5" aria-hidden /> Download all
            </a>
          </div>
          <FileViewer files={vm.files} />
        </section>
      )}

      {/* forward footer */}
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-hairline)] pt-6">
        <p className="font-mono text-[11px] tracking-[0.08em] text-[var(--color-text-faint)]">
          Generated by Digitribe — digitribe.world/store · kept 30 days
        </p>
        {onRunAgain && (
          <Button variant="ghost" size="sm" onClick={onRunAgain}>
            <RotateCcw className="size-3.5" aria-hidden /> Run again
            {typeof runsLeft === 'number' ? ` · ${runsLeft} left` : ''}
          </Button>
        )}
      </footer>
    </div>
  )
}

function FixRow({ rank, dim }: { rank: number; dim: VmDimension }) {
  const sev = toSeverity(dim.status)
  const color =
    sev === 'fix'
      ? 'var(--color-error)'
      : sev === 'partial'
        ? 'var(--color-warning)'
        : 'var(--color-success)'
  return (
    <div
      className="grid grid-cols-[auto_1fr] items-start gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] py-4 pr-5 pl-4"
      style={{ borderLeft: `2px solid ${color}` }}
    >
      <span className="text-[22px] leading-none font-extrabold" style={{ color }}>
        {rank}
      </span>
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-[15px] font-semibold text-[var(--color-text-primary)]">
            {dim.label ?? dim.key}
          </span>
          <SeverityChip status={dim.status} />
        </div>
        {dim.findings?.[0] && (
          <p className="mt-1.5 max-w-[64ch] text-[13.5px] leading-relaxed text-[var(--color-text-muted)]">
            {dim.findings[0]}
          </p>
        )}
      </div>
    </div>
  )
}

function DimensionCard({ dim }: { dim: VmDimension }) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[14px] font-semibold text-[var(--color-text-primary)]">
          {dim.label ?? dim.key}
        </span>
        <SeverityChip status={dim.status} tinted />
      </div>
      {dim.score !== undefined && (
        <div className="text-[26px] leading-none font-extrabold tracking-[-0.02em] text-[var(--color-text-primary)]">
          {dim.score}
          <span className="text-[13px] font-medium text-[var(--color-text-faint)]">/100</span>
        </div>
      )}
      {dim.findings?.[0] && (
        <p className="mt-2.5 text-[12.5px] leading-relaxed text-[var(--color-text-muted)]">
          {dim.findings[0]}
        </p>
      )}
    </div>
  )
}
