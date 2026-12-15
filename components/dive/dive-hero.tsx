import { HeroFluid } from './hero-fluid'
import { Button } from '@/components/site/button'
import { Container } from '@/components/site/section'
import type { DiveStage } from '@/lib/content/home'
import { AUDIT_HREF } from '@/lib/content/nav'

/** The surface of the Dive: liquid colour that raises figures when you click it, under the headline. */
export function DiveHero({ s }: { s: DiveStage }) {
  return (
    <section
      aria-label={s.label}
      className="relative flex min-h-[100svh] items-end overflow-hidden pt-16 pb-[11vh] text-white lg:pt-[72px]"
    >
      <HeroFluid />
      <Container className="relative">
        <div data-reveal className="max-w-[980px]">
          <p className="mb-5 font-mono text-xs tracking-[0.06em] text-white uppercase">
            {s.label}
          </p>
          <h1
            className="text-[clamp(3.25rem,10vw,10.5rem)] leading-[0.86] tracking-[-0.045em] text-white [text-shadow:0_2px_30px_rgba(255,255,255,0.18),0_1px_2px_rgba(0,0,0,0.25)]"
          >
            <span className="block font-normal">{s.light}</span>
            <span className="block font-extrabold">
              {s.bold.replace(/\.$/, '')}
              <span className="text-[#ff7a59]">.</span>
            </span>
          </h1>
          <p className="mt-7 max-w-[46ch] text-lg font-medium text-white">{s.body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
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
