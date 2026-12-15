import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/utils/constants'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/store/use/', '/store/checkout/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
