import { Container, Headline, Label, Section } from '@/components/site/section'
import { PRICING_NOTES } from '@/lib/content/services'

export function PricingSection() {
  return (
    <Section depth={1} id="pricing" label="How pricing works">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal>
          <Label>How pricing works</Label>
          <Headline light="No hourly billing." bold="No surprises." size="sm" />
        </div>
        <div data-reveal>
          <p className="max-w-[56ch] text-lg">
            Every project has a fixed scope and price, paid in two milestones: half to start, half
            at launch. Monthly services have a three-month minimum, then run month to month. No
            hourly billing.
          </p>
          <dl className="mt-8 grid gap-6 sm:grid-cols-3">
            {PRICING_NOTES.map((n) => (
              <div key={n.title} className="border-line border-t pt-4">
                <dt className="text-ink font-bold">{n.title}</dt>
                <dd className="mt-1 text-sm">{n.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  )
}
