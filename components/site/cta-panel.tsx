import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from './section'
import { Tilt } from './tilt'
import { GRAIN } from '@/components/dive/grain'
import { AUDIT_HREF } from '@/lib/content/nav'

/** A faint scatter of stars, drawn in CSS so the panel stays light. */
const STARS =
  'radial-gradient(1px 1px at 12% 22%, rgba(255,255,255,0.7), transparent 60%), radial-gradient(1px 1px at 34% 68%, rgba(255,255,255,0.5), transparent 60%), radial-gradient(1.5px 1.5px at 58% 30%, rgba(255,255,255,0.65), transparent 60%), radial-gradient(1px 1px at 76% 74%, rgba(255,255,255,0.5), transparent 60%), radial-gradient(1px 1px at 88% 18%, rgba(255,255,255,0.6), transparent 60%), radial-gradient(1px 1px at 22% 86%, rgba(255,255,255,0.45), transparent 60%), radial-gradient(1.5px 1.5px at 66% 52%, rgba(255,255,255,0.4), transparent 60%)'

/**
 * The closing call to action, shared by every page that ends on one: a deep aqua panel with
 * soft aqua and coral light, a big headline, one line and one clear next step.
 */
export function CtaPanel({
  light,
  bold,
  line,
  note,
  label = 'Next step',
}: {
  light: string
  bold: string
  line: string
  note?: string
  label?: string
}) {
  return (
    <section aria-label={label} className="py-[var(--space-section)]">
      <Container>
        <Tilt max={2.5} className="rounded-[2rem]">
          <div
            data-reveal
            className="relative overflow-hidden rounded-[2rem] bg-[#0c3436] px-8 py-16 text-white shadow-[0_40px_80px_-40px_rgba(12,52,54,0.6)] sm:px-14 sm:py-20 lg:px-20 lg:py-24"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,rgba(133,206,209,0.45),transparent_60%),radial-gradient(50%_70%_at_0%_100%,rgba(255,122,89,0.28),transparent_60%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ backgroundImage: STARS }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay"
              style={{ backgroundImage: GRAIN }}
            />
            <div className="relative">
              <p className="font-mono text-xs tracking-[0.08em] text-[#85ced1] uppercase">
                {label}
              </p>
              <h2 className="mt-6 max-w-[16ch] text-[clamp(2.75rem,6.4vw,6rem)] leading-[0.9] tracking-[-0.045em] text-balance text-white">
                <span className="block font-normal">{light}</span>
                <span className="block font-extrabold">
                  {bold.replace(/\.$/, '')}
                  <span className="text-[#ff7a59]">.</span>
                </span>
              </h2>
              <p className="mt-8 max-w-[44ch] text-lg text-white/85 sm:text-xl">{line}</p>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link
                  href={AUDIT_HREF}
                  className="press inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#0c3436] transition-[gap,background-color] hover:gap-4 hover:bg-[#e8f7f7]"
                >
                  Book my free audit <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="text-sm font-semibold text-white underline-offset-4 hover:underline"
                >
                  Or send a project brief
                </Link>
              </div>
              {note ? <p className="mt-8 text-sm text-white/65">{note}</p> : null}
            </div>
          </div>
        </Tilt>
      </Container>
    </section>
  )
}
