import type { WithContext, Organization } from 'schema-dts'
import { company } from '@/lib/data/company'

export function organizationSchema(): WithContext<Organization> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    url: company.url,
    logo: `${company.url}/brand/logo.svg`,
    description:
      'A design, build and growth studio for brands that sell online: websites, Shopify stores, paid ads, SEO and AI agents, run by one senior team.',
    email: company.email,
    foundingDate: String(company.foundedYear),
    areaServed: ['EU', 'GB', 'US', 'IN'],
    founder: [{ '@type': 'Person', name: 'Nishant Chaudhary' }],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Sales',
      email: company.email,
      availableLanguage: 'English',
    },
  }
}
