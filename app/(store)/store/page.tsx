/**
 * Storefront — editorial showcase, not a flat grid (doc 03 §1). Two audience
 * segments, each card carries a real artifact preview. Lists the 15 ready
 * products (the internal demo is excluded). Future products: see
 * docs/store/handoff-redesign/FUTURE-PRODUCTS-PLAN.md.
 */
import type { Metadata } from 'next'
import { Lock } from 'lucide-react'
import { PRODUCT_REGISTRY } from '../../../lib/store/products'
import { audienceForSegment, previewFor, type Audience } from '../../../lib/store/previews'
import { ProductCard } from '../../../components/store/product-card'
import { SITE_URL, SITE_NAME } from '../../../lib/utils/constants'
import { storeIsLive } from '../../../lib/store/launch'

const STORE_DESCRIPTION =
  'Self-serve AI tools for founders and builders. Buy once, run on your own API key, and walk away with a graded, downloadable artifact — no subscriptions, no chat blobs.'

export const metadata: Metadata = {
  // `absolute` skips the root "%s — Digitribe" template (it already ends in the brand).
  title: { absolute: 'Instant AI Tools You Run on Your Own Key — Digitribe Store' },
  description: STORE_DESCRIPTION,
  keywords: [
    'AI tools',
    'pay once AI tools',
    'bring your own key',
    'MCP security tools',
    'AI agent tools',
    'CRO tools',
  ],
  alternates: { canonical: `${SITE_URL}/store` },
  openGraph: {
    title: 'Digitribe Store — Instant AI Tools, Pay Once',
    description: STORE_DESCRIPTION,
    url: `${SITE_URL}/store`,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digitribe Store — Instant AI Tools, Pay Once',
    description: STORE_DESCRIPTION,
  },
}

const READY = PRODUCT_REGISTRY.filter((p) => p.status !== 'draft' && p.slug !== 'hello-store')

function group(audience: Audience) {
  return READY.filter((p) => audienceForSegment(p.segment) === audience)
}

function Segment({
  index,
  id,
  title,
  blurb,
  audience,
}: {
  index: string
  id: string
  title: string
  blurb: string
  audience: Audience
}) {
  const products = group(audience)
  return (
    <section id={id} className="scroll-mt-20">
      <div className="flex items-baseline gap-3.5 pt-14 pb-6">
        <span className="font-mono text-[13px] text-[var(--color-text-faint)]">{index}</span>
        <div>
          <h2 className="text-2xl font-bold tracking-[-0.03em] text-[var(--color-text-primary)]">
            {title}
          </h2>
          <p className="mt-1 text-[13px] text-[var(--color-text-muted)]">{blurb}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <ProductCard
            key={p.slug}
            slug={p.slug}
            name={p.name}
            tagline={p.tagline}
            price={storeIsLive() ? `$${p.priceUSD}` : `Coming soon · $${p.priceUSD}`}
            preview={previewFor(p.slug)}
          />
        ))}
      </div>
    </section>
  )
}

export default function StorePage() {
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Digitribe Store tools',
    itemListElement: READY.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}/store/${p.slug}`,
      name: p.name,
    })),
  }

  return (
    <main className="mx-auto max-w-[1080px] px-7 pb-24">
      {/* hero */}
      <div className="border-b border-[var(--color-hairline)] pt-16 pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
          <span>{storeIsLive() ? 'Pay once' : 'Coming soon'}</span>
          <span className="text-[var(--color-text-faint)]">/</span>
          <span>Bring your own key</span>
          <span className="text-[var(--color-text-faint)]">/</span>
          <span>Run in your browser</span>
        </div>
        <h1 className="mt-5 max-w-[20ch] text-[length:var(--display-md)] leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-balance text-[var(--color-text-primary)]">
          <span className="block font-normal">Instant AI tools that</span>
          <span className="block font-bold">hand you a finished artifact.</span>
        </h1>
        <p className="mt-5 max-w-[54ch] text-[16px] leading-relaxed text-[var(--color-text-muted)]">
          {storeIsLive()
            ? 'No chat blobs, no subscriptions, no humans in the loop. Buy a tool, run it on your own API key, and walk away with a graded, downloadable report you’d actually send to your team.'
            : 'Opening soon. Each tool will run once on your own API key and hand you a graded, downloadable report you’d actually send to your team. Browse what each one does and a real sample of its output below.'}
        </p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1 font-mono text-[12px] text-[var(--color-text-faint)]">
          <span>
            <span className="text-[var(--color-text-primary)]">{READY.length}</span> tools
          </span>
          <span>{storeIsLive() ? 'pay once' : 'not on sale yet: browse the examples'}</span>
          <span>≈ $0.40 a run on your key</span>
        </div>
      </div>

      <Segment
        index="01"
        id="business"
        title="For businesses & founders"
        blurb="Get found by AI agents and convert the humans who still click. DTC and SaaS."
        audience="business"
      />
      <Segment
        index="02"
        id="builder"
        title="For builders shipping agents"
        blurb="Secure your MCP servers and trust your agents in production. Scans, tests, hardening."
        audience="builder"
      />

      {/* trust strip */}
      <div className="mt-16 flex flex-wrap items-center justify-center gap-4 border-t border-[var(--color-hairline)] pt-10 font-mono text-[12px] tracking-[0.04em] text-[var(--color-text-muted)]">
        <span className="inline-flex items-center gap-2">
          <Lock className="size-3.5" aria-hidden /> We never store your API key
        </span>
        <span className="text-[var(--color-text-faint)]">·</span>
        <span>Built by the Digitribe team</span>
        <span className="text-[var(--color-text-faint)]">·</span>
        <span>Artifacts kept 30 days, then purged</span>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
      />
    </main>
  )
}
