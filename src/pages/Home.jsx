import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import Marquee from '../components/Marquee.jsx'
import ParallaxImage from '../components/ParallaxImage.jsx'
import Accordion from '../components/Accordion.jsx'
import {
  Container,
  SectionLabel,
  H2,
  ButtonLink,
  ArrowUpRight,
  ArrowRight,
} from '../components/Ui.jsx'
import {
  images,
  founders,
  marqueeItems,
  process,
  values,
  services,
  faqs,
} from '../content.js'

function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink">
      <ParallaxImage
        src={images.hero}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-ink/55" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/10" />

      <Container className="flex min-h-[calc(100svh-4rem)] flex-col justify-end pb-12 pt-28 text-cream md:min-h-[calc(100svh-5rem)] md:pb-16 md:pt-32">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-cream/75">
          <span className="font-medium uppercase tracking-[0.12em] text-cream">PARALLAX</span>
          <span aria-hidden="true" className="h-px w-8 bg-cream/40" />
          <span>Strategy. Creativity. Momentum.</span>
        </p>

        <h1
          id="hero-title"
          className="mt-6 max-w-5xl font-display text-[clamp(2.9rem,7vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.045em] text-balance"
        >
          Make Your Next Move Your Best One.
        </h1>

        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-sm leading-relaxed text-cream/80 text-pretty md:text-base">
            parallax brings brand strategy, distinctive design, and performance-focused
            marketing together for real estate and mortgage teams that need to be trusted,
            remembered, and chosen.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact/">
              Start Your Project <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/services/" variant="outlineLight">
              Explore Our Services
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Snapshot() {
  return (
    <section id="snapshot" aria-labelledby="snapshot-title" className="pt-20 md:pt-28">
      <Container>
        <SectionLabel>The Studio</SectionLabel>
        <Reveal>
          <H2 id="snapshot-title" className="mt-5 max-w-4xl">
            Clear thinking. Bold creative. Marketing built to move business forward.
          </H2>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted text-pretty md:text-base">
            Parallax is a strategy-led marketing and brand growth studio for real estate and
            mortgage companies. We&rsquo;re founder-led and small on purpose, so the people you
            meet are the people doing the work.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 border-t border-ink/15 pt-8 sm:grid-cols-2 md:mt-16">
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
                market, find the opportunity others overlook, and turn insight into a focused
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
            <ButtonLink href="/services/" variant="outline">
              Explore All Services <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 md:mt-16 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={(index % 2) * 100}>
              <a
                href={`/services/${service.slug}/`}
                aria-labelledby={`offer-title-${index}`}
                className="group block"
              >
                <div className="overflow-hidden rounded-3xl bg-sand">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-6 flex items-start justify-between gap-4">
                  <h3
                    id={`offer-title-${index}`}
                    className="font-display text-2xl font-medium tracking-[-0.02em] md:text-3xl"
                  >
                    {service.title}
                  </h3>
                  <span className="mt-1 font-display text-sm text-muted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{service.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink/70"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
                  View service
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
              <ButtonLink href="/contact/" variant="outline" className="mt-8">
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

function CtaBanner() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-ink text-cream"
    >
      <ParallaxImage
        speed={0.08}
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
              className="mt-5 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1] tracking-[-0.04em] text-balance"
            >
              Ready to Move Your Brand Forward?
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/75 md:text-base">
              Bring us the challenge you&rsquo;re working through&mdash;more qualified borrowers,
              stronger listings, or a brand people trust. We&rsquo;ll help you find the right next
              step and a practical way to get there.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/60">
              Email, phone and social links are coming soon. Leave your email below and we&rsquo;ll
              let you know when they&rsquo;re live.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <ButtonLink href="#newsletter" className="mt-8">
              Get Launch Updates <ArrowUpRight className="h-4 w-4" />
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
    // shortcut: local-only success state; connect an email provider before launch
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
                  Notes on real estate marketing, lending, and brand.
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
                    className="min-w-0 flex-1 rounded-full border border-ink/20 bg-cream px-5 py-3.5 text-sm text-ink placeholder:text-muted focus:border-ink"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-ink transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-ink hover:text-cream"
                  >
                    Subscribe
                  </button>
                </div>
                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-3 text-sm text-accent-strong ${subscribed ? '' : 'sr-only'}`}
                >
                  {subscribed ? 'Thanks\u2014you\u2019re on the list.' : ''}
                </p>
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

export default function Home() {
  return (
    <>
        <Hero />
        <Snapshot />
        <Approach />
        <Process />
        <Values />
        <Offers />
        <Faq />
        <CtaBanner />
        <Newsletter />
          </>
  )
}
