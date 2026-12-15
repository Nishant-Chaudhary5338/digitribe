import { AgentNetwork } from '@/components/scene/agent-network'
import { Button } from '@/components/site/button'
import { Container, Headline, Label, Section } from '@/components/site/section'
import { AI_USES, STEPS } from '@/lib/content/home'

export function HomeAI() {
  return (
    <Section depth={4} label="AI and automation" className="overflow-hidden">
      <AgentNetwork />
      <Container className="relative">
        <div data-reveal className="max-w-[560px]">
          <Label>AI and automation</Label>
          <Headline light="AI, where it" bold="actually helps." />
          <p className="mt-6 text-lg">
            We build AI that does real work for your business, and we make sure AI assistants can
            find you.
          </p>
          <ul className="mt-8 space-y-3">
            {AI_USES.map((u) => (
              <li key={u} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="bg-aqua mt-2.5 size-1.5 flex-none rounded-full"
                />
                <span>{u}</span>
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <Button href="/services#ai">See AI services</Button>
          </div>
        </div>
      </Container>
    </Section>
  )
}

export function HomeProcess() {
  return (
    <Section depth={5} label="How we work">
      <Container>
        <div data-reveal>
          <Label>How we work</Label>
          <Headline light="How a project" bold="comes together." />
        </div>
        <ol className="relative mt-16 grid gap-10 md:grid-cols-4">
          <span
            aria-hidden="true"
            className="absolute top-3 right-0 left-0 hidden h-px bg-white/15 md:block"
          />
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              className="relative"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <span className="border-aqua text-aqua relative grid size-6 place-items-center rounded-full border bg-[var(--depth-5)] font-mono text-[11px]">
                {i + 1}
              </span>
              <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  )
}
