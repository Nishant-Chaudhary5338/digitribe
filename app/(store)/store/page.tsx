/**
 * Storefront: one idea at a time. A hero, two doors (businesses, builders), a calm list of
 * tools per audience, three steps and one trust line. The detail lives on each tool's page.
 * Lists the ready products (the internal demo is excluded).
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ClipboardPaste, FileCheck2, KeyRound, Lock } from 'lucide-react'
import { PRODUCT_REGISTRY } from '../../../lib/store/products'
import { audienceForSegment, type Audience } from '../../../lib/store/previews'
import { ProductRow } from '../../../components/store/product-row'
import { Tilt } from '../../../components/site/tilt'
import { SITE_URL, SITE_NAME } from '../../../lib/utils/constants'
import { storeIsLive } from '../../../lib/store/launch'

const STORE_DESCRIPTION =
  'Self-serve AI tools for founders and builders. Buy once, run on your own API key, and walk away with a graded, downloadable artifact, no subscriptions, no chat blobs.'

export const metadata: Metadata = {
  // `absolute` skips the root "%s, Digitribe" template (it already ends in the brand).
  title: { absolute: 'Instant AI Tools You Run on Your Own Key, Digitribe Store' },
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
    title: 'Digitribe Store, Instant AI Tools, Pay Once',
    description: STORE_DESCRIPTION,
    url: `${SITE_URL}/store`,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digitribe Store, Instant AI Tools, Pay Once',
    description: STORE_DESCRIPTION,
  },
}

const READY = PRODUCT_REGISTRY.filter((p) => p.status !== 'draft' && p.slug !== 'hello-store')

const group = (audience: Audience) =>
  READY.filter((p) => audienceForSegment(p.segment) === audience)

const AUDIENCES = [
  {
    id: 'business',
    audience: 'business' as const,
    title: 'For businesses and founders',
    line: 'Get recommended by AI assistants and convert the people who still click.',
  },
  {
    id: 'builder',
    audience: 'builder' as const,
    title: 'For builders shipping agents',
    line: 'Secure your MCP servers and trust your agents in production.',
  },
]

const STEPS = [
  { Icon: ClipboardPaste, title: 'Paste your input', line: 'A URL, a config or a prompt.' },
  { Icon: KeyRound, title: 'Run on your key', line: 'Your own AI key, never stored.' },
  { Icon: FileCheck2, title: 'Get the result', line: 'A graded, ready-to-send report.' },
]

const label = 'font-mono text-xs tracking-[0.08em] text-[var(--color-accent-text)] uppercase'

export default function StorePage() {
  const live = storeIsLive()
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
    <main>
      {/* hero */}
      <section className="relative overflow-hidden bg-[radial-gradient(80%_70%_at_85%_0%,rgba(133,206,209,0.35),transparent_65%)]">
        <div className="mx-auto max-w-[1180px] px-[var(--gutter)] pt-24 pb-20 sm:pt-32">
          <p className={label}>{live ? 'Digitribe Store' : 'Digitribe Store · opening soon'}</p>
          <h1 className="mt-6 max-w-[14ch] text-[clamp(3rem,7.4vw,7rem)] leading-[0.9] tracking-[-0.045em] text-balance text-[var(--color-text-primary)]">
            <span className="block font-normal">AI tools that hand you</span>
            <span className="block font-extrabold">
              a finished result<span className="text-[var(--brand-mark)]">.</span>
            </span>
          </h1>
          <p className="mt-8 max-w-[44ch] text-xl text-[var(--color-text-body)]">
            Run a tool once on your own AI key and get a graded report you can send to your team.
            Pay once, no subscription.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="/contact"
              className="press inline-flex items-center gap-3 rounded-full bg-[var(--color-accent-text)] px-7 py-4 text-sm font-semibold text-white transition-[gap,opacity] hover:gap-4 hover:opacity-90"
            >
              {live ? 'Talk to us' : 'Ask about early access'}{' '}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href="#tools"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-text-primary)] underline-offset-4 hover:underline"
            >
              See the {READY.length} tools <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* two doors */}
      <section id="tools" className="scroll-mt-20 bg-[var(--color-bg-card-alt)]">
        <div className="mx-auto grid max-w-[1180px] gap-5 px-[var(--gutter)] py-16 md:grid-cols-2">
          {AUDIENCES.map((a) => (
            <Tilt key={a.id} className="rounded-3xl">
              <a
                href={`#${a.id}`}
                className="press group flex flex-col justify-between gap-10 rounded-3xl bg-[var(--color-bg-page)] p-8 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-spring)] hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-28px_rgba(12,52,54,0.4)] sm:p-10"
              >
                <span>
                  <span className={label}>{group(a.audience).length} tools</span>
                  <span className="mt-4 block font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-4xl">
                    {a.title}
                  </span>
                  <span className="mt-3 block text-lg text-[var(--color-text-muted)]">
                    {a.line}
                  </span>
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-text)]">
                  Browse{' '}
                  <ArrowDown
                    className="size-4 transition-transform group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </Tilt>
          ))}
        </div>
      </section>

      {/* the tools, one calm list per audience */}
      {AUDIENCES.map((a) => (
        <section key={a.id} id={a.id} className="scroll-mt-20">
          <div className="mx-auto max-w-[1180px] px-[var(--gutter)] pt-20 pb-6">
            <p className={label}>{a.title}</p>
            <h2 className="mt-4 max-w-[22ch] text-[clamp(2rem,4vw,3.25rem)] leading-[0.95] font-bold tracking-[-0.035em] text-[var(--color-text-primary)]">
              {a.line}
            </h2>
            <ul className="mt-10 border-t border-[var(--color-border)]">
              {group(a.audience).map((p) => (
                <ProductRow
                  key={p.slug}
                  slug={p.slug}
                  name={p.name}
                  tagline={p.tagline}
                  price={p.priceUSD}
                />
              ))}
            </ul>
          </div>
        </section>
      ))}

      {/* how it works */}
      <section className="mt-20 bg-[var(--color-bg-card-alt)]">
        <div className="mx-auto max-w-[1180px] px-[var(--gutter)] py-20">
          <p className={label}>How it works</p>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {STEPS.map(({ Icon, title, line }) => (
              <li key={title} className="flex items-start gap-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--color-bg-page)] text-[var(--color-accent-text)] shadow-[var(--shadow-card)]">
                  <Icon className="size-[22px]" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-[family-name:var(--font-display)] text-xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)]">
                    {title}
                  </span>
                  <span className="mt-1 block text-[15px] text-[var(--color-text-muted)]">
                    {line}
                  </span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-14 inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
            <Lock className="size-4" aria-hidden="true" /> We never store your API key. Results are
            kept for 30 days, then deleted.
          </p>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
      />
    </main>
  )
}
