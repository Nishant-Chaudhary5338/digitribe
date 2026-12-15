import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { generatePageMetadata } from '@/lib/seo/metadata'
import { Faq, FinalCall } from '@/components/home/faq-and-cta'
import { DetailHero } from '@/components/services/detail-hero'
import {
  HowItRuns,
  Included,
  RelatedServices,
  RelatedWork,
  Signs,
} from '@/components/services/detail-sections'
import { priceText, timelineText } from '@/components/services/format'
import { SERVICE_EXTRAS, laneOf, relatedServices } from '@/lib/content/services'
import { services, getServiceBySlug } from '@/lib/data/services'
import { serviceSchema } from '@/lib/schema/service'
import { breadcrumbSchema } from '@/lib/schema/breadcrumb'
import { faqPageSchema } from '@/lib/schema/faq-page'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  const extras = SERVICE_EXTRAS[slug]
  if (!service || !extras) return { title: 'Service not found' }
  return generatePageMetadata({
    title: extras.seoTitle,
    description: `${extras.seoLine} ${priceText(service)}, ${timelineText(service.timeline)}.`,
    path: `/services/${slug}`,
  })
}

const HERO_DEPTH = { build: 1, grow: 2, ai: 2 } as const

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  const extras = SERVICE_EXTRAS[slug]
  if (!service || !extras) notFound()

  const crumbs = [
    { label: 'Services', href: '/services' },
    { label: service.name, href: `/services/${service.slug}` },
  ]
  const base = serviceSchema(service)
  const schema = [
    {
      ...base,
      offers: {
        '@type': 'Offer',
        price: String(service.startingPriceUsd),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
    },
    breadcrumbSchema(crumbs),
    faqPageSchema(extras.faqs),
  ]

  return (
    <>
      <DetailHero service={service} extras={extras} depth={HERO_DEPTH[laneOf(service)]} />
      <Signs signs={extras.signs} />
      <Included scope={service.scope} />
      <HowItRuns service={service} />
      {extras.relatedCase ? <RelatedWork caseSlug={extras.relatedCase} /> : null}
      <Faq items={extras.faqs} depth={0} />
      <RelatedServices items={relatedServices(service)} />
      <FinalCall />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  )
}
