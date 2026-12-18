import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Reveal from './components/Reveal.jsx'
import Marquee from './components/Marquee.jsx'
import Accordion from './components/Accordion.jsx'
import {
  Container,
  SectionLabel,
  H2,
  ButtonLink,
  ArrowUpRight,
  ArrowRight,
  Check,
} from './components/Ui.jsx'
import {
  images,
  stats,
  marqueeItems,
  clients,
  process,
  values,
  offers,
  work,
  testimonials,
  plans,
  faqs,
  posts,
} from './content.js'

function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink">
      <img
        src={images.hero}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-ink/55" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/10" />

      <Container className="flex min-h-[calc(100svh-4rem)] flex-col justify-end pb-12 pt-28 text-cream md:min-h-[calc(100svh-5rem)] md:pb-16 md:pt-32">
        <Reveal>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-cream/75">
            <span className="font-medium uppercase tracking-[0.12em] text-cream">PARALLAX</span>
            <span aria-hidden="true" className="h-px w-8 bg-cream/40" />
            <span>Strategy. Creativity. Momentum.</span>
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h1
            id="hero-title"
            className="mt-6 max-w-5xl font-display text-[clamp(2.9rem,7vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.045em]"
          >
            Make Your Next Move Your Best One.
          </h1>
        </Reveal>

        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal delay={160}>
            <p className="max-w-xl text-sm leading-relaxed text-cream/80 md:text-base">
              parallax brings brand strategy, distinctive design, and performance-focused
              marketing together to help your business stand out, reach the right people, and grow
              with purpose.
            </p>
          </Reveal>
          <Reveal delay={240} className="flex flex-wrap gap-3">
            <ButtonLink href="#contact">
              Start Your Project <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="#work" variant="outlineLight">
              Explore Our Work
            </ButtonLink>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

function Snapshot() {
  return (
    <section id="snapshot" aria-labelledby="snapshot-title" className="pt-20 md:pt-28">
      <Container>
        <SectionLabel>Agency Snapshot</SectionLabel>
        <Reveal>
          <H2 id="snapshot-title" className="mt-5 max-w-4xl">
            Clear thinking. Bold creative. Marketing built to move business forward.
          </H2>
        </Reveal>

        <div className="mt-12 grid gap-8 border-t border-ink/15 pt-8 sm:grid-cols-3 md:mt-16">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 80}>
              <p className="font-display text-5xl font-medium tracking-[-0.04em] md:text-6xl">
                {stat.value}
              </p>
              <p className="mt-2 max-w-[18ch] text-sm text-muted">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </Container>

      <Marquee
        items={marqueeItems}
        className="mt-16 border-y border-ink/15 py-5 md:mt-20 md:py-6"
      />
    </section>
  )
}

function Approach() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <SectionLabel>Our Approach</SectionLabel>
            <Reveal>
              <H2 id="about-title" className="mt-5 max-w-xl">
                Good marketing isn&rsquo;t louder. It&rsquo;s clearer.
              </H2>
            </Reveal>
            <Reveal delay={80}>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted md:text-base">
                We don&rsquo;t believe in one-size-fits-all campaigns. We get to the heart of your
                business, find the opportunity others overlook, and turn insight into a focused
                plan&mdash;then bring that plan to life with creative that connects and performance
                we can measure.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <ButtonLink href="#values" variant="outline" className="mt-8">
                Meet parallax <ArrowUpRight className="h-4 w-4" />
              </ButtonLink>
            </Reveal>
          </div>

          <div>
            <Reveal className="relative aspect-[5/6]">
              <div className="absolute right-0 top-0 w-[74%] overflow-hidden rounded-[2rem]">
                <img
                  src={images.approachA}
                  alt="A strategist pinning printed research to a studio wall"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute bottom-0 left-0 w-[60%] overflow-hidden rounded-[1.5rem] border-[6px] border-cream shadow-lift">
                <img
                  src={images.approachB}
                  alt="A bright studio interior with framed artwork and objects on display"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-4 text-right text-xs text-muted">
                Insight, strategy, and creative&mdash;planned together from day one.
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Clients() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-title"
      className="border-y border-ink/10 bg-sand/50 py-16 md:py-20"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <SectionLabel>Our Clients</SectionLabel>
            <Reveal>
              <h2
                id="clients-title"
                className="mt-4 max-w-md font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl"
              >
                Built for brands ready to move forward.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={80}>
            <p className="max-w-2xl text-sm leading-relaxed text-muted md:text-base">
              We partner with ambitious teams across ecommerce, professional services, lifestyle,
              technology, and local businesses&mdash;bringing clarity to their message and purpose
              to every campaign.
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 grid grid-cols-2 items-center gap-x-6 gap-y-8 border-t border-ink/15 pt-8 sm:grid-cols-3 lg:grid-cols-5">
          {clients.map((client, index) => (
            <Reveal as="li" key={client.name} delay={index * 60}>
              <span
                className={`${client.className} text-ink/70 transition-colors duration-300 hover:text-ink`}
              >
                {client.name}
              </span>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="py-20 md:py-28">
      <Container>
        <SectionLabel>Our Process</SectionLabel>
        <Reveal>
          <H2 id="process-title" className="mt-5 max-w-4xl">
            A practical four-step framework designed to replace guesswork with progress.
          </H2>
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-ink/15 bg-ink/15 sm:grid-cols-2 md:mt-16">
          {process.map((step, index) => (
            <Reveal key={step.title} delay={(index % 2) * 80} className="bg-cream">
              <div className="group h-full p-7 transition-colors duration-300 hover:bg-sand/60 md:p-10">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-sm font-medium text-accent-strong">
                    0{index + 1}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-ink/30 transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-strong" />
                </div>
                <h3 className="mt-10 font-display text-2xl font-medium tracking-[-0.02em]">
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

function Values() {
  return (
    <section id="values" aria-labelledby="values-title" className="bg-ink py-20 text-cream md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionLabel tone="dark">Our Values</SectionLabel>
            <Reveal>
              <H2 id="values-title" className="mt-5 max-w-md">
                Bold thinking, grounded in purpose.
              </H2>
            </Reveal>
            <Reveal delay={80}>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/65 md:text-base">
                The principles that shape how we work with every client, on every project.
              </p>
            </Reveal>
          </div>

          <div className="grid gap-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 80}>
                <div className="rounded-2xl border border-cream/15 p-6 transition-colors duration-300 hover:bg-cream/5 md:p-8">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-sm text-accent">0{index + 1}</span>
                    <h3 className="font-display text-2xl font-medium tracking-[-0.02em]">
                      {value.title}
                    </h3>
                  </div>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/65">
                    {value.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

function Offers() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-20 md:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionLabel>What We Offer</SectionLabel>
            <Reveal>
              <H2 id="services-title" className="mt-5 max-w-3xl">
                Everything your brand needs to move from potential to progress.
              </H2>
            </Reveal>
          </div>
          <Reveal delay={100}>
            <ButtonLink href="#services" variant="outline">
              Explore All Services <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 md:mt-16 md:grid-cols-2">
          {offers.map((offer, index) => (
            <Reveal key={offer.title} delay={(index % 2) * 100}>
              <a href="#contact" className="group block">
                <div className="overflow-hidden rounded-3xl bg-sand">
                  <img
                    src={offer.image}
                    alt={offer.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-6 flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl font-medium tracking-[-0.02em] md:text-3xl">
                    {offer.title}
                  </h3>
                  <span className="mt-1 font-display text-sm text-muted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{offer.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {offer.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink/70"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
                  Start a project
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="border-y border-ink/10 bg-sand/40 py-20 md:py-28"
    >
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionLabel>Selected Work</SectionLabel>
            <Reveal>
              <H2 id="work-title" className="mt-5">
                Work that moves business forward.
              </H2>
            </Reveal>
            <Reveal delay={80}>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted md:text-base">
                A closer look at how thoughtful strategy and well-executed creative can help brands
                solve real challenges.
              </p>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <ButtonLink href="#work" variant="outline">
              View All Work <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-14 space-y-16 md:mt-20 md:space-y-24">
          {work.map((project, index) => {
            const reversed = index % 2 === 1
            return (
              <Reveal key={project.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div
                  className={`group overflow-hidden rounded-3xl bg-sand ${
                    reversed ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className={reversed ? 'lg:order-1' : ''}>
                  <p className="flex items-center gap-3 text-sm text-muted">
                    <span className="font-display text-accent-strong">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{project.client}</span>
                  </p>
                  <h3 className="mt-4 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl lg:text-5xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted md:text-base">
                    {project.text}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink/70"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="mt-7 inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-sm font-medium transition-colors duration-200 hover:border-accent-strong hover:text-accent-strong"
                  >
                    View Case Study <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="py-20 md:py-28">
      <Container>
        <SectionLabel>Client Feedback</SectionLabel>
        <Reveal>
          <H2 id="testimonials-title" className="mt-5 max-w-3xl">
            In their words, from day one to delivery.
          </H2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 100}>
              <figure className="flex h-full flex-col justify-between rounded-3xl border border-ink/12 bg-paper p-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift md:p-10">
                <blockquote className="font-display text-xl font-medium leading-snug tracking-[-0.02em] md:text-2xl">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={`Portrait of ${item.name}`}
                    loading="lazy"
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-sm text-muted">{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="py-20 md:py-28">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Pricing</SectionLabel>
          <Reveal>
            <H2 id="pricing-title" className="mt-5">
              Simple, Transparent Pricing
            </H2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
              A starting point for every stage of growth. Choose the level of support that fits your
              goals, and we&rsquo;ll shape the details around your needs.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid items-start gap-6 md:mt-16 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 80}>
              <article
                className={`relative flex h-full flex-col rounded-3xl p-7 md:p-9 ${
                  plan.featured
                    ? 'bg-ink text-cream shadow-lift'
                    : 'border border-ink/15 bg-paper'
                }`}
              >
                {plan.featured && (
                  <span className="absolute right-6 top-6 rounded-full bg-accent px-3 py-1 text-xs font-medium text-ink">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-xl font-medium">{plan.name}</h3>
                <div className="mt-6 flex flex-wrap items-baseline gap-2">
                  <span className="font-display text-4xl font-medium tracking-[-0.04em] md:text-5xl">
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ${plan.featured ? 'text-cream/60' : 'text-muted'}`}
                  >
                    {plan.unit}
                  </span>
                </div>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    plan.featured ? 'text-cream/65' : 'text-muted'
                  }`}
                >
                  {plan.blurb}
                </p>
                <ul
                  className={`mt-7 space-y-3 border-t pt-7 text-sm ${
                    plan.featured ? 'border-cream/15' : 'border-ink/15'
                  }`}
                >
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span className={plan.featured ? 'text-cream/80' : 'text-ink/75'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href="#contact"
                  variant={plan.featured ? 'primary' : 'outline'}
                  className="mt-8 w-full"
                >
                  Discuss Your Project
                </ButtonLink>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-muted">
          Final scope and fees depend on project requirements.
        </p>
      </Container>
    </section>
  )
}

function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="border-y border-ink/10 bg-sand/40 py-20 md:py-28"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionLabel>FAQ</SectionLabel>
            <Reveal>
              <H2 id="faq-title" className="mt-5 max-w-md">
                Frequently asked questions.
              </H2>
            </Reveal>
            <Reveal delay={80}>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted md:text-base">
                Can&rsquo;t find what you&rsquo;re looking for? Ask us directly and we&rsquo;ll get
                back to you.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <ButtonLink href="#contact" variant="outline" className="mt-8">
                Contact Us
              </ButtonLink>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

function Insights() {
  return (
    <section id="insights" aria-labelledby="insights-title" className="py-20 md:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionLabel>Insights</SectionLabel>
            <Reveal>
              <H2 id="insights-title" className="mt-5 max-w-2xl">
                Ideas for sharper brands and smarter growth.
              </H2>
            </Reveal>
          </div>
          <Reveal delay={100}>
            <ButtonLink href="#insights" variant="outline">
              Explore All Insights <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.title} delay={index * 80}>
              <article className="group h-full">
                <div className="overflow-hidden rounded-3xl bg-sand">
                  <img
                    src={post.image}
                    alt={post.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3 text-xs">
                  <span className="rounded-full bg-sand px-3 py-1 font-medium text-ink/70">
                    {post.category}
                  </span>
                  <span className="text-muted">{post.read}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-medium leading-snug tracking-[-0.02em] md:text-2xl">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

function CtaBanner() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-ink text-cream"
    >
      <img
        src={images.cta}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-ink/70" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/30" />

      <Container className="py-24 md:py-32">
        <div className="max-w-3xl">
          <Reveal>
            <SectionLabel tone="dark">Let&rsquo;s talk</SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="contact-title"
              className="mt-5 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1] tracking-[-0.04em]"
            >
              Ready to Move Your Brand Forward?
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/75 md:text-base">
              Bring us the challenge you&rsquo;re working through. We&rsquo;ll help you find the
              right next step and a practical way to get there.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <ButtonLink
              href="mailto:hello@parallax.example?subject=Project%20inquiry"
              className="mt-8"
            >
              Start a Conversation <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

function Newsletter() {
  const [subscribed, setSubscribed] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubscribed(true)
    event.currentTarget.reset()
  }

  return (
    <section id="newsletter" aria-labelledby="newsletter-title" className="py-20 md:py-28">
      <Container>
        <div className="rounded-[2.5rem] border border-ink/15 bg-paper px-6 py-12 md:px-14 md:py-16">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
            <div>
              <SectionLabel>Newsletter</SectionLabel>
              <Reveal>
                <H2
                  id="newsletter-title"
                  className="mt-4 max-w-lg text-[clamp(1.8rem,2.7vw,2.4rem)]"
                >
                  Get updates on new work, ideas, and stories from the studio.
                </H2>
              </Reveal>
              <Reveal delay={80}>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
                  Get occasional notes on brand strategy, creative work, and smarter marketing.
                </p>
              </Reveal>
            </div>

            <Reveal delay={140}>
              <form onSubmit={handleSubmit}>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className="min-w-0 flex-1 rounded-full border border-ink/20 bg-cream px-5 py-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-ink"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-ink transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-ink hover:text-cream"
                  >
                    Subscribe
                  </button>
                </div>
                {subscribed && (
                  <p role="status" className="mt-3 text-sm text-accent-strong">
                    Thanks&mdash;you&rsquo;re on the list.
                  </p>
                )}
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  By subscribing, you agree to receive email updates. You can unsubscribe at any
                  time.
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Snapshot />
        <Approach />
        <Clients />
        <Process />
        <Values />
        <Offers />
        <Work />
        <Testimonials />
        <Pricing />
        <Faq />
        <Insights />
        <CtaBanner />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}
