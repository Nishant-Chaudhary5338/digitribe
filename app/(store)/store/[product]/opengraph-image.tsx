import { brandOg, OG_SIZE } from '@/lib/seo/brand-og'
import { getProduct, PRODUCT_REGISTRY } from '../../../../lib/store/products'
import { SEGMENT_LABELS } from '../../../../lib/store/seo'

export const alt = 'Digitribe Store tool'
export const size = OG_SIZE
export const contentType = 'image/png'

export function generateStaticParams() {
  return PRODUCT_REGISTRY.filter((p) => p.status !== 'draft' && p.slug !== 'hello-store').map(
    (p) => ({
      product: p.slug,
    })
  )
}

export default async function Image({ params }: { params: Promise<{ product: string }> }) {
  const { product } = await params
  const p = getProduct(product)
  return brandOg({
    eyebrow: p ? `Store · ${SEGMENT_LABELS[p.segment]} · coming soon` : 'Store · coming soon',
    light: p?.name ?? 'Tools that hand you',
    bold: p ? `$${p.priceUSD}, pay once` : 'a finished report.',
    foot: 'digitribe.world/store',
  })
}
