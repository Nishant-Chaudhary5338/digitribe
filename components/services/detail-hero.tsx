import { Button } from '@/components/site/button'
import { Chip, Container, Headline, Label, Section, type Depth } from '@/components/site/section'
import { AUDIT_HREF } from '@/lib/content/nav'
import type { Service } from '@/lib/data/services'
import type { ServiceExtras } from '@/lib/content/services'
import { priceText, timelineText } from './format'

export function DetailHero({
  service,
  extras,
  depth,
}: {
  service: Service
  extras: ServiceExtras
  depth: Depth
}) {
  return (
    <Section depth={depth} label={service.name}>
      <Container className="pt-12">
        <div data-reveal>
          <Label>{service.name}</Label>
          <Headline as="h1" size="lg" light={extras.headline[0]} bold={extras.headline[1]} />
          <p className="mt-8 max-w-[56ch] text-lg">{service.description}</p>
          <p className="mt-4 max-w-[56ch]">{extras.audience}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Chip>{priceText(service)}</Chip>
            <Chip>{timelineText(service.timeline)}</Chip>
          </div>
          <div className="mt-9">
            <Button href={`${AUDIT_HREF}?service=${service.slug}`}>Book a free audit</Button>
          </div>
        </div>
      </Container>
    </Section>
  )
}
