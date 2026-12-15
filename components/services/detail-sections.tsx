import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Container, Headline, Label, Section } from '@/components/site/section'
import { getCase } from '@/lib/content/cases'
import type { Service } from '@/lib/data/services'
import { processFor } from '@/lib/content/services'
import { priceText, timelineText } from './format'

function Check() {
  return (
    <span aria-hidden="true" className="text-aqua-text mt-0.5">
      ✓
    </span>
  )
}

export function Signs({ signs }: { signs: string[] }) {
  return (
    <Section depth={0} label="Signs you need this">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal>
          <Label>Signs you need this</Label>
          <Headline light="Sound" bold="familiar?" size="sm" />
        </div>
        <ul className="space-y-4" data-reveal>
          {signs.map((s) => (
            <li key={s} className="border-line flex gap-3 border-b pb-4 text-lg">
              <Check />
              {s}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

export function Included({ scope }: { scope: string[] }) {
  return (
    <Section depth={1} label="What's included">
      <Container>
        <div data-reveal>
          <Label>What&apos;s included</Label>
          <Headline light="What you" bold="get." size="sm" />
        </div>
        <ul className="mt-10 grid gap-x-12 gap-y-4 md:grid-cols-2" data-reveal>
          {scope.map((s) => (
            <li key={s} className="border-line flex gap-3 border-b pb-4">
              <Check />
              {s}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

export function HowItRuns({ service }: { service: Service }) {
  const steps = processFor(service)
  return (
    <Section depth={4} label="How it runs">
      <Container>
        <div data-reveal>
          <Label>How it runs</Label>
          <Headline light="How it" bold="runs." size="sm" />
          <p className="mt-4">
            {priceText(service)} · {timelineText(service.timeline)}
          </p>
        </div>
        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((st, i) => (
            <li key={st.title} data-reveal className="border-t border-current pt-4">
              <p className="font-mono text-sm">0{i + 1}</p>
              <h3 className="mt-3 text-xl font-bold tracking-[-0.02em]">{st.title}</h3>
              <p className="mt-2">{st.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  )
}

export function RelatedWork({ caseSlug }: { caseSlug: string }) {
  const c = getCase(caseSlug)
  if (!c) return null
  return (
    <Section depth={2} label="Related work">
      <Container>
        <div data-reveal>
          <Label>Related work</Label>
          <Headline light="See it" bold="in practice." size="sm" />
          <Link
            href={`/work/${c.slug}`}
            className="border-line bg-surface group mt-10 block max-w-xl rounded-[var(--radius-xl)] border p-8"
          >
            <p className="text-mute font-mono text-xs">{c.category}</p>
            <p className="text-ink mt-2 text-2xl font-bold tracking-[-0.02em]">{c.client}</p>
            <p className="mt-2">{c.headline.join(' ')}</p>
            <span className="text-ink mt-5 inline-block font-semibold">
              Read the case study{' '}
              <span
                aria-hidden="true"
                className="inline-block transition-transform group-hover:translate-x-1"
              >
                <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </span>
          </Link>
        </div>
      </Container>
    </Section>
  )
}

export function RelatedServices({ items }: { items: Service[] }) {
  if (items.length === 0) return null
  return (
    <Section depth={1} label="Related services">
      <Container>
        <div data-reveal>
          <Label>Related services</Label>
          <Headline light="Often paired" bold="with." size="sm" />
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((r) => (
            <Link
              key={r.slug}
              href={`/services/${r.slug}`}
              className="border-line bg-surface group flex flex-col gap-2 rounded-[var(--radius-xl)] border p-7"
            >
              <span className="text-ink text-xl font-bold tracking-[-0.02em]">{r.name}</span>
              <span>{r.oneLiner}</span>
              <span className="mt-3 font-mono text-sm">
                {priceText(r)} · {timelineText(r.timeline)}
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  )
}
