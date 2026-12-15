import Link from 'next/link'
import { Button } from '@/components/site/button'
import { Container, Headline, Label, Section } from '@/components/site/section'
import { LANES, WHY } from '@/lib/content/home'

export function HomeServices() {
  return (
    <Section depth={2} label="What we do">
      <Container>
        <div data-reveal className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Label>What we do</Label>
            <Headline light="Everything you need to sell online." bold="One team." />
          </div>
          <Button href="/services" variant="line">
            See all services
          </Button>
        </div>
        <div className="bg-line mt-14 grid gap-px overflow-hidden rounded-[var(--radius-xl)] md:grid-cols-3">
          {LANES.map((lane) => (
            <div key={lane.key} data-reveal className="flex flex-col gap-5 bg-[var(--depth-2)] p-8">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-3xl font-bold tracking-[-0.03em]">{lane.title}</h3>
                <span className="text-aqua-text font-mono text-xs">{lane.from}</span>
              </div>
              <p>{lane.line}</p>
              <ul className="border-line mt-auto border-t">
                {lane.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="group border-line text-ink flex items-center justify-between border-b py-3 font-medium"
                    >
                      {l.label}
                      <span
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export function HomeWhy() {
  return (
    <Section depth={3} label="Why Digitribe">
      <Container>
        <div data-reveal>
          <Label>Why Digitribe</Label>
          <Headline light="Fewer handoffs." bold="Better results." />
        </div>
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => (
            <div key={w.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
              <p className="font-mono text-sm">0{i + 1}</p>
              <h3 className="mt-3 text-xl font-bold tracking-[-0.02em]">{w.title}</h3>
              <p className="mt-2">{w.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
