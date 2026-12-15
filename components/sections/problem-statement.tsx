import { Reveal } from '@/components/primitives/reveal'
import { Container } from '@/components/layout/container'

/** DTC "Studio" — a hard, split editorial layout: label rail left, prose right. */
function StudioProblem() {
  return (
    <section
      style={{ background: 'var(--color-bg-card-alt)', paddingBlock: 'var(--space-section-md)' }}
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[180px_1fr] lg:gap-16">
            <div className="flex flex-row items-start gap-4 lg:flex-col lg:gap-6">
              <span
                className="text-xs uppercase"
                style={{
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: 'var(--tracking-label)',
                  color: 'var(--color-text-muted)',
                }}
              >
                /// the problem
              </span>
              <span
                aria-hidden="true"
                className="hidden lg:block"
                style={{ width: 2, height: 64, background: 'var(--color-accent)' }}
              />
            </div>

            <div style={{ maxWidth: 'var(--measure)' }}>
              <h2
                className="mb-6"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--display-sm)',
                  fontWeight: 800,
                  letterSpacing: 'var(--tracking-display)',
                  lineHeight: 'var(--leading-tight)',
                  color: 'var(--color-text-primary)',
                }}
              >
                Two agencies, one mess.
              </h2>
              <p
                className="mb-8 text-lg leading-relaxed"
                style={{ color: 'var(--color-text-body)' }}
              >
                Your marketing agency makes traffic but can&apos;t touch the site. Your dev shop
                builds the site but never talks to the marketers. Three vendors, three Slack
                channels, zero coordination — and your ad spend lands on pages that don&apos;t
                convert.
              </p>

              <h3 className="mb-4">
                <span
                  className="relative inline-block"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--display-sm)',
                    fontWeight: 800,
                    letterSpacing: 'var(--tracking-display)',
                    lineHeight: 'var(--leading-tight)',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0"
                    style={{
                      bottom: 4,
                      height: 14,
                      background: 'var(--color-tertiary)',
                      zIndex: -1,
                    }}
                  />
                  We fixed this by being one team.
                </span>
              </h3>
              <p className="text-lg leading-relaxed" style={{ color: 'var(--color-text-body)' }}>
                When Nishant builds the page, Manu is already briefing the creative. When a campaign
                angle works, the landing page reflects it in days. The site and the growth motion
                are never out of sync.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

export function ProblemStatement() {
  return <StudioProblem />
}
