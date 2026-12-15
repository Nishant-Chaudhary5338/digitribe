import { CtaPanel } from '@/components/site/cta-panel'
import { Container, Headline, Label, Section } from '@/components/site/section'

export function Faq({
  items,
  depth = 1,
}: {
  items: { question: string; answer: string }[]
  depth?: 0 | 1 | 2
}) {
  return (
    <Section depth={depth} label="Questions">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal>
          <Label>Questions</Label>
          <Headline light="Questions people" bold="ask us." size="sm" />
        </div>
        <div className="space-y-3">
          {items.map((q) => (
            <details
              key={q.question}
              className="group border-line bg-surface open:bg-bg-2 rounded-[var(--radius-lg)] border"
            >
              <summary className="text-ink flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium [&::-webkit-details-marker]:hidden">
                {q.question}
                <span
                  aria-hidden="true"
                  className="text-xl leading-none transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="relative px-5 pb-5 pl-11 before:absolute before:left-5 before:content-['↳']">
                {q.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export function FinalCall() {
  return (
    <CtaPanel
      light="Start with a"
      bold="free audit."
      line="Fifteen minutes on your site, ads and search. A short list of fixes within 24 hours, whether you hire us or not."
      note="We reply within one business day. No spam, no sales sequence."
    />
  )
}
