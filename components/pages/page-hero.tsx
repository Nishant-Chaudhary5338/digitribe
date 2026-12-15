import { Container, Headline, Label, Section, type Depth } from '@/components/site/section'

export function PageHero({
  label,
  light,
  bold,
  body,
  depth = 0,
  children,
}: {
  label: string
  light: string
  bold: string
  body?: string
  depth?: Depth
  children?: React.ReactNode
}) {
  return (
    <Section depth={depth} className="pt-12 pb-16 lg:pt-20 lg:pb-24">
      <Container>
        <div data-reveal className="max-w-[860px]">
          <Label>{label}</Label>
          <Headline as="h1" size="md" light={light} bold={bold} />
          {body ? <p className="mt-8 max-w-[54ch] text-lg">{body}</p> : null}
          {children}
        </div>
      </Container>
    </Section>
  )
}
