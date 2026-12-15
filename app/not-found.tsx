import { Button } from '@/components/site/button'
import { Container, Headline, Label, Section } from '@/components/site/section'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <Section depth={0} className="flex min-h-[70vh] items-center">
      <Container>
        <Label>404</Label>
        <Headline as="h1" size="lg" light="You've drifted" bold="off course." />
        <p className="mt-8 max-w-[44ch] text-lg">
          This page doesn&apos;t exist, or it moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <Button href="/">Go home</Button>
          <Button href="/#work" variant="line">
            See our work
          </Button>
          <Button href="/audit" variant="line">
            Book a free audit
          </Button>
        </div>
      </Container>
    </Section>
  )
}
