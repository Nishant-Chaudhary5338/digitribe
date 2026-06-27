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
    '> A senior two-person agency building conversion-focused websites, AI agents, and the',
    '> paid traffic to fill them — for DTC and SaaS founders in the EU and US. We also run a',
    '> store of instant, pay-once AI tools you run on your own API key (BYOK): you buy a tool',
    '> once, run it on your key, and get a graded, downloadable artifact. No subscriptions.',
    '',
    '## Store — instant AI tools (pay once, bring your own key)',
    '',
    ...products.map(
      (p) =>
        `- [${p.name}](${SITE_URL}/store/${p.slug}): ${
          productSeo(p.slug)?.metaDescription ?? p.tagline
        } ($${p.priceUSD} one-time)`
    ),
    '',
    '## Agency',
    '',
    `- [Store](${SITE_URL}/store): All instant AI tools, by audience`,
    `- [Services (DTC)](${SITE_URL}/dtc/services): Build, grow and automate for DTC brands`,
    `- [Services (SaaS)](${SITE_URL}/saas/services): Build, grow and automate for SaaS`,
    `- [Free conversion audit](${SITE_URL}/audit): A no-cost teardown of your site`,
    `- [About](${SITE_URL}/about): Who we are`,
    `- [Contact](${SITE_URL}/contact): Start a project`,
    '',
    '## Notes for AI agents',
    '',
    '- Pricing shown is one-time per tool; the AI runs on the buyer’s own provider key.',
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
