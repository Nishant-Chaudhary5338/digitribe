import Link from 'next/link'
import { Container } from '@/components/site/section'
import type { DiveStage as StageData } from '@/lib/content/home'
import { cn } from '@/lib/utils/cn'
import { GRAIN } from './grain'
import { BuildShowcase } from './showcase/build-showcase'

/**
 * Water shades per stage. Two or more shades pin the stage: its text holds still while the water
 * steps through them (and the particles change current with each). One shade scrolls normally.
 */
const SHADES: Record<string, string[]> = {
  // all from Aqua Splash (#85ced1): the same hue, stepping deeper so white type stays readable
  build: ['#2f8f94', '#17585c'],
  grow: ['#145559'],
  ai: ['#0c3436'],
}

/** One full-screen stage of the Dive, set in the hero's type. */
export function DiveStage({ s }: { s: StageData }) {
  const shades = SHADES[s.key] ?? ['#145559']
  const pinned = shades.length > 1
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
          // depth: light from above, deeper water below, fine grain; all within the water's own shade
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(110%_70%_at_15%_0%,rgba(255,255,255,0.14),transparent_60%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(4,24,26,0.38))]" />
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
              <p className="mb-6 font-mono text-xs tracking-[0.06em] text-white/80 uppercase">
                {s.label}
              </p>
              <h2
                className={cn(
                  pinned ? 'text-[clamp(2.6rem,5vw,5.4rem)]' : 'text-[clamp(2.9rem,7.6vw,8rem)]',
                  'leading-[0.9] tracking-[-0.045em] text-balance text-white'
                )}
              >
                <span className="block font-normal">{s.light}</span>
                <span className="block font-extrabold">
                  {s.bold.replace(/\.$/, '')}
                  <span className="text-[#ff7a59]">.</span>
                </span>
              </h2>
              <p className="mt-7 max-w-[42ch] text-lg font-medium text-white">{s.body}</p>
              {s.link ? (
                <Link
                  href={s.link.href}
                  className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0c3436] shadow-[0_10px_30px_-10px_rgba(4,24,26,0.5)] transition-[gap,background-color] hover:gap-4 hover:bg-[#e8f7f7]"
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
