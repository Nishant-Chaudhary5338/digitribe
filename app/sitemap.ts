import type { MetadataRoute } from 'next'
import { services } from '@/lib/data/services'
import { SITE_URL } from '@/lib/utils/constants'
import { PRODUCT_REGISTRY } from '@/lib/store/products'
import { CASES } from '@/lib/content/cases'

const BASE = SITE_URL
const now = new Date()

function entry(
  path: string,
  opts: { priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }
): MetadataRoute.Sitemap[number] {
  return { url: `${BASE}${path}`, lastModified: now, ...opts }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceRoutes = services.map((s) =>
    entry(`/services/${s.slug}`, { priority: 0.6, changeFrequency: 'monthly' })
  )

  const storeRoutes = PRODUCT_REGISTRY.filter(
    (p) => p.status !== 'draft' && p.slug !== 'hello-store'
  ).map((p) => entry(`/store/${p.slug}`, { priority: 0.5, changeFrequency: 'monthly' }))

  const caseRoutes = CASES.map((c) => entry(`/work/${c.slug}`, { priority: 0.8, changeFrequency: 'monthly' }))

  return [
    entry('/', { priority: 1, changeFrequency: 'weekly' }),
    entry('/audit', { priority: 0.95, changeFrequency: 'monthly' }),
    entry('/services', { priority: 0.85, changeFrequency: 'monthly' }),
    entry('/about', { priority: 0.7, changeFrequency: 'monthly' }),
    entry('/contact', { priority: 0.7, changeFrequency: 'monthly' }),
    entry('/workshop', { priority: 0.6, changeFrequency: 'weekly' }),
    entry('/privacy', { priority: 0.3, changeFrequency: 'yearly' }),
    entry('/terms', { priority: 0.3, changeFrequency: 'yearly' }),
    entry('/store', { priority: 0.6, changeFrequency: 'weekly' }),
    ...caseRoutes,
    ...serviceRoutes,
    ...storeRoutes,
  ]
}
