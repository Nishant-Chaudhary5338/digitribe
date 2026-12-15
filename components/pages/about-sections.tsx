import { Button } from '@/components/site/button'
import { Container, Headline, Label, Section } from '@/components/site/section'
import { founders } from '@/lib/data/founders'

const PRINCIPLES = [
  ['We do the work ourselves', 'You talk to the people designing, building and running your project.'],
  ['We price honestly', 'Fixed scope, fixed price, two milestones. No hourly billing, no retainer traps.'],
  ['We stay small on purpose', 'Deep skills in fewer areas beat a long list of services nobody owns.'],
] as const

const NOT_FOR = [
  "We don't take projects without a clear scope.",
  "We don't white-label for other agencies.",
  "We don't bill by the hour.",
  "We don't disappear after launch.",
]

export function AboutStory() {
  return (
    <Section depth={1} label="Story">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal>
          <Label>Why we started</Label>
          <Headline light="The studio we" bold="wanted to hire." size="sm" />
        </div>
        <div data-reveal className="max-w-[60ch] space-y-5 text-lg">
          <p>
            We started Digitribe after watching the same thing happen again and again: one agency
            built the website, another ran the ads, and neither talked to the other. Ads sent
            people to pages that didn&apos;t convert, and the brand paid for both.
          </p>
          <p>
            So we built the studio we wanted to hire. Senior people who design, build and grow,
            working as one team, with a fixed price and no handoffs.
          </p>
        </div>
      </Container>
    </Section>
  )
}

export function AboutPrinciples() {
  return (
    <Section depth={2} label="Principles">
      <Container>
        <div data-reveal>
          <Label>How we behave</Label>
          <Headline light="Three things" bold="we hold to." size="sm" />
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {PRINCIPLES.map(([title, body], i) => (
            <li
              key={title}
              data-reveal
              className="bg-surface border-line rounded-[var(--radius-xl)] border p-7"
            >
              <p className="text-mute font-mono text-xs">0{i + 1}</p>
              <h3 className="text-ink mt-6 text-xl font-semibold">{title}</h3>
              <p className="text-body mt-3">{body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

export function AboutPeople() {
  const nishant = founders.find((f) => f.slug === 'nishant')
  if (!nishant) return null
  return (
    <Section depth={1} label="People">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal>
          <Label>People</Label>
          <Headline light="Who you" bold="will talk to." size="sm" />
        </div>
        <article
          data-reveal
          className="bg-surface border-line rounded-[var(--radius-xl)] border p-8 lg:p-10"
        >
          <p className="text-aqua-text font-mono text-xs tracking-[0.06em] uppercase">
            Founder, build and AI
          </p>
          <h3 className="text-ink mt-3 text-3xl font-bold tracking-[-0.03em]">{nishant.name}</h3>
          <p className="text-body mt-4 max-w-[52ch] text-lg">
            Senior frontend engineer who builds sites, apps and AI tools that load fast and
            don&apos;t break.
          </p>
        </article>
      </Container>
    </Section>
  )
}

export function AboutNotFor() {
  return (
    <Section depth={5} label="Not for everyone">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal>
          <Label>Not for everyone</Label>
          <Headline light="What we" bold="won't do." size="sm" />
        </div>
        <ul data-reveal className="divide-y divide-white/15 border-y border-white/15 text-xl">
          {NOT_FOR.map((item) => (
            <li key={item} className="py-5">
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

export function AboutCall() {
  return (
    <Section depth={3} label="Next step">
      <Container>
        <div data-reveal>
          <Headline light="Let's see if we're a" bold="good fit." size="md" />
          <div className="mt-9">
            <Button href="/audit" variant="ink">
              Book a free audit
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  )
}
