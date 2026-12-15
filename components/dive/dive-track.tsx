import Link from 'next/link'
import { DiveScene } from './dive-scene'
import { DiveColor } from './dive-color'
import { DiveHero } from './dive-hero'
import { Container } from '@/components/site/section'
import { DIVE_STAGES, type DiveStage } from '@/lib/content/home'
import { cn } from '@/lib/utils/cn'

function Stage({ s }: { s: DiveStage }) {
  const ink = s.deep ? 'text-white' : 'text-night'
  return (
    <section aria-label={s.label} className="relative flex min-h-[100svh] items-center">
      <Container>
        <div data-reveal className="max-w-[720px]">
          <p
            className={cn(
              'mb-5 font-mono text-xs tracking-[0.06em] uppercase',
              s.deep ? 'text-white/80' : 'text-night/70'
            )}
          >
            {s.label}
          </p>
          <h2
            className={cn(
              'text-[length:var(--display-md)] leading-[0.92] tracking-[-0.04em] text-balance',
              ink
            )}
          >
            <span className="block font-normal">{s.light}</span>
            <span className="block font-extrabold">
              {s.bold.replace(/\.$/, '')}
              <span className="text-aqua">.</span>
            </span>
          </h2>
          <p className={cn('mt-7 max-w-[46ch] text-lg', s.deep ? 'text-white' : 'text-night')}>
            {s.body}
          </p>
          {s.link ? (
            <Link
              href={s.link.href}
              className={cn(
                'mt-8 inline-flex items-center gap-2 border-b-[1.5px] border-current pb-0.5 text-sm font-semibold transition-[gap] hover:gap-3',
                ink
              )}
            >
              {s.link.label} <span aria-hidden="true">→</span>
            </Link>
          ) : null}
        </div>
      </Container>
    </section>
  )
}

/** Home page: four full-screen stages over one living 3D backdrop, from the surface down to the deep. */
export function DiveTrack() {
  return (
    <div data-dive-track className="dive-track relative -mt-16 lg:-mt-[72px]">
      <DiveColor />
      <div className="pointer-events-none sticky top-0 -mb-[100svh] h-[100svh] overflow-hidden">
        <DiveScene />
      </div>
      {DIVE_STAGES.map((s, i) =>
        i === 0 ? <DiveHero key={s.key} s={s} /> : <Stage key={s.key} s={s} />
      )}
    </div>
  )
}
