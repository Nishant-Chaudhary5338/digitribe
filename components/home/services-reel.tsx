import Link from 'next/link'
import { Reel } from '@/components/scene/reel'
import { Container } from '@/components/site/section'
import { SERVICE_CARDS } from '@/lib/content/home'

/** Deep water: every service on a spinning reel, each card linking to its page. */
export function ServicesReel() {
  const frames = SERVICE_CARDS.map((s) => ({
    label: s.label,
    href: s.href,
    card: { line: s.line, meta: s.meta },
  }))
  return (
    <section
      aria-label="Services"
      className="dive-deep relative py-[var(--space-section)] text-white"
    >
      <Container>
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-5 font-mono text-xs tracking-[0.06em] text-white/80 uppercase">
              Everything we do
            </p>
            <h2 className="text-[length:var(--display-md)] leading-[0.95] tracking-[-0.05em] text-white">
              <span className="block font-normal">Pick one service,</span>
              <span className="block font-bold">or the whole stack.</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 border-b-[1.5px] border-current pb-0.5 text-sm font-semibold transition-[gap] hover:gap-3"
          >
            All services and prices <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="mt-12">
          <Reel frames={frames} hint="Drag the reel, or click a service" />
        </div>
      </Container>
    </section>
  )
}
