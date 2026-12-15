import { Container, Label, Section } from '@/components/site/section'

export type TocItem = { id: string; title: string }

export function LegalLayout({
  title,
  updated,
  toc,
  children,
}: {
  title: string
  updated: string
  toc: TocItem[]
  children: React.ReactNode
}) {
  return (
    <Section depth={0} className="pt-12 pb-20 lg:pt-20">
      <Container>
        <header className="max-w-[860px]">
          <Label>Legal</Label>
          <h1 className="text-[length:var(--display-sm)] leading-[var(--leading-display)] font-bold tracking-[var(--tracking-display)]">
            {title}
          </h1>
          <p className="text-mute mt-4 text-sm">Last updated: {updated}</p>
        </header>
        <div className="mt-14 grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20">
          <nav aria-label="Contents" className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-mute mb-4 font-mono text-xs tracking-[0.06em] uppercase">Contents</p>
            <ol className="border-line space-y-1 border-l text-sm">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-body hover:text-ink hover:border-aqua-text -ml-px block border-l border-transparent py-1.5 pl-4"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="text-body max-w-[68ch] space-y-12 text-lg leading-[1.7]">{children}</div>
        </div>
      </Container>
    </Section>
  )
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="text-ink mb-4 text-2xl font-bold tracking-[-0.025em]">{title}</h2>
      <div className="[&_li]:marker:text-aqua-text [&_a]:text-aqua-text [&_strong]:text-ink space-y-4 [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
        {children}
      </div>
    </section>
  )
}
