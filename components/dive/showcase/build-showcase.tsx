import { BrowserFrame } from './browser-frame'
import { StoreScreen, WebsiteScreen } from './screens'

const PHASES = [
  { label: 'Online stores', url: 'your-store.com', Screen: StoreScreen },
  { label: 'Websites', url: 'your-brand.com', Screen: WebsiteScreen },
]

/**
 * The right side of the Build stage: one screen per phase, cross-fading as the water changes
 * shade. --pN (phase weights) and --fN (progress fills) come from DiveColor.
 */
export function BuildShowcase() {
  return (
    <div className="relative">
      <div className="relative aspect-[16/11.4]">
        {PHASES.map(({ url, Screen }, i) => (
          <div
            key={url}
            aria-hidden={i > 0}
            className="absolute inset-0 will-change-transform"
            style={{
              opacity: `var(--p${i + 1}, ${i === 0 ? 1 : 0})`,
              transform: `translateY(calc((1 - var(--p${i + 1}, ${i === 0 ? 1 : 0})) * 28px)) scale(calc(0.965 + var(--p${i + 1}, ${i === 0 ? 1 : 0}) * 0.035))`,
            }}
          >
            <BrowserFrame url={url}>
              <Screen />
            </BrowserFrame>
          </div>
        ))}
      </div>
      <ol className="mt-8 grid grid-cols-2 gap-6" aria-label="What we build">
        {PHASES.map(({ label }, i) => (
          <li
            key={label}
            className="text-sm font-medium text-[var(--aqua-text)]"
            style={{ opacity: `calc(0.45 + var(--p${i + 1}, ${i === 0 ? 1 : 0}) * 0.55)` }}
          >
            <span className="block h-px overflow-hidden bg-[color-mix(in_oklab,var(--aqua-text)_25%,transparent)]">
              <span
                className="block h-full origin-left bg-[var(--aqua-text)]"
                style={{ transform: `scaleX(var(--f${i + 1}, 0))` }}
              />
            </span>
            <span className="mt-3 block">{label}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
