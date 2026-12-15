import Link from 'next/link'
import { Container } from '@/components/site/section'
import type { DiveStage as StageData } from '@/lib/content/home'
import { cn } from '@/lib/utils/cn'
import { GRAIN } from './grain'
import { BuildShowcase } from './showcase/build-showcase'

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
              pinned &&
                s.key === 'build' &&
                'grid items-center gap-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]'
            )}
          >
            <div data-reveal className="max-w-[1000px]">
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
                  pinned ? 'text-[clamp(2.6rem,5vw,5.4rem)]' : 'text-[clamp(2.9rem,7.6vw,8rem)]',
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
              <p className={cn('mt-7 max-w-[42ch] text-lg font-medium', text)}>{s.body}</p>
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
            {pinned && s.key === 'build' ? (
              <div className="hidden lg:block">
                <BuildShowcase />
              </div>
            ) : null}
          </div>
        </Container>
      </div>
    </section>
  )
}
