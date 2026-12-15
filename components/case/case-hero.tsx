import Image from 'next/image'
import { Button } from '@/components/site/button'
import { Chip, Container, Headline, Label, Section } from '@/components/site/section'
import type { CaseStudy } from '@/lib/content/cases'

function BrandPanel({ c }: { c: CaseStudy }) {
  const initial = c.client.split(' ')[0] ?? c.client
  return (
    <div
      aria-hidden="true"
      className="relative grid min-h-[320px] place-items-center overflow-hidden rounded-[var(--radius-xl)] lg:min-h-[480px]"
      style={{ background: `linear-gradient(140deg, ${c.brand.from}, ${c.brand.to})` }}
    >
      <span
        className="px-6 text-center text-[clamp(4.5rem,13vw,10rem)] leading-none font-bold tracking-[-0.06em]"
        style={{ color: c.brand.ink, opacity: 0.16 }}
      >
        {initial}
      </span>
      <span
        className="absolute bottom-6 left-6 font-mono text-xs tracking-[0.06em] uppercase"
        style={{ color: c.brand.ink, opacity: 0.8 }}
      >
        {c.category}
      </span>
    </div>
  )
}

export function CaseHero({ c }: { c: CaseStudy }) {
  const meta = [c.category, c.year].filter(Boolean).join(' · ')
  return (
    <Section depth={0} label="Case study" className="pt-[calc(var(--space-section)/2)]">
      <Container>
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div data-reveal>
            <Label>Case study · {meta}</Label>
            <Headline as="h1" size="md" light={c.headline[0]} bold={c.headline[1]} />
            <p className="mt-6 max-w-[48ch] text-lg">
              {c.client}
              {c.place ? `, ${c.place}` : ''}. {c.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {c.services.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
            {c.liveUrl ? (
              <div className="mt-8">
                <Button href={c.liveUrl} external>
                  Visit the site
                </Button>
              </div>
            ) : null}
          </div>
          <div data-reveal>
            {c.cover ? (
              <div className="relative aspect-[16/11] overflow-hidden rounded-[var(--radius-xl)] shadow-[0_40px_80px_-40px_rgba(12,52,54,0.6)]">
                <Image
                  src={c.cover.src}
                  alt={c.cover.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <BrandPanel c={c} />
            )}
          </div>
        </div>
      </Container>
    </Section>
  )
}
