export type CaseStudy = {
  slug: string
  client: string
  place?: string
  category: string
  year?: string
  headline: [string, string]
  summary: string
  services: string[]
  liveUrl?: string
  cover?: { src: string; alt: string }
  brand: { from: string; to: string; ink: string }
  problem: string
  did: string
  outcome: string
  challenge: string[]
  steps: string[]
  gallery: { src: string; alt: string; phone?: boolean }[]
}

export const CASES: CaseStudy[] = [
  {
    slug: 'silvanza',
    client: 'Silvanza Resort by Nivanta',
    place: 'Jim Corbett',
    category: 'Hospitality website',
    year: '2026',
    headline: ['A resort site that turns', 'browsers into bookings.'],
    summary:
      "Built from the client's brand guidelines: rooms, dining, events, gallery, a journal and booking enquiries, tested on every screen size.",
    services: ['Web design', 'Build', 'SEO', 'Booking forms'],
    cover: {
      src: '/work/silvanza/home.webp',
      alt: 'Silvanza Resort homepage with the headline Where the Forest Meets Finesse over the resort buildings',
    },
    brand: { from: '#2f5a37', to: '#032105', ink: '#ffffff' },
    problem: "The old site had the wrong colours, fonts and content, and didn't match the resort.",
    did: "A new eleven-page site built from the client's brand guidelines, with rooms, dining, events, a gallery, a journal and booking enquiries.",
    outcome: 'A site that matches the resort and is ready to take enquiries.',
    challenge: [
      "Silvanza is a four-acre resort in the Kosi valley near Jim Corbett. Its brand guidelines were clear, but the website didn't follow them, and it gave guests no easy way to ask about rooms or events.",
    ],
    steps: [
      'Designed every page from the brand guidelines: forest green, gold and ivory, with elegant serif headlines.',
      'Built eleven pages: home, about, rooms and each room, amenities, restaurant, events, gallery, journal and contact.',
      "Booking and contact enquiries that arrive straight in the team's inbox.",
      'Four journal articles to help the resort show up in search.',
      'Tested at four screen sizes before launch.',
    ],
    gallery: [
      {
        src: '/work/silvanza/rooms.webp',
        alt: 'Silvanza rooms page listing three room types with photos',
      },
      { src: '/work/silvanza/home-mobile.webp', alt: 'Silvanza homepage on a phone', phone: true },
      { src: '/work/silvanza/restaurant.webp', alt: 'Silvanza restaurant page' },
      { src: '/work/silvanza/gallery.webp', alt: 'Silvanza photo gallery page' },
      {
        src: '/work/silvanza/rooms-mobile.webp',
        alt: 'Silvanza rooms page on a phone',
        phone: true,
      },
      { src: '/work/silvanza/events.webp', alt: 'Silvanza events page' },
    ],
  },
  {
    slug: 'golden-farms',
    client: 'Golden Farms by Safex',
    category: 'B2B ordering app',
    headline: ['A dealer ordering app,', 'from build to launch.'],
    summary:
      'A React Native app for iOS and Android, connected to SAP for ordering, tracking and payments, launched with a campaign across Meta, Google and Instagram.',
    services: ['App build', 'SAP integration', 'Launch campaign'],
    brand: { from: '#d9b54a', to: '#16300f', ink: '#ffffff' },
    problem: 'Safex needed one place for its dealers to order, track deliveries and pay.',
    did: 'An ordering app for iOS and Android connected to SAP, plus a web admin, and the launch campaign that brought dealers onto it.',
    outcome: "One app for dealers to order, track and pay, connected to the company's SAP system.",
    challenge: [
      'Safex Chemicals sells crop protection products through dealers across India. It wanted dealers to order, pay and follow their orders in one app, with stock, prices and approvals coming straight from SAP.',
    ],
    steps: [
      'Researched how dealers order today and mapped the journey from catalogue to delivery.',
      'Built a React Native app for iOS and Android with ordering, order tracking, payments, notifications and several languages.',
      'Connected it to SAP so stock, prices and approvals stay in sync, with licence and GST checks against government records.',
      'Built a web admin for bulk uploads, approvals and reports.',
      'Launched it at the annual sales meet with a campaign on Meta, Google and Instagram, and trained the sales team and dealers.',
    ],
    gallery: [],
  },
]

export const getCase = (slug: string) => CASES.find((c) => c.slug === slug)

export const REEL_FRAMES = [
  'home',
  'rooms',
  'room-detail',
  'restaurant',
  'events',
  'gallery',
  'amenities',
  'about',
  'blog',
  'blog-detail',
  'contact',
].map((p) => ({
  src: `/work/silvanza/${p}.webp`,
  label: `Silvanza · ${p.replace('-', ' ')}`,
  href: '/work/silvanza',
}))
