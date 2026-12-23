import { useEffect, useState } from 'react'
import {
  Container,
  SectionLabel,
  H2,
  ButtonLink,
  ArrowUpRight,
  ArrowRight,
  Check,
} from '../components/Ui.jsx'
import Reveal from '../components/Reveal.jsx'
import SplitText from '../components/SplitText.jsx'
import Photo from '../components/Photo.jsx'
import { FaqSection } from '../components/Sections.jsx'
import {
  JourneyDiagram,
  MeasurementChain,
  ServiceMap,
  Timeline,
  TrustLadder,
} from '../components/Infographics.jsx'
import { services, work, posts, roles, values, process, engagements } from '../content/index.js'

const diagramCopy = {
  buyer: {
    label: 'The path',
    title: 'Where this work shows up.',
    text: 'A listing campaign is not one audience. The buyer, the seller, and the neighbor who will sell next year are all watching. Each stage below has a different job, and a different number that tells you whether it is working.',
  },
  borrower: {
    label: 'The path',
    title: 'Where this work shows up.',
    text: 'Borrowers do not move in a straight line. The job is to make each step easier than the last, and to hand off with enough context that the first call is useful.',
  },
  trust: {
    label: 'The layers',
    title: 'What people actually mean by trust.',
    text: 'Trust is not a tagline. It is what survives when someone compares you with two other options, on a bad day, with a deadline.',
  },
  measurement: {
    label: 'The chain',
    title: 'What we agree to measure.',
    text: 'If the report cannot answer the last question, it is not a report yet. We define each box with you before the first dollar is spent.',
  },
}

const formatDate = (value) =>
  new Date(`${value}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

export function PageHero({ label, title, intro, crumbs, children }) {
  return (
    <section className="border-b border-ink/10 bg-sand/40 pb-16 pt-14 md:pb-20 md:pt-20">
      <Container>
        {crumbs?.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-muted">
              {crumbs.map((crumb, index) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {crumb.href ? (
                    <a
                      href={crumb.href}
                      className="-my-2 inline-flex min-h-8 items-center py-2 transition-colors hover:text-ink"
                    >
                      {crumb.label}
                    </a>
                  ) : (
                    <span aria-current="page">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <SectionLabel>{label}</SectionLabel>
        <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,5.4vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.04em] text-balance">
          <SplitText load delay={100} text={title} />
        </h1>
        {intro && (
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted text-pretty md:text-base">
            {intro}
          </p>
        )}
        {children}
      </Container>
    </section>
  )
}

export function PageCta() {
  return (
    <section className="border-t border-ink/10 bg-ink py-16 text-cream md:py-20">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel tone="dark">Next step</SectionLabel>
            <p className="mt-4 max-w-2xl font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-medium leading-[1.05] tracking-[-0.03em] text-balance">
              Tell us what you&rsquo;re trying to move, and we&rsquo;ll tell you how we&rsquo;d
              approach it.
            </p>
          </div>
          <ButtonLink href="/contact/">
            Start a project <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}

function ProcessStrip() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionLabel>How we work</SectionLabel>
        <Reveal variant="none">
          <H2 split className="mt-5 max-w-3xl">
            A four-step framework designed to replace guesswork with progress.
          </H2>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-ink/15 bg-ink/15 sm:grid-cols-2">
          {process.map((step, index) => (
            <Reveal key={step.title} className="bg-cream">
              <div className="h-full p-7 md:p-9">
                <span className="font-display text-sm font-medium text-accent-strong">
                  0{index + 1}
                </span>
                <h3 className="mt-8 font-display text-2xl font-medium tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        title="Marketing built for real estate and mortgage."
        intro="Four ways we help property and lending teams earn trust and generate qualified leads. Each engagement is scoped to your market, your review process, and your goals."
      />
      <section className="py-20 md:py-28">
        <Container>
          <div className="flex flex-col gap-5 md:gap-8">
            {services.map((service, index) => (
              <div
                key={service.slug}
                className="stack-card sticky"
                style={{ top: `calc(5.5rem + ${index * 1.5}rem)` }}
              >
                <a
                  href={`/services/${service.slug}/`}
                  className="group grid overflow-hidden rounded-[1.75rem] border border-ink/10 bg-paper shadow-lift md:grid-cols-[1fr_1.05fr]"
                >
                  <div className="flex flex-col justify-between gap-8 p-6 md:p-10">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      <span>
                        {String(index + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                      </span>
                      <span className="text-accent-strong">{service.tags[0]}</span>
                    </div>
                    <div>
                      <h2 className="font-display text-[clamp(1.7rem,2.6vw,2.6rem)] font-medium leading-none tracking-[-0.03em]">
                        {service.title}
                      </h2>
                      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted md:text-base">
                        {service.short}
                      </p>
                      <span className="mt-7 inline-flex items-center gap-2 text-sm font-medium">
                        Explore service
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                  <div className="order-first overflow-hidden bg-sand md:order-last">
                    <Photo
                      src={service.image}
                      alt={service.alt}
                      widths={[600, 1100]}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      width="1100"
                      height="825"
                      className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] md:aspect-auto"
                    />
                  </div>
                </a>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20 md:pb-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-start lg:gap-16">
            <div>
              <SectionLabel>The whole picture</SectionLabel>
              <Reveal variant="none">
                <H2 split className="mt-5 max-w-md">One system, four ways in.</H2>
              </Reveal>
              <Reveal delay={80}>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-muted md:text-base">
                  Brand makes demand cheaper. Demand gives the brand something to prove. Media
                  tells you which part is working. We can run one layer or all of them.
                </p>
              </Reveal>
            </div>
            <Reveal delay={120}>
              <ServiceMap />
            </Reveal>
          </div>
        </Container>
      </section>

      <div className="border-y border-ink/10 bg-sand/40">
        <ProcessStrip />
      </div>

      <section className="py-20 md:py-28">
        <Container>
          <SectionLabel>Ways to work together</SectionLabel>
          <Reveal variant="none">
            <H2 split className="mt-5 max-w-2xl">Scoped to the move you&rsquo;re making.</H2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {engagements.map((engagement, index) => (
              <Reveal key={engagement.title} delay={index * 80}>
                <div className="h-full rounded-2xl border border-ink/15 p-6 md:p-8">
                  <span className="font-display text-sm text-accent-strong">
                    0{index + 1}
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em]">
                    {engagement.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{engagement.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted">
            Every engagement is scoped in writing before it starts.{' '}
            <a
              href="/contact/"
              className="text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
            >
              Tell us what you need
            </a>{' '}
            and we&rsquo;ll come back with a plan and a number.
          </p>
        </Container>
      </section>

      <PageCta />
    </>
  )
}

export function ServiceDetailPage({ slug }) {
  const service = services.find((item) => item.slug === slug)

  if (!service) return <NotFoundPage />

  const copy = diagramCopy[service.diagram] ?? diagramCopy.buyer

  return (
    <>
      <PageHero
        label="Services"
        title={service.title}
        intro={service.intro}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: service.title }]}
      >
        <Reveal delay={140}>
          <ul className="mt-8 flex flex-wrap gap-2">
            {service.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink/70"
              >
                {tag}
              </li>
            ))}
          </ul>
        </Reveal>
      </PageHero>

      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <SectionLabel>What this looks like</SectionLabel>
              <Reveal>
                <H2 className="mt-5 max-w-md">A focused plan, then careful execution.</H2>
              </Reveal>
              <Reveal delay={80}>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-muted md:text-base">
                  {service.short}
                </p>
              </Reveal>
              <Reveal delay={140}>
                <div className="mt-8 overflow-hidden rounded-3xl bg-sand">
                  <Photo
                    src={service.image}
                    alt={service.alt}
                    widths={[600, 1100]}
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    width="1100"
                    height="825"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <div>
              <Reveal>
                <h2 className="font-display text-2xl font-medium tracking-[-0.02em]">
                  Who it&rsquo;s for
                </h2>
              </Reveal>
              <ul className="mt-5 flex flex-wrap gap-2">
                {service.forWho.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink/70"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <Reveal className="mt-12">
                <h2 className="font-display text-2xl font-medium tracking-[-0.02em]">
                  What&rsquo;s included
                </h2>
              </Reveal>
              <ul className="mt-6 border-t border-ink/15">
                {service.includes.map((item, index) => (
                  <Reveal as="li" key={item} delay={index * 50}>
                    <div className="flex gap-3 border-b border-ink/15 py-4 text-sm text-ink/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </div>
                  </Reveal>
                ))}
              </ul>

              <Reveal>
                <h2 className="mt-12 font-display text-2xl font-medium tracking-[-0.02em]">
                  What you can expect
                </h2>
              </Reveal>
              <ul className="mt-6 space-y-4">
                {service.outcomes.map((outcome, index) => (
                  <Reveal as="li" key={outcome} delay={index * 60}>
                    <p className="text-sm leading-relaxed text-muted md:text-base">{outcome}</p>
                  </Reveal>
                ))}
              </ul>

              <Reveal>
                <h2 className="mt-12 font-display text-2xl font-medium tracking-[-0.02em]">
                  How we measure it
                </h2>
              </Reveal>
              <dl className="mt-6">
                {service.kpis.map((kpi) => (
                  <div key={kpi.label} className="border-t border-ink/15 py-4 last:border-b">
                    <dt className="font-display text-lg font-medium tracking-[-0.02em]">
                      {kpi.label}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted">{kpi.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
            <div>
              <SectionLabel>{copy.label}</SectionLabel>
              <Reveal>
                <H2 className="mt-5 max-w-md">{copy.title}</H2>
              </Reveal>
              <Reveal delay={80}>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-muted md:text-base">
                  {copy.text}
                </p>
              </Reveal>
            </div>
            <Reveal delay={120}>
              {service.diagram === 'buyer' && <JourneyDiagram variant="buyer" />}
              {service.diagram === 'borrower' && <JourneyDiagram variant="borrower" />}
              {service.diagram === 'trust' && <TrustLadder />}
              {service.diagram === 'measurement' && <MeasurementChain />}
            </Reveal>
          </div>
        </Container>
      </section>

      <div className="border-y border-ink/10 bg-sand/40">
        <ProcessStrip />
      </div>

      <FaqSection
        id="service-faq"
        title="The questions we hear most."
        intro={false}
        showContact={false}
        className="py-20 md:py-28"
      />

      <PageCta />
    </>
  )
}

export function WorkPage() {
  return (
    <>
      <PageHero
        label="Work"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Work' }]}
        title="Selected work with property and lending teams."
        intro="A small number of engagements, described honestly. Figures are illustrative until each client approves their own case study."
      />
      <section className="py-20 md:py-28">
        <Container>
          <div className="space-y-16 md:space-y-24">
            {work.map((project, index) => (
              <Reveal key={project.slug} variant="clip">
                <a
                  href={`/work/${project.slug}/`}
                  className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
                >
                  <div
                    className={`overflow-hidden rounded-3xl bg-sand ${index % 2 ? 'lg:order-2' : ''}`}
                  >
                    <Photo
                      src={project.image}
                      alt={project.alt}
                      widths={[600, 1200]}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      width="1200"
                      height="900"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className={index % 2 ? 'lg:order-1' : ''}>
                    <p className="flex items-center gap-3 text-sm text-muted">
                      <span className="font-display text-accent-strong">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{project.client}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.sector}</span>
                    </p>
                    <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                      {project.title}
                    </h2>
                    <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted md:text-base">
                      {project.summary}
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-6">
                      {project.results.map((result) => (
                        <li key={result.label}>
                          <p className="font-display text-2xl font-medium tracking-[-0.03em]">
                            {result.value}
                          </p>
                          <p className="mt-1 text-xs text-muted">{result.label}</p>
                        </li>
                      ))}
                    </ul>
                    <span className="mt-7 inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-sm font-medium transition-colors duration-200 group-hover:border-accent-strong group-hover:text-accent-strong">
                      Read the case study <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <PageCta />
    </>
  )
}

export function WorkDetailPage({ slug }) {
  const project = work.find((item) => item.slug === slug)
  if (!project) return <NotFoundPage />

  return (
    <>
      <PageHero
        label={`Work / ${project.client}`}
        title={project.title}
        intro={project.summary}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Work', href: '/work/' }, { label: project.client }]}
      />
      <section className="py-20 md:py-28">
        <Container>
          <Reveal>
            <div className="overflow-hidden rounded-3xl bg-sand">
              <Photo
                src={project.image}
                alt={project.alt}
                widths={[600, 1200]}
                sizes="(min-width: 1440px) 1344px, 100vw"
                width="1200"
                height="675"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </Reveal>

          <div className="mt-16 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="space-y-10">
              <div>
                <SectionLabel>Client</SectionLabel>
                <p className="mt-3 font-display text-xl font-medium">{project.client}</p>
                <p className="mt-1 text-sm text-muted">{project.sector}</p>
              </div>
              <div>
                <SectionLabel>Results</SectionLabel>
                <ul className="mt-4 space-y-4">
                  {project.results.map((result) => (
                    <li key={result.label} className="border-t border-ink/15 pt-4">
                      <p className="font-display text-3xl font-medium tracking-[-0.03em]">
                        {result.value}
                      </p>
                      <p className="mt-1 text-sm text-muted">{result.label}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="max-w-2xl space-y-10">
              <div>
                <h2 className="font-display text-2xl font-medium tracking-[-0.02em]">
                  The challenge
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                  {project.challenge}
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-medium tracking-[-0.02em]">
                  The approach
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                  {project.approach}
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-medium tracking-[-0.02em]">
                  What we did
                </h2>
                <ul className="mt-4 space-y-3">
                  {project.whatWeDid.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted md:text-base">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-2xl font-medium tracking-[-0.02em]">Timeline</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                  {project.timeline}
                </p>
              </div>
              <blockquote className="border-l-2 border-accent pl-5">
                <p className="font-display text-xl font-medium leading-snug tracking-[-0.02em]">
                  &ldquo;{project.lesson}&rdquo;
                </p>
                <footer className="mt-2 text-xs uppercase tracking-[0.12em] text-muted">
                  What we learned
                </footer>
              </blockquote>
              <p className="text-xs text-muted">
                Client details and figures are demo content for this template. Replace them with
                approved results before publishing.
              </p>
            </div>
          </div>
        </Container>
      </section>
      <PageCta />
    </>
  )
}

export function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
        title="A small studio with a clear point of view."
        intro="Parallax is a strategy-led marketing and brand growth studio for real estate and mortgage companies. We are small on purpose: the people you meet are the people doing the work."
      />
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <SectionLabel>Our story</SectionLabel>
              <Reveal>
                <H2 className="mt-5 max-w-md">Good marketing isn&rsquo;t louder. It&rsquo;s clearer.</H2>
              </Reveal>
            </div>
            <div className="space-y-5 text-sm leading-relaxed text-muted md:text-base">
              <p>
                We started Parallax because property and lending businesses deserve better than
                generic agency work. The stakes are high, the audience is skeptical, and the
                details matter.
              </p>
              <p>
                We work at the intersection of strategy, design, and performance: a clear position,
                a distinctive look, and campaigns we can measure. No layers, no handoffs to people
                you never met.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-ink/10 bg-sand/40 py-20 md:py-28">
        <Container>
          <SectionLabel>What we value</SectionLabel>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 80}>
                <div className="h-full rounded-2xl border border-ink/15 bg-cream p-6 md:p-8">
                  <span className="font-display text-sm text-accent-strong">0{index + 1}</span>
                  <h2 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em]">
                    {value.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
            <div>
              <SectionLabel>Working together</SectionLabel>
              <Reveal>
                <H2 className="mt-5 max-w-md">What the first engagement looks like.</H2>
              </Reveal>
              <Reveal delay={80}>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-muted md:text-base">
                  No mystery phase. You should always know what we are doing, what it costs, and
                  what would make us change the plan.
                </p>
              </Reveal>
            </div>
            <Reveal delay={120}>
              <Timeline
                label="A typical first eight weeks"
                caption="Projects vary. The sequence and the honesty about what we find do not."
                phases={[
                  {
                    period: 'Weeks 1-2',
                    title: 'Access and listening',
                    text: 'Accounts, data, sales calls, and the last year of reports. We look for the gap between what the team believes and what the numbers show.',
                  },
                  {
                    period: 'Weeks 3-4',
                    title: 'Position and plan',
                    text: 'One clear position, a channel priority, and a plan your team and review process can support.',
                  },
                  {
                    period: 'Weeks 5-8',
                    title: 'Build and launch',
                    text: 'Campaigns, creative, landing pages, and the reporting that tells us whether any of it worked.',
                  },
                  {
                    period: 'Ongoing',
                    title: 'Measure and adjust',
                    text: 'A monthly review of lead quality and pipeline, and a quarterly reset as rates, listings, and the market move.',
                  },
                ]}
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-t border-ink/10 py-20 md:py-28">
        <Container>
          <SectionLabel>Plain limits</SectionLabel>
          <Reveal>
            <H2 className="mt-5 max-w-2xl">What we don&rsquo;t do.</H2>
          </Reveal>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                title: 'Guarantee lead counts',
                text: 'We agree on a target and tell you the truth about it. Anyone who guarantees a number is guessing or hiding the conditions.',
              },
              {
                title: 'Replace your compliance team',
                text: 'We build for their review: disclosures intact, claims sourced, approval part of the plan.',
              },
              {
                title: 'Hide a number in a dashboard',
                text: 'Every report ends with a decision: keep, change, or stop.',
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <div className="border-t border-ink/15 pt-5">
                  <h3 className="font-display text-xl font-medium tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <PageCta />
    </>
  )
}

export function InsightsPage() {
  return (
    <>
      <PageHero
        label="Insights"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Insights' }]}
        title="Ideas for sharper property and lending marketing."
        intro="Short, practical notes from the studio. No trend reports, no ten-step frameworks."
      />
      <section className="py-20 md:py-28">
        <Container>
          <ul className="border-t border-ink/15">
            {posts.map((post, index) => (
              <Reveal as="li" key={post.slug} delay={index * 60}>
                <a
                  href={`/insights/${post.slug}/`}
                  className="group grid gap-5 border-b border-ink/15 py-8 md:grid-cols-[180px_1fr_auto] md:items-center md:gap-10 md:py-10"
                >
                  <div className="overflow-hidden rounded-2xl bg-sand">
                    <Photo
                      src={post.image}
                      alt={post.alt}
                      widths={[450, 900]}
                      sizes="(min-width: 768px) 180px, 100vw"
                      width="900"
                      height="675"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] md:aspect-[3/2]"
                    />
                  </div>
                  <div>
                    <p className="flex flex-wrap items-center gap-3 text-xs text-muted">
                      <span className="rounded-full bg-sand px-3 py-1 font-medium text-ink/70">
                        {post.category}
                      </span>
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      <span aria-hidden="true">·</span>
                      <span>{post.read}</span>
                    </p>
                    <h2 className="mt-3 font-display text-2xl font-medium leading-snug tracking-[-0.02em] md:text-3xl">
                      {post.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                      {post.excerpt}
                    </p>
                  </div>
                  <ArrowUpRight className="hidden h-5 w-5 text-ink/30 transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-strong md:block" />
                </a>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <PageCta />
    </>
  )
}

export function PostPage({ slug }) {
  const post = posts.find((item) => item.slug === slug)
  if (!post) return <NotFoundPage />

  return (
    <>
      <PageHero
        label={post.category}
        title={post.title}
        intro={post.excerpt}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Insights', href: '/insights/' }, { label: post.category }]}
      >
        <p className="mt-6 flex flex-wrap items-center gap-3 text-xs text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.read}</span>
        </p>
      </PageHero>
      <article className="py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-2xl">
            <div className="overflow-hidden rounded-3xl bg-sand">
              <Photo
                src={post.image}
                alt={post.alt}
                widths={[450, 900]}
                sizes="(min-width: 672px) 672px, 100vw"
                width="900"
                height="675"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            {post.takeaways?.length > 0 && (
              <aside className="mt-8 rounded-2xl border border-ink/15 bg-paper p-5 md:p-6">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent-strong">
                  The short version
                </p>
                <ul className="mt-4 space-y-2">
                  {post.takeaways.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-ink/80"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </aside>
            )}
            <div className="mt-10 space-y-5 text-sm leading-relaxed text-ink/80 md:text-base">
              {post.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-12 border-t border-ink/15 pt-8">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
                More notes
              </p>
              <ul className="mt-4 space-y-3">
                {posts
                  .filter((item) => item.slug !== post.slug)
                  .slice(0, 2)
                  .map((item) => (
                    <li key={item.slug}>
                      <a
                        href={`/insights/${item.slug}/`}
                        className="group flex items-baseline justify-between gap-4"
                      >
                        <span className="font-display text-lg font-medium transition-colors group-hover:text-accent-strong">
                          {item.title}
                        </span>
                        <span className="shrink-0 text-xs text-muted">{item.read}</span>
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
            <a
              href="/insights/"
              className="mt-10 inline-flex items-center gap-2 text-sm font-medium underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
            >
              All insights
            </a>
          </div>
        </Container>
      </article>
      <PageCta />
    </>
  )
}

export function CareersPage() {
  return (
    <>
      <PageHero
        label="Careers"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Careers' }]}
        title="Do your best work with people who care about the work."
        intro="We&rsquo;re a small, senior team. Fewer layers, more ownership, and enough room to think before we make."
      />
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <SectionLabel>Open roles</SectionLabel>
              <Reveal>
                <H2 className="mt-5 max-w-md">Three ways to join the studio.</H2>
              </Reveal>
            </div>
            <ul className="border-t border-ink/15">
              {roles.map((role) => (
                <li key={role.title}>
                  <a
                    href={`/contact/?role=${encodeURIComponent(role.title)}`}
                    className="group flex items-start justify-between gap-6 border-b border-ink/15 py-6 md:py-7"
                  >
                    <div>
                      <h2 className="font-display text-xl font-medium tracking-[-0.02em] md:text-2xl">
                        {role.title}
                      </h2>
                      <p className="mt-1 text-sm text-muted">{role.meta}</p>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{role.text}</p>
                    </div>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-ink/30 transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-strong" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <SectionLabel>Life here</SectionLabel>
              <Reveal>
                <H2 className="mt-5 max-w-md">Small team, real ownership.</H2>
              </Reveal>
            </div>
            <div className="space-y-5 text-sm leading-relaxed text-muted md:text-base">
              <Reveal>
                <p>
                  You would be one of a few people, working directly with clients in real estate
                  and mortgage. That means real ownership, a short line to decisions, and the
                  occasional unglamorous task.
                </p>
              </Reveal>
              <Reveal delay={80}>
                <p>
                  We write things down, review work honestly, and expect people to say when
                  something is not working. We are remote-friendly and serious about focus time.
                </p>
              </Reveal>
              <Reveal delay={160}>
                <p>
                  This is not for everyone. If you want a big team, a narrow task, or a polished
                  process for everything, it will feel small. If you want to see the whole
                  problem, it will feel big in the right way.
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-ink/10 py-20 md:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
            <div>
              <SectionLabel>How we hire</SectionLabel>
              <Reveal>
                <H2 className="mt-5 max-w-md">Four steps, no trick questions.</H2>
              </Reveal>
              <Reveal delay={80}>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-muted md:text-base">
                  We read every note. If the fit is not there, you will hear that from a person,
                  not a form letter.
                </p>
              </Reveal>
            </div>
            <Reveal delay={120}>
              <Timeline
                label="The hiring process"
                caption="Timelines are usually two to three weeks once the first conversation happens."
                phases={[
                  {
                    period: 'Step 1',
                    title: 'A look at your work',
                    text: 'Send a role, a link, or a short note about something you made and what you would change.',
                  },
                  {
                    period: 'Step 2',
                    title: 'A conversation',
                    text: 'Thirty minutes on the work, the studio, and what you want next. No trick questions.',
                  },
                  {
                    period: 'Step 3',
                    title: 'A working session',
                    text: 'A short exercise on a real kind of problem, reviewed together.',
                  },
                  {
                    period: 'Step 4',
                    title: 'An offer',
                    text: 'Clear scope, clear number, and a start date that respects your notice period.',
                  },
                ]}
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <PageCta />
    </>
  )
}

export function ContactPage() {
  const [sent, setSent] = useState(false)
  const [message, setMessage] = useState(() => {
    if (typeof window === 'undefined') return ''
    const role = new URLSearchParams(window.location.search).get('role')
    return role ? `I’m interested in the ${role} role.` : ''
  })

  // Query variants share one prerendered document, so the title is set here.
  useEffect(() => {
    const role = new URLSearchParams(window.location.search).get('role')
    if (role) document.title = `Contact - ${role} | PARALLAX`
  }, [])

  function handleSubmit(event) {
    event.preventDefault()
    // shortcut: no backend yet; connect a form service before launch
    setSent(true)
    setMessage('')
    event.currentTarget.reset()
  }

  return (
    <>
      <PageHero
        label="Contact"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        title="Let&rsquo;s talk about what you&rsquo;re trying to move."
        intro="Tell us about your market, your team, and the challenge. Direct contact details go live at launch; until then this form is the best way to reach us."
      />
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="space-y-8">
              <div>
                <SectionLabel>Studio</SectionLabel>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                  Email, phone, social profiles and our address will be published after launch.
                </p>
              </div>
              <div>
                <SectionLabel>Good fits</SectionLabel>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  <li>Real estate teams and brokerages</li>
                  <li>Mortgage lenders and bank mortgage departments</li>
                  <li>Loan officers and property developers</li>
                </ul>
              </div>
              <div>
                <SectionLabel>Response</SectionLabel>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                  We reply to inquiries within two business days.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="max-w-xl">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="text-sm font-medium">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    required
                    className="mt-2 w-full rounded-2xl border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-ink"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="mt-2 w-full rounded-2xl border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-ink"
                    placeholder="you@company.com"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="contact-company" className="text-sm font-medium">
                  Company <span className="font-normal text-muted">(optional)</span>
                </label>
                <input
                  id="contact-company"
                  name="company"
                  autoComplete="organization"
                  className="mt-2 w-full rounded-2xl border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-ink"
                  placeholder="Brokerage, lender or team"
                />
              </div>
              <div className="mt-4">
                <label htmlFor="contact-message" className="text-sm font-medium">
                  What are you working on?
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-ink/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-ink"
                  placeholder="A listing campaign, borrower leads, a brand refresh..."
                />
              </div>
              <button
                type="submit"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium leading-none text-ink transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-ink hover:text-cream"
              >
                Send inquiry <ArrowUpRight className="h-4 w-4" />
              </button>
              <p
                role="status"
                aria-live="polite"
                className={`mt-4 text-sm text-accent-strong ${sent ? '' : 'sr-only'}`}
              >
                {sent
                  ? 'Thanks. This demo form is not connected yet, so nothing was sent. Contact details go live at launch.'
                  : ''}
              </p>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                We use what you send only to reply. No lists, no resale.
              </p>
            </form>
          </div>
        </Container>
      </section>

      <section className="border-t border-ink/10 py-20 md:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
            <div>
              <SectionLabel>After you send</SectionLabel>
              <Reveal>
                <H2 className="mt-5 max-w-md">What happens next.</H2>
              </Reveal>
              <Reveal delay={80}>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-muted md:text-base">
                  No funnel, no sequence. A person reads what you send.
                </p>
              </Reveal>
            </div>
            <Reveal delay={120}>
              <Timeline
                label="Three steps"
                caption="If we are not the right fit, we will say so and point you somewhere better."
                phases={[
                  {
                    period: 'Within 2 business days',
                    title: 'A reply from a person',
                    text: 'We read it, ask one or two questions if we need to, and tell you whether we are the right fit.',
                  },
                  {
                    period: 'First call',
                    title: 'Thirty minutes',
                    text: 'Your market, your team, and what you have tried. No deck.',
                  },
                  {
                    period: 'After the call',
                    title: 'A short proposal',
                    text: 'Scope, timeline, and a number. Clear enough to say yes or no to.',
                  },
                ]}
              />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  )
}

const legalUpdated = 'December 22, 2026'

function LegalSection({ title, children }) {
  return (
    <section className="border-t border-ink/15 pt-8">
      <h2 className="font-display text-xl font-medium tracking-[-0.02em] md:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted md:text-base">{children}</div>
    </section>
  )
}

export function PrivacyPage() {
  return (
    <>
      <PageHero
        label="Legal"
        title="Privacy Policy"
        intro="What we collect through this site, why we collect it, and the choices you have."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
      />
      <section className="py-16 md:py-24">
        <Container>
          <div className="max-w-3xl space-y-8">
            <p className="text-xs text-muted">Last updated: {legalUpdated}</p>

            <LegalSection title="Who we are">
              <p>
                Parallax is a marketing and brand growth studio for real estate and mortgage
                companies. This policy covers the Parallax website and the forms on it. You can
                reach us through the <a className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink" href="/contact/">contact page</a>.
              </p>
            </LegalSection>

            <LegalSection title="What we collect">
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-medium text-ink">Contact form:</strong> your name, email
                  address, company (optional), and the message you write.
                </li>
                <li>
                  <strong className="font-medium text-ink">Newsletter:</strong> your email address
                  if you choose to subscribe.
                </li>
                <li>
                  <strong className="font-medium text-ink">Technical data:</strong> our hosting
                  provider may process standard server logs such as IP address, browser type, and
                  the pages requested, to deliver the site and keep it secure.
                </li>
              </ul>
              <p>We do not ask for payment details or sensitive personal information through this site.</p>
            </LegalSection>

            <LegalSection title="How we use it">
              <ul className="list-disc space-y-2 pl-5">
                <li>To reply to your inquiry and discuss a possible project.</li>
                <li>To send the newsletter you asked for, until you unsubscribe.</li>
                <li>To operate, secure, and improve the site.</li>
                <li>To meet legal obligations and enforce our terms.</li>
              </ul>
              <p>We do not sell your personal information, and we do not use it for advertising profiles.</p>
            </LegalSection>

            <LegalSection title="Cookies and analytics">
              <p>
                The site does not set advertising cookies. If we add privacy-friendly analytics,
                it will measure aggregate traffic without building individual profiles. Your
                browser settings let you block or delete cookies at any time.
              </p>
            </LegalSection>

            <LegalSection title="Who we share it with">
              <p>
                We share information only with service providers that help us run the site and
                communicate with you, such as our hosting and email providers, and only for those
                purposes. We may also disclose information if the law requires it or to protect
                our rights.
              </p>
            </LegalSection>

            <LegalSection title="How long we keep it">
              <p>
                Inquiries are kept for as long as needed to handle them and to maintain business
                records, then deleted. Newsletter addresses are kept until you unsubscribe. Server
                logs are kept for the hosting provider&rsquo;s normal retention period.
              </p>
            </LegalSection>

            <LegalSection title="Your choices">
              <p>
                You can ask us to access, correct, or delete the information you sent, or to stop
                contacting you, by writing through the contact page. You can unsubscribe from the
                newsletter with the link in any email. Depending on where you live, you may have
                additional rights under local privacy law, and we honor requests that apply.
              </p>
            </LegalSection>

            <LegalSection title="Security and transfers">
              <p>
                We use reasonable technical and organizational measures to protect what you send.
                No method of transmission over the internet is completely secure, so please do not
                send sensitive information through the site. Our providers may process data in
                other countries, with safeguards appropriate to the transfer.
              </p>
            </LegalSection>

            <LegalSection title="Children">
              <p>The site is intended for businesses and is not directed at children under 16.</p>
            </LegalSection>

            <LegalSection title="Changes">
              <p>
                We may update this policy as the site or our services change. The date above is
                always the current version.
              </p>
            </LegalSection>
          </div>
        </Container>
      </section>
    </>
  )
}

export function TermsPage() {
  return (
    <>
      <PageHero
        label="Legal"
        title="Terms & Conditions"
        intro="The terms for using this website, and how project work is agreed."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Terms & Conditions' }]}
      />
      <section className="py-16 md:py-24">
        <Container>
          <div className="max-w-3xl space-y-8">
            <p className="text-xs text-muted">Last updated: {legalUpdated}</p>

            <LegalSection title="Acceptance">
              <p>
                By using this website you agree to these terms. If you do not agree, please stop
                using the site.
              </p>
            </LegalSection>

            <LegalSection title="Use of the site">
              <p>
                You may read, share links to, and print pages for your own lawful purposes. You may
                not attempt to disrupt the site, gain unauthorized access, scrape it at a scale that
                harms it, or use it to break the law.
              </p>
            </LegalSection>

            <LegalSection title="Intellectual property">
              <p>
                The site content, design, text, and marks are owned by Parallax or its licensors
                and are protected by intellectual property law. Nothing here gives you a license
                beyond browsing the site. Client work shown in the portfolio remains subject to
                the agreements under which it was created.
              </p>
            </LegalSection>

            <LegalSection title="No professional advice">
              <p>
                Articles and pages on this site are general marketing information, not legal,
                financial, lending, or real estate advice. Mortgage and real estate activities
                are regulated, and you should rely on your own licensed professionals for a
                specific decision.
              </p>
            </LegalSection>

            <LegalSection title="Project engagements">
              <p>
                Any project is governed by a separate written agreement that sets out scope,
                fees, timelines, ownership, confidentiality, and termination. If these terms
                conflict with that agreement, the signed agreement controls.
              </p>
            </LegalSection>

            <LegalSection title="Third-party links">
              <p>
                The site may link to other websites. We do not control them and are not
                responsible for their content or practices.
              </p>
            </LegalSection>

            <LegalSection title="Disclaimers">
              <p>
                The site is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without
                warranties of any kind, express or implied, including fitness for a particular
                purpose. We do not warrant that it will be uninterrupted, error-free, or that any
                marketing result will follow from reading it.
              </p>
            </LegalSection>

            <LegalSection title="Limitation of liability">
              <p>
                To the fullest extent permitted by law, Parallax is not liable for indirect,
                incidental, special, or consequential damages, or for lost profits or data,
                arising from your use of the site. Our total liability relating to the site is
                limited to one hundred US dollars.
              </p>
            </LegalSection>

            <LegalSection title="Governing law">
              <p>
                These terms are governed by the laws applicable at the studio&rsquo;s principal
                place of business, without regard to conflict-of-law rules. Courts there have
                exclusive jurisdiction, unless local consumer law gives you another forum.
              </p>
            </LegalSection>

            <LegalSection title="Changes and contact">
              <p>
                We may update these terms; the date above shows the current version. Questions
                can be sent through the <a className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink" href="/contact/">contact page</a>.
              </p>
            </LegalSection>
          </div>
        </Container>
      </section>
    </>
  )
}

export function NotFoundPage() {
  return (
    <>
      <PageHero
        label="404"
        title="That page moved out."
        intro="The page you were looking for isn&rsquo;t here. Try the services, work or contact pages."
      />
      <section className="py-20 md:py-28">
        <Container>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/">Back to home</ButtonLink>
            <ButtonLink href="/services/" variant="outline">
              Explore services
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  )
}
