import { HeroSplash } from '@/components/scene/hero-splash'
import { Button } from '@/components/site/button'
import { Container } from '@/components/site/section'
import { HERO } from '@/lib/content/home'
import { AUDIT_HREF } from '@/lib/content/nav'

export function HomeHero() {
  return (
    <section
      data-depth="0"
      aria-label="Introduction"
      className="relative -mt-16 flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 lg:-mt-[72px]"
    >
      <HeroSplash />
      <Container className="relative">
        <p className="text-mute mb-6 font-mono text-xs tracking-[0.06em] uppercase">{HERO.label}</p>
        <h1 className="text-ink max-w-[11ch] text-[length:var(--display-lg)] leading-[0.92] tracking-[-0.055em]">
          <span className="block font-normal">{HERO.light}</span>
          <span className="block font-bold">
            {HERO.bold.replace(/\.$/, '')}
            <span className="text-aqua">.</span>
          </span>
        </h1>
        <p className="text-body mt-8 max-w-[46ch] text-lg">{HERO.body}</p>
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <Button href={AUDIT_HREF}>Book a free audit</Button>
          <Button href="#work" variant="line">
            See our work
          </Button>
        </div>
        <p className="text-mute mt-10 text-sm">{HERO.platforms}</p>
      </Container>
    </section>
  )
}
