import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo/metadata'
import { PageHero } from '@/components/pages/page-hero'
import { Reel } from '@/components/scene/reel'
import { CaseCard } from '@/components/work/case-card'
import { FinalCall } from '@/components/home/faq-and-cta'
import { Container, Section } from '@/components/site/section'
import { CASES, REEL_FRAMES } from '@/lib/content/cases'

export const metadata: Metadata = generatePageMetadata({
  title: 'Our work',
  description:
    'Websites, stores and apps we have designed, built and launched, from a resort website to a dealer ordering app.',
  path: '/work',
})

export default function WorkPage() {
  return (
    <>
      <PageHero
        label="Our work"
        light="Work we've"
        bold="shipped."
        body="Real screens from real projects. Drag the reel, or open a project for the full story."
      />
      <Section depth={1} label="Project screens" className="pt-0">
        <Container>
          <Reel frames={REEL_FRAMES} hint="Drag the reel, or click a screen" />
        </Container>
      </Section>
      <Section depth={1} label="Case studies" className="pt-0">
        <Container className="space-y-8">
          {CASES.map((c, i) => (
            <CaseCard key={c.slug} c={c} i={i} />
          ))}
        </Container>
      </Section>
      <FinalCall />
    </>
  )
}
