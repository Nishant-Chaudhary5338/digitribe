import { cn } from '../../../lib/utils/cn'
import { severityStyle } from '../../../lib/store/severity'

/**
 * Severity as design: color + dot + WORD, never color alone (a11y, doc 06 §5).
 * `tinted` adds a soft background (used on dimension cards).
 */
export function SeverityChip({
  status,
  tinted = false,
  className,
}: {
  status?: string
  tinted?: boolean
  className?: string
}) {
  const s = severityStyle(status)
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-mono text-[10px] font-medium tracking-[0.06em] uppercase',
        tinted ? 'px-2.5 py-1' : 'px-0',
        className
      )}
      style={{
        color: s.color,
        ...(tinted ? { background: `color-mix(in srgb, ${s.color} 14%, transparent)` } : {}),
      }}
    >
      <span aria-hidden className="size-1.5 rounded-[2px]" style={{ background: s.color }} />
      {s.word}
    </span>
  )
}
