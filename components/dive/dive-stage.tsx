import Link from 'next/link'
import { Container } from '@/components/site/section'
import type { DiveStage as StageData } from '@/lib/content/home'

/** Three glow colours per stage; they cross-fade first to last as the stage scrolls through. */
const GLOWS: Record<string, [string, string, string]> = {
  build: ['#22c7cc', '#ff6a45', '#6a5cff'],
  grow: ['#ff6a45', '#ffc24a', '#22c7cc'],
  ai: ['#6a5cff', '#5fe0e4', '#ff6a45'],
}

/** One full-screen stage of the Dive, set in the hero's type, over its own drifting colour glows. */
export function DiveStage({ s }: { s: StageData }) {
  const [g1, g2, g3] = GLOWS[s.key] ?? GLOWS.build!
  return (
    <section
      data-stage
      aria-label={s.label}
      className="relative flex min-h-[110svh] items-center overflow-hidden"
      style={{ '--g1': g1, '--g2': g2, '--g3': g3 } as React.CSSProperties}
    >
      <div aria-hidden="true" className="stage-glow" />
      <Container className="relative">
        <div data-reveal className="max-w-[1000px]">
          <p className="mb-6 font-mono text-xs tracking-[0.06em] text-white/80 uppercase">
            {s.label}
          </p>
          <h2 className="text-[clamp(2.9rem,7.6vw,8rem)] leading-[0.88] tracking-[-0.045em] text-balance text-white">
            <span className="block font-normal">{s.light}</span>
            <span className="block font-extrabold">
              {s.bold.replace(/\.$/, '')}
              <span className="text-[var(--g2)]">.</span>
            </span>
          </h2>
          <p className="mt-8 max-w-[46ch] text-lg text-white/88">{s.body}</p>
          {s.link ? (
            <Link
              href={s.link.href}
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur-sm transition-[gap,background-color] hover:gap-4 hover:bg-white/20"
            >
              {s.link.label} <span aria-hidden="true">→</span>
            </Link>
          ) : null}
        </div>
      </Container>
    </section>
  )
}
