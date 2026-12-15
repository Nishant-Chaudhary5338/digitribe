import { brandOg, OG_SIZE } from '@/lib/seo/brand-og'
import { services } from '@/lib/data/services'

export const size = OG_SIZE
export const contentType = 'image/png'

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = services.find((x) => x.slug === slug)
  if (!s) return brandOg({ eyebrow: 'Services', light: 'What we', bold: 'do.' })
  const price = s.ceilingPriceUsd
    ? `$${s.startingPriceUsd.toLocaleString('en-US')} to $${s.ceilingPriceUsd.toLocaleString('en-US')}`
    : `from $${s.startingPriceUsd.toLocaleString('en-US')}`
  return brandOg({
    eyebrow: `Service · ${s.timeline}`,
    light: s.name,
    bold: `${price}${s.recurring ? ' a month' : ''}`,
  })
}
