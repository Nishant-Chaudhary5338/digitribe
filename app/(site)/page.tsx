import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo/metadata'
import { HeroHome } from '@/components/sections/hero-home'
import { TrustStrip } from '@/components/sections/trust-strip'
import { ProblemStatement } from '@/components/sections/problem-statement'
import { TwoAnchors } from '@/components/sections/two-anchors'
import { ProcessSteps } from '@/components/sections/process-steps'
import { FoundersGrid } from '@/components/sections/founders-grid'
import { AICallout } from '@/components/sections/ai-callout'
import { Seam } from '@/components/decor/seam'
import { FinalCTA } from '@/components/sections/final-cta'
import { organizationSchema } from '@/lib/schema/organization'
import { faqPageSchema } from '@/lib/schema/faq-page'
import { auditFaqs } from '@/lib/data/faqs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Build + grow agency for DTC founders',
  description:
    'A senior 2-person studio building conversion-focused websites and running the paid traffic to fill them. For DTC brands $5M–$20M ARR.',
  path: '',
})

export default function DTCHomePage() {
  const orgSchema = organizationSchema()
  const faqSchema = faqPageSchema(auditFaqs)

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Digitribe',
    url: 'https://digitribe.world',
  }

  return (
    <>
      <Seam />
      <HeroHome />
      <TrustStrip />
      <TwoAnchors />
      <ProblemStatement />
      <AICallout />
      <ProcessSteps />
      <FoundersGrid variant="compact" />
      <FinalCTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([orgSchema, faqSchema, websiteSchema]),
        }}
      />
    </>
  )
}
