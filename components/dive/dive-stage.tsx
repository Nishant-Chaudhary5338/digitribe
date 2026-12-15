import Link from 'next/link'
import { Container } from '@/components/site/section'
import type { DiveStage as StageData } from '@/lib/content/home'
import { cn } from '@/lib/utils/cn'

/**
 * Water shades per stage. Three shades pin the stage: its text holds still while the water
 * steps through them (and the particles change current with each). One shade scrolls normally.
 */
const SHADES: Record<string, string[]> = {
  // all from Aqua Splash (#85ced1): the same hue, stepping deeper so white type stays readable
  build: ['#3a9ea3', '#2a8287', '#1b676b'],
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
      className={cn('relative', pinned && 'h-[300svh]')}
    >
      <div
        className={cn(
          'flex items-center',
          pinned ? 'sticky top-0 h-[100svh]' : 'min-h-[100svh]'
        )}
      >
        <Container>
          <div data-reveal className="max-w-[1000px]">
            <p className="mb-6 font-mono text-xs tracking-[0.06em] text-white/80 uppercase">
              {s.label}
            </p>
            <h2 className="text-[clamp(2.9rem,7.6vw,8rem)] leading-[0.88] tracking-[-0.045em] text-balance text-white">
              <span className="block font-normal">{s.light}</span>
              <span className="block font-extrabold">
                {s.bold.replace(/\.$/, '')}
                <span className="text-[#ff7a59]">.</span>
              </span>
            </h2>
            <p className="mt-8 max-w-[46ch] text-lg font-medium text-white">{s.body}</p>
            {s.link ? (
              <Link
                href={s.link.href}
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur-sm transition-[gap,background-color] hover:gap-4 hover:bg-white/20"
              >
                {s.link.label} <span aria-hidden="true">→</span>
              </Link>
            ) : null}
          </div>
        </Container>
      </div>
    </section>
  )
}
