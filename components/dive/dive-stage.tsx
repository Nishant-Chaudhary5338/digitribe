import Link from 'next/link'
import { Container } from '@/components/site/section'
import type { DiveStage as StageData } from '@/lib/content/home'
import { cn } from '@/lib/utils/cn'
import { GRAIN } from './grain'

/**
 * Background per stage, one entry per phase. Two or more entries pin the stage: its text holds
 * still while the phases play (and the particles change current with each). 'bg' means the page
 * colour of the current mode (white or black); hex values are aqua water.
 */
const SHADES: Record<string, string[]> = {
  build: ['bg', 'bg'],
  grow: ['#145559'],
  ai: ['#0c3436'],
}

/** Thin progress lines, one per phase; each fills as its phase plays (--fN from DiveColor). */
function PhaseLines({ labels, className }: { labels: string[]; className: string }) {
  return (
    <ol className={cn('mt-10 grid max-w-[520px] grid-cols-2 gap-6', className)} aria-label="Phases">
      {labels.map((label, i) => (
        <li
          key={label}
          className="text-sm font-medium"
          style={{ opacity: `calc(0.45 + var(--p${i + 1}, ${i === 0 ? 1 : 0}) * 0.55)` }}
        >
          <span className="block h-px overflow-hidden bg-current/25">
            <span
              className="block h-full origin-left bg-current"
              style={{ transform: `scaleX(var(--f${i + 1}, 0))` }}
            />
          </span>
          <span className="mt-3 block">{label}</span>
        </li>
      ))}
    </ol>
  )
}

/** One full-screen stage of the Dive, set in the hero's type. */
export function DiveStage({ s }: { s: StageData }) {
  const shades = SHADES[s.key] ?? ['#145559']
  const pinned = shades.length > 1
  // on the page colour the type is aqua; on aqua water it is white
  const onPage = shades[0] === 'bg'
  const text = onPage ? 'text-[var(--aqua-text)]' : 'text-white'
  return (
    <section
      data-stage={s.key}
      data-shades={shades.join(',')}
      aria-label={s.label}
      className={cn('relative', pinned && 'h-[220svh]')}
    >
      <div
        className={cn(
          'relative flex items-center',
          pinned ? 'sticky top-0 h-[100svh] overflow-hidden' : 'min-h-[100svh]'
        )}
      >
        {pinned ? (
          // depth on the page colour: a faint aqua light from above and fine grain
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_85%_10%,rgba(133,206,209,0.16),transparent_65%)]" />
            <div
              className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
              style={{ backgroundImage: GRAIN }}
            />
          </div>
        ) : null}
        <Container className="relative">
          <div
            className={cn(
              // the right side stays open: that is where the particles form the stage's figures
              pinned && 'lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]'
            )}
          >
            <div
              data-reveal
              className={cn(pinned ? 'max-w-[760px] max-lg:pt-[26svh]' : 'max-w-[1000px]')}
            >
              <p
                className={cn(
                  'mb-6 font-mono text-xs tracking-[0.06em] uppercase opacity-80',
                  text
                )}
              >
                {s.label}
              </p>
              <h2
                className={cn(
                  'text-[clamp(3rem,7.4vw,8rem)]',
                  'leading-[0.9] tracking-[-0.045em] text-balance',
                  text
                )}
              >
                <span className="block font-normal">{s.light}</span>
                <span className="block font-extrabold">
                  {s.bold.replace(/\.$/, '')}
                  <span className="text-[#ff7a59]">.</span>
                </span>
              </h2>
              <p className={cn('mt-8 max-w-[40ch] text-xl font-medium lg:text-2xl', text)}>
                {s.body}
              </p>
              {pinned && s.phases ? <PhaseLines labels={s.phases} className={text} /> : null}
              {s.link ? (
                <Link
                  href={s.link.href}
                  className={cn(
                    'mt-9 inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-semibold shadow-[0_10px_30px_-10px_rgba(4,24,26,0.5)] transition-[gap,opacity] hover:gap-4 hover:opacity-90',
                    onPage ? 'bg-[var(--aqua-text)] text-[var(--bg)]' : 'bg-white text-[#0c3436]'
                  )}
                >
                  {s.link.label} <span aria-hidden="true">→</span>
                </Link>
              ) : null}
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}
