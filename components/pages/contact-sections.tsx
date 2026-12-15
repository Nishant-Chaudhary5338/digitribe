import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Container, Headline, Label, Section } from '@/components/site/section'
import { ContactForm } from '@/components/forms/contact-form'
import { CONTACT_EMAIL } from '@/lib/utils/constants'

const CARD = 'group flex h-full flex-col rounded-[var(--radius-xl)] p-7 transition-colors'

export function ContactWays() {
  return (
    <Section depth={0} label="Three ways to start" className="pt-12 pb-16 lg:pt-20 lg:pb-24">
      <Container>
        <div data-reveal>
          <Label>Contact</Label>
          <Headline as="h1" size="md" light="How would you like" bold="to start?" />
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-[1.3fr_1fr_1fr]">
          <li data-reveal>
            <Link href="/audit" className={`${CARD} bg-aqua text-night hover:bg-[#a6dfe1]`}>
              <h2 className="text-night text-2xl font-bold tracking-[-0.03em]">
                Book a free audit
              </h2>
              <p className="mt-3 flex-1">The fastest way to see how we work.</p>
              <span className="mt-8 text-sm font-semibold">
                Pick a time <ArrowRight aria-hidden="true" className="inline size-[1em]" />
              </span>
            </Link>
          </li>
          <li data-reveal>
            <a
              href="#brief"
              className={`${CARD} bg-surface border-line hover:border-aqua-text border`}
            >
              <h2 className="text-ink text-xl font-semibold">Send a project brief</h2>
              <p className="text-body mt-3 flex-1">
                For a bigger project you already have in mind.
              </p>
              <span className="text-ink mt-8 text-sm font-semibold">Fill the brief ↓</span>
            </a>
          </li>
          <li data-reveal>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className={`${CARD} bg-surface border-line hover:border-aqua-text border`}
            >
              <h2 className="text-ink text-xl font-semibold">Email us</h2>
              <p className="text-body mt-3 flex-1 break-words">{CONTACT_EMAIL}</p>
              <span className="text-ink mt-8 text-sm font-semibold">
                Say hello <ArrowRight aria-hidden="true" className="inline size-[1em]" />
              </span>
            </a>
          </li>
        </ul>
      </Container>
    </Section>
  )
}

export function ContactBrief() {
  return (
    <Section depth={1} id="brief" label="Project brief">
      <Container className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <div data-reveal>
          <Label>Project brief</Label>
          <Headline light="Tell us about" bold="your project." size="sm" />
          <p className="mt-6 max-w-[40ch]">
            We read every submission and reply within one business day.
          </p>
        </div>
        <div
          data-reveal
          className="bg-surface border-line rounded-[var(--radius-xl)] border p-6 lg:p-10"
        >
          <ContactForm />
        </div>
      </Container>
    </Section>
  )
}

export function ContactWhere() {
  return (
    <Section depth={3} label="Where and when" className="py-16 lg:py-20">
      <Container>
        <div data-reveal>
          <Label>Where and when</Label>
          <p className="max-w-[48ch] text-2xl font-semibold tracking-[-0.02em]">
            Based in India, working European, UK and US hours. All calls in English.
          </p>
        </div>
      </Container>
    </Section>
  )
}
