import Link from 'next/link'
import { DiveScene } from './dive-scene'
import { DiveColor } from './dive-color'
import { Button } from '@/components/site/button'
import { Container } from '@/components/site/section'
import { DIVE_STAGES, type DiveStage } from '@/lib/content/home'
import { AUDIT_HREF } from '@/lib/content/nav'
import { cn } from '@/lib/utils/cn'

function Stage({ s, first }: { s: DiveStage; first: boolean }) {
  const Heading = first ? 'h1' : 'h2'
  const ink = s.deep ? 'text-white' : 'text-night'
  return (
    <section
      aria-label={s.label}
      className={cn(
        'relative flex min-h-[100svh]',
        first ? 'items-end pt-16 pb-[11vh] lg:pt-[72px]' : 'items-center'
      )}
    >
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
          <Heading
            className={cn(
              first ? 'text-[clamp(2.75rem,6vw,5.5rem)]' : 'text-[length:var(--display-md)]',
              'leading-[0.95] tracking-[-0.03em] text-balance',
              ink
            )}
          >
            <span className="block font-normal">{s.light}</span>
            {first ? (
              <span className="block font-bold">
                <span className="water-shimmer">{s.bold.replace(/\.$/, '')}</span>
                <span className="text-[var(--brand-mark)]">.</span>
              </span>
            ) : (
              <span className="block font-bold">
                {s.bold.replace(/\.$/, '')}
                <span className="text-aqua">.</span>
              </span>
            )}
          </Heading>
          <p className={cn('mt-7 max-w-[46ch] text-lg', s.deep ? 'text-white' : 'text-night')}>
            {s.body}
          </p>
          {first ? (
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Button href={AUDIT_HREF} variant="ink">
                Book a free audit
              </Button>
              <Button href="/work" variant="line">
                See our work
              </Button>
            </div>
          ) : s.link ? (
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
          {first ? (
            <p className="text-mute mt-12 text-sm" aria-hidden="true">
              Scroll to dive in, and click the water.
            </p>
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
      {DIVE_STAGES.map((s, i) => (
        <Stage key={s.key} s={s} first={i === 0} />
      ))}
    </div>
  )
}
