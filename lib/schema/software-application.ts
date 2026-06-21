import type { WithContext, SoftwareApplication } from 'schema-dts'
import { SITE_URL, SITE_NAME } from '@/lib/utils/constants'

interface SoftwareApplicationInput {
  name: string
  description: string
  slug: string
  priceUSD: number
  /** schema.org applicationCategory, e.g. 'SecurityApplication' | 'BusinessApplication'. */
  applicationCategory: string
}

/** Commercial schema for a store product — feeds rich results and AI grounding. */
export function softwareApplicationSchema({
  name,
  description,
  slug,
  priceUSD,
  applicationCategory,
}: SoftwareApplicationInput): WithContext<SoftwareApplication> {
  const url = `${SITE_URL}/store/${slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description,
    url,
    applicationCategory,
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: String(priceUSD),
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url,
    },
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
  }
}
