import { Button } from '@/components/site/button'
import { Container, Headline, Label, Section } from '@/components/site/section'

const JUMPS = [
  { label: 'Build', href: '#build' },
  { label: 'Grow', href: '#grow' },
  { label: 'AI', href: '#ai' },
]

export function OverviewHero() {
  return (
    <Section depth={1} label="Services">
      <Container className="pt-12">
        <div data-reveal>
          <Label>Services</Label>
          <Headline as="h1" size="lg" light="What we" bold="do." />
          <p className="mt-8 max-w-[52ch] text-lg">
            Pick one service or the whole stack. Every project has a fixed scope and a fixed price,
            agreed before we start.
          </p>
          <div className="mt-9 flex flex-wrap gap-6">
            {JUMPS.map((j) => (
              <Button key={j.href} href={j.href} variant="line">
                {j.label}
              </Button>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
