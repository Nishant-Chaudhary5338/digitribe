import type { Service } from '@/lib/data/services'
import type { Package } from '@/lib/data/packages'
import { SERVICE_EXTRAS } from '@/lib/content/services'

const usd = (n: number): string => `$${n.toLocaleString('en-US')}`

export function timelineText(timeline: string): string {
  if (timeline.startsWith('Ongoing')) return '3-month minimum'
  return timeline.replace(/(\d)–(\d)/g, '$1 to $2')
}

export function priceText(s: Service): string {
  if (s.recurring) {
    return s.ceilingPriceUsd
      ? `${usd(s.startingPriceUsd)} to ${usd(s.ceilingPriceUsd)} a month`
      : `from ${usd(s.startingPriceUsd)} a month`
  }
  if (s.ceilingPriceUsd) return `${usd(s.startingPriceUsd)} to ${usd(s.ceilingPriceUsd)}`
  return SERVICE_EXTRAS[s.slug]?.fixedPrice ? usd(s.startingPriceUsd) : `from ${usd(s.startingPriceUsd)}`
}

export function packagePrice(p: Package): string {
  return `${usd(p.priceUsd)}${p.perMonth ? ' a month' : ''}`
}
