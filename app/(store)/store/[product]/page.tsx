/**
 * Product sales page (doc 03 §1/§7) — the "see quality before paying" surface.
 * Generic over every ready product: outcome hero + artifact preview + how/FAQ +
 * cross-sell. Buy wires to the existing Polar checkout via BuyButton.
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Lock } from 'lucide-react'
import { getProduct, PRODUCT_REGISTRY } from '../../../../lib/store/products'
import { audienceForSegment, previewFor } from '../../../../lib/store/previews'
import {
  SEGMENT_LABELS,
  applicationCategoryFor,
  productMetadata,
  productSeo,
} from '../../../../lib/store/seo'
import { breadcrumbSchema } from '@/lib/schema/breadcrumb'
import { softwareApplicationSchema } from '@/lib/schema/software-application'
import { PreviewWell } from '../../../../components/store/preview-well'
import { BuyButton } from '../../../../components/store/buy-button'
import { ComingSoonBadge } from '../../../../components/store/coming-soon-badge'
import { storeIsLive } from '../../../../lib/store/launch'

function ready(slug: string) {
  const p = getProduct(slug)
  return p && p.status !== 'draft' && p.slug !== 'hello-store' ? p : undefined
}

export function generateStaticParams(): { product: string }[] {
  return PRODUCT_REGISTRY.filter((p) => p.status !== 'draft' && p.slug !== 'hello-store').map(
    (p) => ({ product: p.slug })
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ product: string }>
}): Promise<Metadata> {
  const { product } = await params
  const p = ready(product)
  if (!p) return { title: 'Not found — Digitribe Store', robots: { index: false, follow: false } }
  return productMetadata(p)
}

const HOW_STEPS = [
  {
    no: '01',
    title: 'Paste your input',
    body: 'Drop in your URL, config or prompt. Public pages only — nothing private is retained.',
  },
  {
    no: '02',
    title: 'Run on your key',
    body: 'Bring your own Anthropic, OpenAI or Google key. It’s used for this run and never stored.',
  },
  {
    no: '03',
    title: 'Get your artifact',
    body: 'A graded, prioritized report with copy-ready files and a branded PDF — in about a minute.',
  },
]

function faqs(p: { priceUSD: number; runsPerPurchase: number }) {
  return [
    {
      q: 'Do you store my API key?',
      a: 'No. Your key is used for this single run and discarded. If you opt to save it for re-runs, it’s encrypted and you can delete it anytime.',
    },
    {
      q: 'What does a run actually cost me?',
      a: `The $${p.priceUSD} is one-time for the tool. The AI runs on your key — typically about $0.40 per run. We show the exact cost after each run.`,
    },
    {
      q: 'Is this a subscription?',
      a: `No. Pay once, get ${p.runsPerPurchase} runs. No renewal, no card kept on file, nothing to cancel.`,
    },
    {
      q: 'How is this different from asking ChatGPT?',
      a: 'The output is a designed, graded artifact written against your real input — prioritized fixes and committable files, not a chat blob you reformat yourself.',
    },
  ]
}

export default async function ProductPage({ params }: { params: Promise<{ product: string }> }) {
  const { product } = await params
  const p = ready(product)
  if (!p) notFound()

  const preview = previewFor(p.slug)
  const audience = audienceForSegment(p.segment)
  const crossSell = PRODUCT_REGISTRY.filter(
    (x) =>
      x.status !== 'draft' &&
      x.slug !== 'hello-store' &&
      x.slug !== p.slug &&
      audienceForSegment(x.segment) === audience
  ).slice(0, 3)
  const qs = faqs(p)
  const breadcrumb = breadcrumbSchema([
    { label: 'Store', href: '/store' },
    { label: p.name, href: `/store/${p.slug}` },
  ])
  const appSchema = softwareApplicationSchema({
    name: p.name,
    description: productSeo(p.slug)?.metaDescription ?? p.tagline,
    slug: p.slug,
    priceUSD: p.priceUSD,
    applicationCategory: applicationCategoryFor(p.segment),
  })

  return (
    <main className="mx-auto max-w-[1080px] px-7 pb-24">
      <nav aria-label="Breadcrumb" className="pt-8">
        <ol className="flex items-center gap-2 font-mono text-[12px] text-[var(--color-text-muted)]">
          <li>
            <Link href="/store" className="hover:text-[var(--color-text-primary)]">
              Store
            </Link>
          </li>
          <li aria-hidden className="text-[var(--color-text-faint)]">
            /
          </li>
          <li className="text-[var(--color-text-primary)]">{p.name}</li>
        </ol>
      </nav>

      {/* hero */}
      <section className="grid grid-cols-1 items-start gap-12 border-b border-[var(--color-hairline)] pt-7 pb-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="font-mono text-[11px] tracking-[0.16em] text-[var(--color-accent-text)] uppercase">
            {SEGMENT_LABELS[p.segment]}
          </div>
          <h1 className="mt-4 text-[clamp(2rem,4.4vw,3.1rem)] leading-[1.02] font-bold tracking-[-0.04em] text-balance text-[var(--color-text-primary)]">
            {p.name}
          </h1>
          <p className="mt-5 max-w-[48ch] text-[16px] leading-relaxed text-[var(--color-text-muted)]">
            {p.tagline}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {storeIsLive() ? (
              <BuyButton slug={p.slug} label={`Buy · $${p.priceUSD} one-time`} />
            ) : (
              <ComingSoonBadge price={p.priceUSD} />
            )}
            <a
              href="#example"
              className="inline-flex h-9 items-center rounded-[var(--radius-md)] border border-[var(--color-border)] px-4 text-sm font-semibold text-[var(--color-text-primary)] hover:border-[var(--color-border-strong)]"
            >
              See a real example
            </a>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[12px] text-[var(--color-text-faint)]">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="size-3" aria-hidden /> Key never stored
            </span>
            <span>·</span>
            <span>{p.runsPerPurchase} runs included</span>
            <span>·</span>
            <span>≈ $0.40 on your key</span>
          </div>
        </div>

        {/* artifact preview */}
        <div id="example" className="scroll-mt-20">
          <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg-card)] shadow-[var(--shadow-card)]">
            {preview && <PreviewWell preview={preview} />}
            <div className="px-4 py-3 text-center font-mono text-[10.5px] tracking-[0.1em] text-[var(--color-text-faint)] uppercase">
              Sanitized real output
            </div>
          </div>
        </div>
      </section>

      {/* how it works */}
      <section className="py-14">
        <h2 className="mb-7 text-2xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)]">
          How it works
        </h2>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          {HOW_STEPS.map((h) => (
            <div
              key={h.no}
              className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5"
            >
              <div className="mb-3 font-mono text-[13px] text-[var(--color-accent-text)]">
                {h.no}
              </div>
              <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-[var(--color-text-primary)]">
                {h.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--color-text-muted)]">
                {h.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="grid grid-cols-1 gap-10 border-t border-[var(--color-hairline)] py-14 lg:grid-cols-[0.5fr_1fr]">
        <h2 className="text-2xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)]">
          <span className="block font-normal">Questions,</span>
          <span className="block">answered plainly.</span>
        </h2>
        <div className="border-t border-[var(--color-hairline)]">
          {qs.map((q) => (
            <div key={q.q} className="border-b border-[var(--color-hairline)] py-4.5">
              <h3 className="mb-1.5 text-[16px] font-semibold text-[var(--color-text-primary)]">
                {q.q}
              </h3>
              <p className="max-w-[60ch] text-[14px] leading-relaxed text-[var(--color-text-muted)]">
                {q.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* cross-sell */}
      {crossSell.length > 0 && (
        <section className="border-t border-[var(--color-hairline)] pt-10">
          <div className="mb-5 font-mono text-[12px] tracking-[0.12em] text-[var(--color-text-faint)] uppercase">
            Pairs well with
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {crossSell.map((c) => (
              <Link
                key={c.slug}
                href={`/store/${c.slug}`}
                className="flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-card)] px-4 py-4 transition-colors hover:border-[var(--color-border-strong)]"
              >
                <div>
                  <div className="text-[14.5px] font-semibold text-[var(--color-text-primary)]">
                    {c.name}
                  </div>
                  <div className="mt-0.5 text-[12px] text-[var(--color-text-muted)]">
                    {SEGMENT_LABELS[c.segment]}
                  </div>
                </div>
                <span className="font-mono text-[13px] text-[var(--color-text-primary)]">
                  ${c.priceUSD}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Product / SoftwareApplication JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />

      {/* Breadcrumb JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      {/* FAQ JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: qs.map((q) => ({
              '@type': 'Question',
              name: q.q,
              acceptedAnswer: { '@type': 'Answer', text: q.a },
            })),
          }),
        }}
      />
    </main>
  )
}
