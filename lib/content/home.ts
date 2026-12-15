import { services } from '@/lib/data/services'
import { priceText } from '@/components/services/format'
import { SERVICE_ICONS } from './service-icons'

export type DiveStage = {
  key: string
  label: string
  light: string
  bold: string
  body: string
  link?: { label: string; href: string }
  /** deep stages sit on teal and deep water, so their text is white */
  deep: boolean
  /** Labels for a pinned stage's phases, in order. */
  phases?: string[]
}

export const DIVE_STAGES: DiveStage[] = [
  {
    key: 'hero',
    label: 'Design, build and growth studio',
    light: 'Code, content,',
    bold: 'conversions.',
    body: 'Under one roof: we design and build websites and online stores, then run the ads, search and AI that bring the buyers.',
    deep: true,
  },
  {
    key: 'build',
    label: 'Build',
    light: 'Websites and stores',
    bold: 'that sell.',
    body: 'Shopify stores, marketing sites and custom web apps, fast to load and made to convert.',
    link: { label: 'Build services', href: '/services' },
    phases: ['Online stores', 'Websites'],
    deep: true,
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

type ReelKind = 'build' | 'grow' | 'ai'

const REEL_SERVICES: [string, string, ReelKind][] = [
  ['custom-web-app', 'Custom Web App', 'build'],
  ['shopify-build', 'Shopify Store', 'build'],
  ['meta-ads', 'Meta Ads', 'grow'],
  ['ai-agent-build', 'AI Agents', 'ai'],
  ['marketing-site', 'Marketing Site', 'build'],
  ['google-ads', 'Google Ads', 'grow'],
  ['automation-workflow', 'Automation', 'ai'],
  ['landing-page-sprint', 'Landing Pages', 'build'],
  ['content-calendar', 'Social Media and Content', 'grow'],
  ['mcp-server-build', 'MCP Servers', 'ai'],
  ['design-sprint', 'Design Sprint', 'build'],
  ['seo-audit', 'SEO', 'grow'],
]

/** One accent per kind of work, so the reel reads as three families at a glance. */
export const KIND = {
  build: { tag: 'Build', accent: '#85ced1' },
  grow: { tag: 'Grow', accent: '#ff8a6b' },
  ai: { tag: 'AI', accent: '#ffd36e' },
} as const

export type ServiceCard = {
  label: string
  href: string
  line: string
  meta: string
  tag: string
  accent: string
  icon: string
}

export const SERVICE_CARDS: ServiceCard[] = REEL_SERVICES.flatMap(([slug, label, kind]) => {
  const s = services.find((x) => x.slug === slug)
  return s
    ? [
        {
          label,
          href: `/services/${slug}`,
          line: s.oneLiner,
          meta: priceText(s),
          ...KIND[kind],
          icon: SERVICE_ICONS[slug] ?? '',
        },
      ]
    : []
})
