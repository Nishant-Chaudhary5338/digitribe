export const NAV = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Store', href: '/store' },
] as const

export const AUDIT_HREF = '/audit'

export const FOOTER_LINKS = {
  Studio: [
    { label: 'Work', href: '/#work' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  Services: [
    { label: 'Shopify Build', href: '/services/shopify-build' },
    { label: 'Marketing Site', href: '/services/marketing-site' },
    { label: 'Meta Ads', href: '/services/meta-ads' },
    { label: 'AI Agents', href: '/services/ai-agent-build' },
  ],
  More: [
    { label: 'Free audit', href: '/audit' },
    { label: 'Store (coming soon)', href: '/store' },
    { label: 'Workshop', href: '/workshop' },
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ],
} as const
