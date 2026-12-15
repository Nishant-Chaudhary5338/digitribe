import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo/metadata'
import { Faq, FinalCall } from '@/components/home/faq-and-cta'
import { OverviewHero } from '@/components/services/overview-hero'
import { LaneSection, toRow, type LaneRow } from '@/components/services/lane-rows'
import { PackagesSection } from '@/components/services/packages-section'
import { PricingSection } from '@/components/services/pricing-section'
import { AI_ONLY_SERVICES, SERVICES_FAQS, laneOf, type Lane } from '@/lib/content/services'
import { services } from '@/lib/data/services'
import { faqPageSchema } from '@/lib/schema/faq-page'
import { breadcrumbSchema } from '@/lib/schema/breadcrumb'

export const metadata: Metadata = generatePageMetadata({
  title: 'Services: build, grow and AI',
  description:
    'Websites, Shopify stores, ads, SEO and AI agents for brands that sell online. Fixed scope, fixed price, two milestones. From $1,700.',
  path: '/services',
})

function rowsFor(lane: Lane): LaneRow[] {
  const rows = services.filter((s) => laneOf(s) === lane).map(toRow)
  if (lane !== 'ai') return rows
  return [
    ...rows,
    ...AI_ONLY_SERVICES.map((a) => ({
      name: a.name,
      oneLiner: a.oneLiner,
      price: 'Price on request',
    })),
  ]
}

export default function ServicesPage() {
  const schema = [
    faqPageSchema(SERVICES_FAQS),
    breadcrumbSchema([{ label: 'Services', href: '/services' }]),
  ]
  return (
    <>
      <OverviewHero />
      <LaneSection lane="build" rows={rowsFor('build')} depth={0} />
      <LaneSection lane="grow" rows={rowsFor('grow')} depth={2} />
      <LaneSection lane="ai" rows={rowsFor('ai')} depth={4} />
      <PackagesSection />
      <PricingSection />
      <Faq items={SERVICES_FAQS} depth={0} />
      <FinalCall />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  )
}
