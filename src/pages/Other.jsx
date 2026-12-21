import { useState } from 'react'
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
import Accordion from '../components/Accordion.jsx'
import { services, work, posts, roles, founders, values, process, faqs } from '../content.js'

export function PageHero({ label, title, intro, children }) {
  return (
    <section className="border-b border-ink/10 bg-sand/40 pb-16 pt-14 md:pb-20 md:pt-20">
      <Container>
        <SectionLabel>{label}</SectionLabel>
        <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,5.4vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.04em] text-balance">
          {title}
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
            Start a Conversation <ArrowUpRight className="h-4 w-4" />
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
        <Reveal>
          <H2 className="mt-5 max-w-3xl">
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
        title="Marketing built for real estate and mortgage."
        intro="Four ways we help property and lending teams earn trust and generate qualified leads. Each engagement is scoped to your market, your review process, and your goals."
      />
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 2) * 100}>
                <a href={`/services/${service.slug}/`} className="group block">
                  <div className="overflow-hidden rounded-3xl bg-sand">
                    <img
                      src={service.image}
                      alt={service.alt}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-6 flex items-start justify-between gap-4">
                    <h2 className="font-display text-2xl font-medium tracking-[-0.02em] md:text-3xl">
                      {service.title}
                    </h2>
                    <span className="mt-1 font-display text-sm text-muted">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                    {service.short}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
                    Explore service
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <div className="border-y border-ink/10 bg-sand/40">
        <ProcessStrip />
      </div>
      <PageCta />
    </>
  )
}

export function ServiceDetailPage({ slug }) {
  const service = services.find((item) => item.slug === slug)

  if (!service) return <NotFoundPage />

  return (
    <>
      <PageHero label="Services" title={service.title} intro={service.intro}>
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
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <div>
              <Reveal>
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
            </div>
          </div>
        </Container>
      </section>

      <div className="border-y border-ink/10 bg-sand/40">
        <ProcessStrip />
      </div>

      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <SectionLabel>FAQ</SectionLabel>
              <Reveal>
                <H2 className="mt-5 max-w-md">The questions we hear most.</H2>
              </Reveal>
            </div>
            <Reveal delay={100}>
              <Accordion items={faqs} />
            </Reveal>
          </div>
        </Container>
      </section>

      <PageCta />
    </>
  )
}

export function WorkPage() {
  return (
    <>
      <PageHero
        label="Work"
        title="Selected work with property and lending teams."
        intro="A small number of engagements, described honestly. Figures are illustrative until each client approves their own case study."
      />
      <section className="py-20 md:py-28">
        <Container>
          <div className="space-y-16 md:space-y-24">
            {work.map((project, index) => (
              <Reveal key={project.slug}>
                <a
                  href={`/work/${project.slug}/`}
                  className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
                >
                  <div
                    className={`overflow-hidden rounded-3xl bg-sand ${index % 2 ? 'lg:order-2' : ''}`}
                  >
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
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
      <PageHero label={`Work / ${project.client}`} title={project.title} intro={project.summary} />
      <section className="py-20 md:py-28">
        <Container>
          <Reveal>
            <div className="overflow-hidden rounded-3xl bg-sand">
              <img
                src={project.image}
                alt={project.alt}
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
        title="A small studio with a clear point of view."
        intro="Parallax is a strategy-led marketing and brand growth studio for real estate and mortgage companies. We are founder-led and small on purpose: the people you meet are the people doing the work."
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

          <div className="mt-16 grid gap-8 border-t border-ink/15 pt-10 sm:grid-cols-2">
            {founders.map((founder, index) => (
              <Reveal key={founder.name} delay={index * 80}>
                <p className="font-display text-2xl font-medium tracking-[-0.02em] md:text-3xl">
                  {founder.name}
                </p>
                <p className="mt-2 text-sm text-muted">{founder.role}</p>
              </Reveal>
            ))}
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

      <ProcessStrip />
      <PageCta />
    </>
  )
}

export function InsightsPage() {
  return (
    <>
      <PageHero
        label="Insights"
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
                    <img
                      src={post.image}
                      alt={post.alt}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] md:aspect-[3/2]"
                    />
                  </div>
                  <div>
                    <p className="flex flex-wrap items-center gap-3 text-xs text-muted">
                      <span className="rounded-full bg-sand px-3 py-1 font-medium text-ink/70">
                        {post.category}
                      </span>
                      <time dateTime={post.date}>{post.date}</time>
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
      <PageHero label={post.category} title={post.title} intro={post.excerpt}>
        <p className="mt-6 flex flex-wrap items-center gap-3 text-xs text-muted">
          <time dateTime={post.date}>{post.date}</time>
          <span aria-hidden="true">·</span>
          <span>{post.read}</span>
        </p>
      </PageHero>
      <article className="py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-2xl">
            <div className="overflow-hidden rounded-3xl bg-sand">
              <img src={post.image} alt={post.alt} className="aspect-[16/9] w-full object-cover" />
            </div>
            <div className="mt-10 space-y-5 text-sm leading-relaxed text-ink/80 md:text-base">
              {post.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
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
        title="Do your best work with people who care about the work."
        intro="We're a small, senior team. Fewer layers, more ownership, and enough room to think before we make."
      />
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <SectionLabel>Open roles</SectionLabel>
              <Reveal>
                <H2 className="mt-5 max-w-md">Two ways to join the studio.</H2>
              </Reveal>
            </div>
            <ul className="border-t border-ink/15">
              {roles.map((role) => (
                <li key={role.title}>
                  <a
                    href="/contact/"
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
      <PageCta />
    </>
  )
}

export function ContactPage() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    // shortcut: no backend yet; connect a form service before launch
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <>
      <PageHero
        label="Contact"
        title="Let's talk about what you're trying to move."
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
    </>
  )
}

export function NotFoundPage() {
  return (
    <>
      <PageHero
        label="404"
        title="That page moved out."
        intro="The page you were looking for isn't here. Try the services, work or contact pages."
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
