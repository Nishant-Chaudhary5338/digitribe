import Link from 'next/link'
import { DiveScene } from './dive-scene'
import { Button } from '@/components/site/button'
import { Container } from '@/components/site/section'
import { DIVE_STAGES, type DiveStage } from '@/lib/content/home'
import { AUDIT_HREF } from '@/lib/content/nav'
import { cn } from '@/lib/utils/cn'

function Stage({ s, first }: { s: DiveStage; first: boolean }) {
  const Heading = first ? 'h1' : 'h2'
  const ink = s.deep ? 'text-white' : 'text-ink'
  return (
    <section
      aria-label={s.label}
      className={cn(
        'relative flex min-h-[100svh] items-center',
        first && '-mt-16 pt-16 lg:-mt-[72px] lg:pt-[72px]'
      )}
    >
      <Container>
        <div data-reveal className="max-w-[720px]">
          <p
            className={cn(
              'mb-5 font-mono text-xs tracking-[0.06em] uppercase',
              s.deep ? 'text-white/80' : 'text-mute'
            )}
          >
            {s.label}
          </p>
          <Heading
            className={cn(
              first ? 'text-[length:var(--display-lg)]' : 'text-[length:var(--display-md)]',
              'leading-[0.92] tracking-[-0.055em] text-balance',
              ink
            )}
          >
            <span className="block font-normal">{s.light}</span>
            <span className="block font-bold">
              {s.bold.replace(/\.$/, '')}
              <span className={s.deep ? 'text-aqua' : 'text-[var(--aqua-text)]'}>.</span>
            </span>
          </Heading>
          <p className={cn('mt-7 max-w-[46ch] text-lg', s.deep ? 'text-white' : 'text-body')}>
            {s.body}
          </p>
          {first ? (
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Button href={AUDIT_HREF}>Book a free audit</Button>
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
    <div data-dive-track className="dive-track relative">
      <div className="pointer-events-none sticky top-0 -mb-[100svh] h-[100svh] overflow-hidden">
        <DiveScene />
      </div>
      {DIVE_STAGES.map((s, i) => (
        <Stage key={s.key} s={s} first={i === 0} />
      ))}
    </div>
  )
}
