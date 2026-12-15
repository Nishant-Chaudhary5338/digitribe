import { Container, Headline, Label, Section } from '@/components/site/section'
import { AuditCalEmbed } from '@/components/sections/audit-cal-embed'

export function AuditHero() {
  return (
    <Section depth={0} id="book" label="Book your audit" className="pt-8 pb-16 lg:pt-12 lg:pb-20">
      <Container className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className="lg:pt-6">
          <Label>Free audit</Label>
          <Headline as="h1" size="md" light="A clear list of fixes," bold="free." />
          <p className="mt-6 max-w-[46ch] text-lg">
            Fifteen minutes on your site, ads and search. Within 24 hours you get a short,
            prioritised list of what to fix and why, whether you hire us or not.
          </p>
        </div>
        <AuditCalEmbed />
      </Container>
    </Section>
  )
}
