'use client'

import { Button } from '@/components/site/button'
import { Container, Headline, Label, Section } from '@/components/site/section'

type ErrorPageProps = {
  error: Error
  reset: () => void
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <Section depth={0} className="flex min-h-[70vh] items-center">
      <Container>
        <Label>Error</Label>
        <Headline as="h1" size="md" light="Something" bold="went wrong." />
        <p className="mt-8 max-w-[44ch] text-lg">
          That one is on us. Try again, or head back home.
        </p>
        {process.env.NODE_ENV === 'development' && (
          <p className="text-mute mt-4 max-w-[60ch] font-mono text-sm break-all">{error.message}</p>
        )}
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={reset}
            className="bg-aqua text-night rounded-[var(--radius-md)] px-5 py-3 text-sm font-semibold transition-colors hover:bg-[#a6dfe1]"
          >
            Try again
          </button>
          <Button href="/" variant="line">
            Go home
          </Button>
        </div>
      </Container>
    </Section>
  )
}
