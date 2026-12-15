import { Container, Headline, Label, Section } from '@/components/site/section'
import WorkshopInterestForm from '@/components/forms/workshop-interest-form'

const TAKEAWAYS = [
  'A profitable campaign live in your ad account',
  'A creative testing framework',
  'A weekly optimisation rhythm that takes 30 minutes',
  "A clear answer on what's working and why",
  'Recordings of both days to keep',
]

export function WorkshopComingSoon() {
  return (
    <Section depth={0} className="pt-12 pb-20 lg:pt-20 lg:pb-28">
      <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div data-reveal>
          <Label>Coming soon</Label>
          <Headline
            as="h1"
            size="sm"
            light="From zero to profitable"
            bold="Meta ads in 48 hours."
          />
          <p className="mt-6 max-w-[52ch] text-lg">
            A two-day live online intensive for founders running their own paid acquisition.
            Quarterly cohorts, 20 seats at most. Hands-on: you leave with a profitable campaign
            running in your own ad account, not a slide deck.
          </p>
          <h2 className="text-ink mt-10 mb-4 text-base font-semibold">What you&apos;ll leave with</h2>
          <ul className="grid gap-3 text-body sm:grid-cols-2">
            {TAKEAWAYS.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span aria-hidden="true" className="text-aqua-text">
                  &#10003;
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div
          data-reveal
          className="bg-surface border-line self-start rounded-[var(--radius-xl)] border p-7 lg:p-9"
        >
          <h2 className="text-ink mb-5 text-xl font-semibold">Tell us when it opens</h2>
          <WorkshopInterestForm />
        </div>
      </Container>
    </Section>
  )
}
