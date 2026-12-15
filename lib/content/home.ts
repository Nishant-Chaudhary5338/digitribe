import { services } from '@/lib/data/services'
import { priceText } from '@/components/services/format'

export type DiveStage = {
  key: string
  label: string
  light: string
  bold: string
  body: string
  link?: { label: string; href: string }
  /** deep stages sit on teal and deep water, so their text is white */
  deep: boolean
}

export const DIVE_STAGES: DiveStage[] = [
  {
    key: 'hero',
    label: 'Design, build and growth studio',
    light: 'Code, content,',
    bold: 'conversions.',
    body: 'Under one roof: we design and build websites and online stores, then run the ads, search and AI that bring the buyers.',
    deep: false,
  },
  {
    key: 'build',
    label: 'Build',
    light: 'Websites and stores',
    bold: 'that sell.',
    body: 'Shopify stores, marketing sites and custom web apps, fast to load and made to convert.',
    link: { label: 'Build services', href: '/services' },
    deep: false,
  },
  {
    key: 'grow',
    label: 'Grow',
    light: 'Traffic that',
    bold: 'pays back.',
    body: 'Meta and Google ads, SEO and content, run by the people who built your pages.',
    link: { label: 'Growth services', href: '/services' },
    deep: true,
  },
  {
    key: 'ai',
    label: 'AI and automation',
    light: 'AI, where it',
    bold: 'actually helps.',
    body: 'Agents for support, reporting and ad testing, and search work so AI assistants can find you.',
    link: { label: 'AI services', href: '/services#ai' },
    deep: true,
  },
]

const REEL_SERVICES: [string, string][] = [
  ['custom-web-app', 'Custom Web App'],
  ['shopify-build', 'Shopify Store'],
  ['marketing-site', 'Marketing Site'],
  ['landing-page-sprint', 'Landing Pages'],
  ['meta-ads', 'Meta Ads'],
  ['google-ads', 'Google Ads'],
  ['content-calendar', 'Social Media and Content'],
  ['seo-audit', 'SEO'],
  ['ai-agent-build', 'AI Agents'],
  ['automation-workflow', 'Automation'],
  ['mcp-server-build', 'MCP Servers'],
  ['design-sprint', 'Design Sprint'],
]

export type ServiceCard = { label: string; href: string; line: string; meta: string }

export const SERVICE_CARDS: ServiceCard[] = REEL_SERVICES.flatMap(([slug, label]) => {
  const s = services.find((x) => x.slug === slug)
  return s ? [{ label, href: `/services/${slug}`, line: s.oneLiner, meta: priceText(s) }] : []
})
