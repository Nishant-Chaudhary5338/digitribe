import { cn } from '@/lib/utils/cn'
import { Button } from '@/components/site/button'
import { Chip, Container, Headline, Label, Section } from '@/components/site/section'
import { AUDIT_HREF } from '@/lib/content/nav'
import { packages } from '@/lib/data/packages'
import { packagePrice } from './format'

export function PackagesSection() {
  return (
    <Section depth={2} id="packages" label="Packages">
      <Container>
        <div data-reveal>
          <Label>Packages</Label>
          <Headline light="Or take the" bold="whole stack." />
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {packages.map((p) => (
            <div
              key={p.slug}
              data-reveal
              className={cn(
                'bg-surface flex flex-col gap-5 rounded-[var(--radius-xl)] border p-8',
                p.recommended ? 'border-aqua border-2' : 'border-line'
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-ink text-2xl font-bold tracking-[-0.03em]">{p.name}</h3>
                {p.recommended ? <Chip>Most popular</Chip> : null}
              </div>
              <p className="text-mute font-mono text-xs">{p.positioning}</p>
              <p>{p.oneLiner}</p>
              <p className="text-ink font-bold">
                <span className="text-3xl tracking-[-0.03em]">{packagePrice(p)}</span>
                <span className="text-mute block font-mono text-xs font-normal">{p.timeline}</span>
              </p>
              <ul className="border-line mt-auto space-y-2 border-t pt-5 text-sm">
                {p.inclusions.map((i) => (
                  <li key={i} className="flex gap-2">
                    <span aria-hidden="true" className="text-aqua-text">
                      ✓
                    </span>
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Button href={AUDIT_HREF} variant="line">
            Not sure which fits? Book a free audit
          </Button>
        </div>
      </Container>
    </Section>
  )
}
