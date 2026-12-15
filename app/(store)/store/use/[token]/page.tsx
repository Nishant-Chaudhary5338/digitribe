/**
 * /store/use/[token] — the tool UI for a purchased product. The token carries the
 * product slug; the /run, /key-check, /artifact routes enforce all security.
 * Theme + nav come from the (store) layout.
 */
import type { Metadata } from 'next'
import { getProduct } from '../../../../../lib/store/products'
import { inputFields } from '../../../../../lib/store/input-field'
import { ToolRunner } from '../../../../../components/store/tool-runner'
import { notFound } from 'next/navigation'
import { storeIsLive } from '../../../../../lib/store/launch'

export const metadata: Metadata = {
  title: 'Run your tool',
  robots: { index: false, follow: false },
}

function slugFromToken(token: string): string | null {
  try {
    const payloadB64 = token.split('.')[0]
    if (!payloadB64) return null
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
      slug?: unknown
    }
    return typeof payload.slug === 'string' ? payload.slug : null
  } catch {
    return null
  }
}

export default async function ToolPage({ params }: { params: Promise<{ token: string }> }) {
  if (!storeIsLive()) notFound()
  const { token } = await params
  const slug = slugFromToken(token)
  const product = slug ? getProduct(slug) : undefined
  const fields = product ? inputFields(await product.inputSchema()) : null

  if (!product || !fields) {
    return (
      <div className="mx-auto max-w-2xl px-7 py-20 text-center text-[var(--color-text-body)]">
        <h1 className="mb-2 text-xl font-bold text-[var(--color-text-primary)]">
          This access link isn’t valid
        </h1>
        <p className="text-[var(--color-text-muted)]">
          Check the link from your email, or contact us and we’ll sort it out.
        </p>
      </div>
    )
  }

  return (
    <ToolRunner
      token={token}
      slug={product.slug}
      productName={product.name}
      providers={product.byokProviders}
      fields={fields}
      estSeconds={product.estRunSeconds}
      runsPerPurchase={product.runsPerPurchase}
    />
  )
}
