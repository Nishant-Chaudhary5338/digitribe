import { services, type Service } from '@/lib/data/services'

export type Lane = 'build' | 'grow' | 'ai'

export interface ServiceExtras {
  headline: [string, string]
  audience: string
  seoTitle: string
  seoLine: string
  fixedPrice?: boolean
  signs: string[]
  faqs: { question: string; answer: string }[]
  relatedCase?: 'silvanza' | 'golden-farms'
}

export const SERVICE_EXTRAS: Record<string, ServiceExtras> = {
  'landing-page-sprint': {
    headline: ['One page that', 'turns visitors into buyers.'],
    audience: 'For teams launching a product, running a campaign or testing a new offer.',
    seoTitle: 'Landing page design and build in two weeks',
    seoLine: 'A single fast, mobile-first landing page, designed and built.',
    signs: [
      'You are launching something and your current site cannot carry it.',
      'Ad traffic lands on a page that was not made for that offer.',
      'You want to test a new offer without rebuilding the whole site.',
      'Your page looks fine on a laptop and clumsy on a phone.',
    ],
    faqs: [
      {
        question: 'Do I need to write the copy first?',
        answer:
          'The page is built copy-ready, so the layout is designed around the message. Bring your draft copy and we shape the page around it.',
      },
      {
        question: 'What happens after launch?',
        answer:
          'You get two weeks of support after launch, plus basic analytics set up so you can see how the page performs.',
      },
    ],
    relatedCase: 'silvanza',
  },
  'marketing-site': {
    headline: ['A five to seven page site', 'that loads fast and converts.'],
    audience: 'For brands that need a credible, fast site to win trust and enquiries.',
    seoTitle: 'Marketing website design and build',
    seoLine: 'A five to seven page website that loads fast and converts.',
    signs: [
      'Your site looks dated next to the competitors you want to be compared with.',
      'It is slow, or hard to update without calling someone.',
      'Visitors read the home page and leave without getting in touch.',
      'You have grown, and the site still describes the company you were.',
    ],
    faqs: [
      {
        question: 'Which platform will you build on?',
        answer:
          'Next.js or Webflow, your choice. We add a CMS when your team needs to edit content themselves.',
      },
      {
        question: 'Do I see the design before you build?',
        answer:
          'Yes. The full design is done in Figma and agreed before any build work starts.',
      },
    ],
    relatedCase: 'silvanza',
  },
  'shopify-build': {
    headline: ['A Shopify store', 'that sells.'],
    audience: 'For online brands starting a store, rebuilding a slow one, or moving to Shopify Plus.',
    seoTitle: 'Shopify store build and Plus migration',
    seoLine: 'Custom Shopify stores and Plus migrations, built for speed and conversion.',
    signs: [
      'Your store is slow, especially on phones.',
      'Product pages get traffic but few add-to-carts.',
      'Your theme fights you every time you want to change something.',
      "You've outgrown your plan and need Shopify Plus.",
    ],
    faqs: [
      {
        question: 'Can you work with my current theme?',
        answer:
          'Yes. If it is a good base we improve it; if not, we tell you why a rebuild is cheaper in the long run.',
      },
      {
        question: 'Will my SEO survive a rebuild?',
        answer: 'We keep your URLs or redirect them, and check rankings after launch.',
      },
    ],
  },
  'custom-web-app': {
    headline: ['A web app built to the', 'standard of a product company.'],
    audience: 'For founders who need more than a marketing site: accounts, data and real workflows.',
    seoTitle: 'Custom web app development in Next.js and React',
    seoLine: 'Full-stack web apps with auth, database and API, built properly.',
    signs: [
      'Your process lives in spreadsheets and email threads.',
      'You need logins, roles or ordering that a site builder cannot do.',
      'An off-the-shelf tool almost fits, but not quite.',
      'You need an app your next developer can understand and extend.',
    ],
    faqs: [
      {
        question: 'What do we get at the end?',
        answer:
          'The working app, a deployment pipeline, and documentation so your team can take it forward.',
      },
      {
        question: 'Why is the price range so wide?',
        answer:
          'Apps vary a lot in size. We agree a fixed scope and price before we start, so you know the number up front.',
      },
    ],
    relatedCase: 'golden-farms',
  },
  'design-sprint': {
    headline: ['Focused design work,', 'research before pixels.'],
    audience: 'For brands that need a refresh, a UX review or a visual system without a long project.',
    seoTitle: 'Design sprint: brand refresh and UX audit',
    seoLine: 'A focused design sprint for a brand refresh, UX audit or visual system.',
    signs: [
      'Your brand looks different on every channel.',
      'You are not sure why people drop off in your product or checkout.',
      'Your team keeps redrawing the same components.',
      'You need ad creative that looks like it belongs to the same brand.',
    ],
    faqs: [
      {
        question: 'What can a sprint cover?',
        answer:
          'A brand refresh, a UX audit, a new visual system or a set of ad creatives. We agree the scope with you at kickoff.',
      },
      {
        question: 'How will I see progress?',
        answer: 'We share work and take feedback every two to three days, so there are no surprises.',
      },
    ],
  },
  'meta-ads': {
    headline: ['Paid social that', 'pays for itself.'],
    audience: 'For brands that want Facebook and Instagram ads run by someone who reads the numbers.',
    seoTitle: 'Meta Ads management for online brands',
    seoLine: 'Monthly Meta ads management with weekly reporting.',
    signs: [
      'You are spending on ads and cannot say which ones earn money.',
      'Your creative is tired and results are slipping.',
      'Nobody is testing new audiences or offers on a schedule.',
      'You do not trust the attribution numbers you are shown.',
    ],
    faqs: [
      {
        question: 'Is there a minimum commitment?',
        answer: 'Three months, then it runs month to month.',
      },
      {
        question: 'Who makes the ad creative?',
        answer: 'We write creative briefs. Your team can make the creative, or ours can.',
      },
    ],
  },
  'google-ads': {
    headline: ['Search and Shopping ads', 'run on real data.'],
    audience: 'For brands that want Google campaigns managed for revenue, not clicks.',
    seoTitle: 'Google Ads management: Search and Shopping',
    seoLine: 'Search, Shopping and Performance Max campaigns managed monthly.',
    signs: [
      'Clicks are coming in, but sales are not.',
      'You are not sure conversion tracking is counting correctly.',
      'Your budget is spread across campaigns nobody has reviewed in months.',
      'Your agency reports activity, not results.',
    ],
    faqs: [
      {
        question: 'Do you check my conversion tracking?',
        answer:
          'Yes. Verifying that tracking is correct is part of the setup, so decisions are made on real numbers.',
      },
      {
        question: 'Which campaign types do you manage?',
        answer: 'Search, Shopping and Performance Max.',
      },
    ],
  },
  'seo-audit': {
    headline: ['An SEO audit', 'with a plan you can act on.'],
    audience: 'For sites that are not ranking as well as they should and want to know why.',
    seoTitle: 'SEO audit and optimization',
    seoLine: 'A technical, on-page and content SEO audit with a prioritised fix list.',
    signs: [
      'Your traffic has stalled or dropped and nobody can explain it.',
      'Competitors outrank you for terms you should win.',
      'You have not checked crawling, indexing or speed in a long while.',
      'You publish content but do not know what is missing.',
    ],
    faqs: [
      {
        question: 'Will you fix the problems you find?',
        answer:
          'You get a prioritised fix list either way. We can also implement the fixes as an add-on.',
      },
      {
        question: 'How do you decide what to fix first?',
        answer: 'Each item is scored by effort and impact, so the biggest wins come first.',
      },
    ],
    relatedCase: 'silvanza',
  },
  'content-calendar': {
    headline: ['A monthly content operation', 'that stays consistent.'],
    audience: 'For brands that want steady social and email content tied to their ads.',
    seoTitle: 'Content calendar and social media management',
    seoLine: 'Monthly content strategy, calendar and scheduling.',
    signs: [
      'You post in bursts and then go quiet.',
      'Your social message does not match your ads or website.',
      'Nobody owns the calendar.',
      'You are not sure which posts bring in enquiries.',
    ],
    faqs: [
      {
        question: 'Which channels do you cover?',
        answer: 'LinkedIn, Twitter or X, and email.',
      },
      {
        question: 'Do you write the copy?',
        answer: 'Either way works: we write copy briefs for your team, or we write the copy ourselves.',
      },
    ],
  },
  'automation-workflow': {
    headline: ['Automations that save', 'your team real hours.'],
    audience: 'For teams repeating the same manual work every week.',
    seoTitle: 'Business automation workflows',
    seoLine: 'Automation workflows built, documented and handed over to your team.',
    signs: [
      'Someone copies data between tools every week.',
      'Reports are built by hand and are always late.',
      'Leads wait for a reply because nobody has time to sort them.',
      'Your processes only work when one specific person is in.',
    ],
    faqs: [
      {
        question: 'How do we choose what to automate first?',
        answer: 'We start with a short audit of your work to decide what to build first.',
      },
      {
        question: 'Can my team run it afterwards?',
        answer: 'Yes. Everything is documented, and we train your team before handoff.',
      },
    ],
  },
  'ai-readiness-sprint': {
    headline: ['Find where AI will', 'actually pay off.'],
    audience: 'For teams that want an honest answer on AI before they spend on it.',
    seoTitle: 'AI readiness sprint and build roadmap',
    seoLine: 'A one-week audit of where AI helps your business, with a roadmap.',
    fixedPrice: true,
    signs: [
      'You keep hearing about AI and are not sure where it fits.',
      'You have tried a tool or two and nothing stuck.',
      'You want to know what is worth building before you commit budget.',
      'You want a plain answer, including where AI does not help.',
    ],
    faqs: [
      {
        question: 'What do I get at the end?',
        answer:
          'A map of opportunities scored by effort and impact, a recommended approach, and a prioritised roadmap with rough costs.',
      },
      {
        question: 'Do I have to build with you afterwards?',
        answer: 'No. If you want us to build the first one, the sprint fee is credited toward it.',
      },
    ],
  },
  'ai-agent-build': {
    headline: ['An AI agent that does', 'one job, and does it well.'],
    audience: 'For teams with a clear repeatable task such as support triage, research or content ops.',
    seoTitle: 'AI agent development for your team',
    seoLine: 'A task-specific AI agent with evals and guardrails, wired into your tools.',
    signs: [
      'A person spends hours every day on research, triage or first-draft work.',
      'Answers to common questions live in docs nobody searches.',
      'A prompt in an automation tool works sometimes and fails quietly.',
      'You need quality you can measure, not just a demo.',
    ],
    faqs: [
      {
        question: 'How do you keep quality measurable?',
        answer: 'Each agent ships with evals and a test harness, so you can see how well it does its job.',
      },
      {
        question: 'Will it connect to our tools?',
        answer: 'Yes. We connect it to your stack, such as your CRM, docs and APIs.',
      },
    ],
  },
  'mcp-server-build': {
    headline: ['Connect your tools and data', 'to AI assistants.'],
    audience: 'For teams who want Claude, Cursor or their own agents to use internal tools safely.',
    seoTitle: 'Custom MCP server development',
    seoLine: 'A custom MCP server that connects your tools to Claude and other AI clients.',
    signs: [
      'You want an AI assistant to use your internal tools, not just chat.',
      'Your data sits behind APIs that AI clients cannot reach.',
      'You need access controlled properly, not a shared key.',
      'You want something your developers can extend later.',
    ],
    faqs: [
      {
        question: 'What is an MCP server?',
        answer:
          'It is a standard way to expose your tools and data to AI clients such as Claude and Cursor, so they can use them.',
      },
      {
        question: 'Can it run remotely?',
        answer: 'Yes. We set up both local and remote HTTP transport.',
      },
    ],
  },
}

export interface AiOnlyService {
  name: string
  oneLiner: string
}

export const AI_ONLY_SERVICES: AiOnlyService[] = [
  {
    name: 'AI search visibility',
    oneLiner: "Help ChatGPT, Gemini and Google's AI answers find, trust and recommend you.",
  },
  {
    name: 'Agent-ready store',
    oneLiner: 'Product data that AI shopping assistants can read and compare.',
  },
]

export const LANE_META: Record<Lane, { label: string; id: string; light: string; bold: string }> = {
  build: { label: 'Build', id: 'build', light: 'Websites and stores', bold: 'that sell.' },
  grow: { label: 'Grow', id: 'grow', light: 'Traffic that', bold: 'pays back.' },
  ai: { label: 'AI and automation', id: 'ai', light: 'AI that takes work', bold: 'off your plate.' },
}

export function laneOf(service: Service): Lane {
  if (service.category === 'grow') return 'grow'
  if (service.category === 'automate') return 'ai'
  return 'build'
}

export const SERVICES_FAQS = [
  {
    question: 'How is pricing set?',
    answer:
      'Every project has a fixed scope and a fixed price, agreed before we start. Monthly services are a flat monthly fee.',
  },
  {
    question: 'How do payments work?',
    answer:
      'Project work is paid in two milestones: half to start, half at launch. There is no hourly billing.',
  },
  {
    question: 'What if I need something outside the agreed scope?',
    answer:
      'We tell you what it would cost and you decide. Nothing is added without your yes.',
  },
  {
    question: 'Can I start with one service?',
    answer:
      'Yes. Pick one service or the whole stack. The packages are there if you would like one team handling it all.',
  },
  {
    question: 'Do I have to use the AI services?',
    answer:
      'No. AI is one of our services, not a requirement. We only suggest it where it saves you time or money.',
  },
]

export const PRICING_NOTES = [
  { title: 'Fixed scope, fixed price', body: 'Agreed before we start, so you know the number up front.' },
  { title: 'Two milestones', body: 'Half to start, half at launch. No hourly billing.' },
  {
    title: 'Monthly services',
    body: 'A three-month minimum, then they run month to month.',
  },
]

export const PROCESS: Record<'build' | 'design' | 'retainer' | 'audit' | 'ai', { title: string; body: string }[]> = {
  build: [
    { title: 'Scope and plan', body: 'We agree what is built, the timeline and the fixed price.' },
    { title: 'Design', body: 'You see the design and give feedback before build starts.' },
    { title: 'Build and test', body: 'We build it, then test it on real devices and connect your analytics.' },
    { title: 'Launch and support', body: 'We launch it, then stay on hand for the support period.' },
  ],
  design: [
    { title: 'Kickoff', body: 'We agree what the sprint covers and what done looks like.' },
    { title: 'Research', body: 'We look at your brand, product and users before drawing anything.' },
    { title: 'Design and feedback', body: 'We share work every two to three days and adjust with you.' },
    { title: 'Handoff', body: 'Final assets are exported and documented in Figma.' },
  ],
  retainer: [
    { title: 'Review and plan', body: 'We look at what exists today and agree a plan.' },
    { title: 'Set up', body: 'We get structure and tracking right before spending grows.' },
    { title: 'Run and test', body: 'We optimise week by week and test one thing at a time.' },
    { title: 'Report and refine', body: 'A monthly strategy call covers what worked and what is next.' },
  ],
  audit: [
    { title: 'Scope', body: 'We agree what the audit covers and get access we need.' },
    { title: 'Audit', body: 'We go through your site end to end.' },
    { title: 'Prioritised plan', body: 'You get a fix list scored by effort and impact.' },
    { title: 'Fixes (optional)', body: 'We can implement the fixes as an add-on.' },
  ],
  ai: [
    { title: 'Scope the job', body: 'We agree the use case and how success will be measured.' },
    { title: 'Design and build', body: 'We build it on your tools and data, with sensible guardrails.' },
    { title: 'Test', body: 'We check quality against real examples before it goes live.' },
    { title: 'Deploy and hand over', body: 'We deploy it, document it and train your team.' },
  ],
}

export function processFor(service: Service): { title: string; body: string }[] {
  if (service.category === 'design') return PROCESS.design
  if (service.category === 'automate') return PROCESS.ai
  if (service.category === 'grow') return service.recurring ? PROCESS.retainer : PROCESS.audit
  return PROCESS.build
}

export function relatedServices(service: Service): Service[] {
  const lane = laneOf(service)
  return services.filter((s) => s.slug !== service.slug && laneOf(s) === lane).slice(0, 2)
}
