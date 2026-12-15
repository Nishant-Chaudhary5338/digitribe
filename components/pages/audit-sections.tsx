import { Container, Headline, Label, Section } from '@/components/site/section'

const CHECKS = [
  ['Your site', 'Clarity, trust and the path to buy.'],
  ['Speed', 'How fast pages load on a real phone.'],
  ['Ads', 'Where spend leaks and what to test next.'],
  ['Search and AI answers', 'How easily Google and AI assistants find you.'],
] as const

const NOT_FOR = [
  "Businesses that don't sell online yet",
  'Anyone looking for the cheapest quote',
  'Projects with no budget or timeline in sight',
]

const STEPS = [
  'You get a calendar invite and a short form.',
  'We talk for fifteen minutes and look at your site together.',
  'Your list of fixes arrives within 24 hours.',
]

export function AuditChecks() {
  return (
    <Section depth={1} id="what-we-check" label="What we check">
      <Container>
        <div data-reveal>
          <Label>What we check</Label>
          <Headline light="Four things," bold="looked at properly." size="sm" />
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CHECKS.map(([title, body]) => (
            <li
              key={title}
              data-reveal
              className="bg-surface border-line rounded-[var(--radius-xl)] border p-7"
            >
              <h3 className="text-ink text-xl font-semibold">{title}</h3>
              <p className="text-body mt-3">{body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

export function AuditWhyFree() {
  return (
    <Section depth={2} id="why-free" label="Why it's free">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal>
          <Label>Why it&apos;s free</Label>
          <Headline light="No catch," bold="here is why." size="sm" />
        </div>
        <p data-reveal className="max-w-[56ch] text-lg">
          Because the best way to show how we work is to do some of it. Most people who book fix a
          few things themselves. Some ask us to help. Both are fine.
        </p>
      </Container>
    </Section>
  )
}

export function AuditNotFor() {
  return (
    <Section depth={1} id="not-for" label="Who it's not for">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal>
          <Label>Who it&apos;s not for</Label>
          <Headline light="Probably not" bold="a fit if you are" size="sm" />
        </div>
        <ul data-reveal className="divide-line border-line divide-y border-y text-lg">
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

export function AuditSteps() {
  return (
    <Section depth={4} id="after-you-book" label="After you book">
      <Container>
        <div data-reveal>
          <Label>After you book</Label>
          <Headline light="Three steps," bold="nothing more." size="sm" />
        </div>
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li
              key={step}
              data-reveal
              className="rounded-[var(--radius-xl)] border border-white/25 p-7"
            >
              <span className="font-mono text-sm">0{i + 1}</span>
              <p className="mt-6 text-lg">{step}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  )
}
