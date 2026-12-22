import { useId } from 'react'
import { founders, faqs } from '../content/index.js'
import { Container, SectionLabel, H2, ButtonLink } from './Ui.jsx'
import Reveal from './Reveal.jsx'
import Accordion from './Accordion.jsx'

export function FoundersList({ className = '' }) {
  return (
    <div className={`grid gap-8 border-t border-ink/15 pt-8 sm:grid-cols-2 ${className}`}>
      {founders.map((founder, index) => (
        <Reveal key={founder.name} delay={index * 80}>
          <p className="font-display text-2xl font-medium tracking-[-0.02em] md:text-3xl">
            {founder.name}
          </p>
          <p className="mt-2 text-sm text-muted">{founder.role}</p>
        </Reveal>
      ))}
    </div>
  )
}

export function FaqSection({
  id = 'faq',
  className = 'border-y border-ink/10 bg-sand/40 py-20 md:py-28',
  title = 'Frequently asked questions.',
  intro = 'Can\u2019t find what you\u2019re looking for? Ask us directly and we\u2019ll get back to you.',
  showContact = true,
}) {
  const titleId = useId()

  return (
    <section id={id} aria-labelledby={titleId} className={className}>
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionLabel>FAQ</SectionLabel>
            <Reveal>
              <H2 id={titleId} className="mt-5 max-w-md">
                {title}
              </H2>
            </Reveal>
            {intro && (
              <Reveal delay={80}>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted md:text-base">
                  {intro}
                </p>
              </Reveal>
            )}
            {showContact && (
              <Reveal delay={160}>
                <ButtonLink href="/contact/" variant="outline" className="mt-8">
                  Contact Us
                </ButtonLink>
              </Reveal>
            )}
          </div>

          <Reveal delay={100}>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
