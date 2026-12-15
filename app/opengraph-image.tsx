import { brandOg, OG_SIZE } from '@/lib/seo/brand-og'

export const alt = 'Digitribe: websites, stores and growth for brands that sell online'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function OgImage() {
  return brandOg({
    eyebrow: 'Design, build and growth studio',
    light: 'Built to sell.',
    bold: 'Made to grow.',
  })
}
