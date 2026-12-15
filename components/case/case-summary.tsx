import { Container, Label, Section } from '@/components/site/section'
import type { CaseStudy } from '@/lib/content/cases'

export function CaseSummary({ c }: { c: CaseStudy }) {
  const items = [
    ['The problem', c.problem],
    ['What we did', c.did],
    ['The outcome', c.outcome],
  ] as const
  return (
    <Section depth={1} label="Summary" className="py-16">
      <Container>
        <dl className="border-line bg-line grid gap-px overflow-hidden rounded-[var(--radius-lg)] border md:grid-cols-3">
          {items.map(([term, text]) => (
            <div key={term} data-reveal className="bg-surface p-7">
              <dt>
                <Label className="mb-3">{term}</Label>
              </dt>
              <dd className="text-ink">{text}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  )
}
