export const HERO = {
  label: 'Design, build and growth studio',
  light: 'Built to sell.',
  bold: 'Made to grow.',
  body: 'We design and build websites and online stores, then run the ads, search and AI that bring the buyers. One senior team, from first sketch to repeat order.',
  platforms: 'We build on Shopify, Next.js, Meta and Google.',
}

export const LANES = [
  {
    key: 'build',
    title: 'Build',
    line: 'Websites and stores that load fast and convert.',
    from: 'from $2,000',
    links: [
      { label: 'Landing Page Sprint', href: '/services/landing-page-sprint' },
      { label: 'Marketing Site', href: '/services/marketing-site' },
      { label: 'Shopify Build', href: '/services/shopify-build' },
      { label: 'Custom Web App', href: '/services/custom-web-app' },
    ],
  },
  {
    key: 'grow',
    title: 'Grow',
    line: 'Traffic that pays back, run by the people who built your pages.',
    from: 'from $2,000 a month',
    links: [
      { label: 'Meta Ads', href: '/services/meta-ads' },
      { label: 'Google Ads', href: '/services/google-ads' },
      { label: 'SEO Audit and fixes', href: '/services/seo-audit' },
      { label: 'Content and social', href: '/services/content-calendar' },
    ],
  },
  {
    key: 'ai',
    title: 'AI',
    line: 'AI that takes real work off your plate.',
    from: 'from $1,700',
    links: [
      { label: 'AI Readiness Sprint', href: '/services/ai-readiness-sprint' },
      { label: 'Automation', href: '/services/automation-workflow' },
      { label: 'AI Agents', href: '/services/ai-agent-build' },
      { label: 'Custom MCP Server', href: '/services/mcp-server-build' },
    ],
  },
] as const

export const WHY = [
  {
    title: 'One team, start to finish',
    body: 'The people who design your site also build it and run your ads, so changes ship in days, not weeks.',
  },
  {
    title: 'Senior people on your project',
    body: 'You talk to the people doing the work, not a relay of account managers.',
  },
  {
    title: 'Fixed price, agreed upfront',
    body: 'One scope, one price, two milestones. No hourly billing, no surprise invoices.',
  },
  {
    title: 'Fast by default',
    body: 'Every build is measured for speed before launch, and you can check the scores yourself.',
  },
]

export const AI_USES = [
  'Support replies drafted from your own policies and order data',
  'Weekly reports pulled together from your store and ad accounts',
  'Ad and landing page variations tested faster',
  "Your site and products made easy for ChatGPT, Gemini and Google's AI answers to read and recommend",
]

export const STEPS = [
  {
    title: 'Free audit',
    body: 'Fifteen minutes on your site, ads and search. You get a short list of fixes within 24 hours.',
  },
  {
    title: 'Proposal in a day',
    body: 'One page, one price, two milestones. You know exactly what you get.',
  },
  {
    title: 'Build and launch',
    body: 'Weekly progress every Friday. Nothing goes live without your sign-off.',
  },
  {
    title: 'Grow',
    body: 'After launch we keep improving ads, search, speed and conversion, based on real data.',
  },
]

export const HOME_FAQS = [
  {
    question: 'How much does a project cost?',
    answer:
      'Every project has a fixed price agreed upfront. Landing pages start at $2,000, full sites at $5,000 and Shopify stores at $6,000. Ads management starts at $2,000 a month.',
  },
  {
    question: 'How long does it take?',
    answer:
      'A landing page takes about two weeks. Most websites and stores take four to eight weeks.',
  },
  {
    question: 'Who do you work with?',
    answer:
      'Brands that sell online, from new launches to established stores, in Europe, the UK, the US and India.',
  },
  {
    question: 'Do I have to use the AI services?',
    answer:
      'No. AI is one of our services, not a requirement. We only suggest it where it saves you time or money.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'You get 30 days of support with every build. Many clients keep us on for ads, search and ongoing improvements.',
  },
  {
    question: 'Where are you based?',
    answer: "We're based in India and work in European, UK and US hours. All calls are in English.",
  },
]
