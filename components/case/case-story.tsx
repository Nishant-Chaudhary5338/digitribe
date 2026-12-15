import Image from 'next/image'
import { Container, Headline, Label, Section } from '@/components/site/section'
import type { CaseStudy } from '@/lib/content/cases'

type Shot = CaseStudy['gallery'][number]

export function CaseChallenge({ c }: { c: CaseStudy }) {
  return (
    <Section depth={2} label="The challenge">
      <Container>
        <div data-reveal className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Label>The challenge</Label>
            <Headline light="Where we" bold="started." />
          </div>
          <div className="space-y-5 text-lg">
            {c.challenge.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}

function Figure({ shot }: { shot: Shot }) {
  return (
    <figure
      data-reveal
      className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-lg)] border border-white/20"
    >
      <Image
        src={shot.src}
        alt={shot.alt}
        fill
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="object-cover object-top"
      />
    </figure>
  )
}

/** Steps with a wide screenshot after every second step when images exist. */
export function CaseSteps({ c, inline }: { c: CaseStudy; inline: Shot[] }) {
  return (
    <Section depth={4} label="What we did">
      <Container>
        <div data-reveal>
          <Label>What we did</Label>
          <Headline light="How we" bold="built it." />
        </div>
        <ol className="mt-12 max-w-[820px] space-y-8">
          {c.steps.map((step, i) => {
            const shot = i % 2 === 1 ? inline[(i - 1) / 2] : undefined
            return (
              <li key={step} className="space-y-6">
                <div data-reveal className="flex gap-5">
                  <span className="pt-1.5 font-mono text-sm" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="text-lg">{step}</p>
                </div>
                {shot ? <Figure shot={shot} /> : null}
              </li>
            )
          })}
        </ol>
      </Container>
    </Section>
  )
}
