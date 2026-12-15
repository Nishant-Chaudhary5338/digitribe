import { HeroExit } from './hero-exit'
import { HeroFluid } from './hero-fluid'
import { HeroHeadline } from './hero-headline'
import { Button } from '@/components/site/button'
import { Container } from '@/components/site/section'
import type { DiveStage } from '@/lib/content/home'
import { AUDIT_HREF } from '@/lib/content/nav'

/** The surface of the Dive: liquid colour that raises figures when you click it, under the headline. */
export function DiveHero({ s }: { s: DiveStage }) {
  return (
    <section
      aria-label={s.label}
      className="hero-stage relative flex min-h-[100svh] items-end overflow-hidden pt-16 pb-[11vh] text-white lg:pt-[72px]"
    >
      <HeroExit />
      <div className="hero-dive absolute inset-0">
        <HeroFluid />
      </div>
      <Container className="hero-sink relative">
        <div className="max-w-[980px]">
          <p className="hero-rise mb-5 font-mono text-xs tracking-[0.06em] text-white uppercase">
            {s.label}
          </p>
          <HeroHeadline text={`${s.light} ${s.bold}`} />
          <p
            className="hero-rise mt-7 max-w-[46ch] text-lg font-medium text-white"
            style={{ animationDelay: '700ms' }}
          >
            {s.body}
          </p>
          <div
            className="hero-rise mt-8 flex flex-wrap items-center gap-6"
            style={{ animationDelay: '850ms' }}
          >
            <Button href={AUDIT_HREF} variant="light">
              Book a free audit
            </Button>
            <Button href="/work" variant="line" className="text-white">
              See our work
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
