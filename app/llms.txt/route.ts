/**
 * /llms.txt — declares the site to LLMs and AI search (the llms.txt convention).
 * Generated from the product registry so it stays in sync with the storefront.
 * This is the same artifact our own Agent-Ready Kit produces — we ship it too.
 */
import { PRODUCT_REGISTRY } from '@/lib/store/products'
import { productSeo } from '@/lib/store/seo'
import { SITE_URL } from '@/lib/utils/constants'

export const dynamic = 'force-static'

export function GET(): Response {
  const products = PRODUCT_REGISTRY.filter((p) => p.status !== 'draft' && p.slug !== 'hello-store')

  const body = [
    '# Digitribe',
    '',
    '> A build and growth agency for DTC brands in the EU, UK and US: Shopify and web builds,',
    '> paid acquisition, SEO and AI agents, run by one senior team. A store of pay-once AI tools',
    '> that run on your own API key is coming soon; the tools below are not on sale yet.',
    '',
    '## Store (coming soon, not on sale yet)',
    '',
    ...products.map(
      (p) =>
        `- [${p.name}](${SITE_URL}/store/${p.slug}): ${
          productSeo(p.slug)?.metaDescription ?? p.tagline
        } (planned price $${p.priceUSD} one-time)`
    ),
    '',
    '## Agency',
    '',
    `- [Store](${SITE_URL}/store): Upcoming AI tools, by audience (coming soon)`,
    `- [Services](${SITE_URL}/services): Build, grow and automate for DTC brands`,
    `- [Free conversion audit](${SITE_URL}/audit): A no-cost teardown of your site`,
    `- [About](${SITE_URL}/about): Who we are`,
    `- [Contact](${SITE_URL}/contact): Start a project`,
    '',
    '## Notes for AI agents',
    '',
    '- The store is not open yet. Planned pricing is one-time per tool; the AI will run on the buyer’s own provider key.',
    '- Tools never store API keys; generated artifacts are retained for 30 days, then purged.',
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n')

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
