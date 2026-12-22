import { Fragment, useEffect, useRef, useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import SplitText from '../components/SplitText.jsx'
import Marquee from '../components/Marquee.jsx'
import ParallaxImage from '../components/ParallaxImage.jsx'
import Photo from '../components/Photo.jsx'
import { FaqSection } from '../components/Sections.jsx'
import { ProcessDiagram } from '../components/Infographics.jsx'
import {
  Container,
  SectionLabel,
  H2,
  ButtonLink,
  ArrowUpRight,
  ArrowRight,
} from '../components/Ui.jsx'
import { images, marqueeItems, services, process, srcSet } from '../content/index.js'

function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink">
      <ParallaxImage
        src={images.hero}
        srcSet={srcSet(images.hero, [800, 1600, 2000])}
        sizes="100vw"
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-ink/55" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/10" />

      <Container className="flex min-h-[calc(100svh-4rem)] flex-col justify-end pb-12 pt-28 text-cream md:min-h-[calc(100svh-5rem)] md:pb-16 md:pt-32">
        <p className="intro intro-1 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cream/70">
          <span className="text-cream">PARALLAX</span>
          <span aria-hidden="true" className="h-px w-8 bg-cream/40" />
          <span>Real estate &amp; mortgage marketing</span>
        </p>

        <h1
          id="hero-title"
          className="mt-6 max-w-5xl font-display text-[clamp(2.9rem,7vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.045em] text-balance"
        >
          <SplitText load delay={160} text="Make Your Next Move Your Best One." />
        </h1>

        <div className="intro intro-3 mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-sm leading-relaxed text-cream/80 text-pretty md:text-base">
            Parallax brings brand strategy, distinctive design, and performance-focused
            marketing together for real estate and mortgage teams that need to be trusted,
            remembered, and chosen.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact/">
              Start a project <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/services/" variant="outlineLight">
              Explore services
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
        <SectionLabel index="01">The studio</SectionLabel>
        <Reveal variant="none">
          <H2 id="snapshot-title" split className="mt-5 max-w-4xl">
            Clear thinking. Bold creative. Marketing built to move business forward.
          </H2>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted text-pretty md:text-base">
            Parallax is a strategy-led marketing and brand growth studio for real estate and
            mortgage companies. We&rsquo;re small on purpose, so the people you meet are the
            people doing the work.
          </p>
        </Reveal>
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
            <SectionLabel index="02">Our approach</SectionLabel>
            <Reveal variant="none">
              <H2 id="about-title" split className="mt-5 max-w-xl">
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
                Meet Parallax <ArrowUpRight className="h-4 w-4" />
              </ButtonLink>
            </Reveal>
          </div>

          <div>
            <Reveal variant="clip" className="relative aspect-[5/4]">
              <div className="absolute right-0 top-0 w-[74%] overflow-hidden rounded-[2rem]">
                <Photo
                  src={images.approachA}
                  alt="A strategist pinning printed research to a studio wall"
                  widths={[450, 900]}
                  sizes="(min-width: 1024px) 30vw, 74vw"
                  width="900"
                  height="675"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute bottom-0 left-0 w-[60%] overflow-hidden rounded-[1.5rem] border-[6px] border-cream shadow-lift">
                <Photo
                  src={images.approachB}
                  alt="A bright studio interior with framed artwork and objects on display"
                  widths={[400, 800]}
                  sizes="(min-width: 1024px) 24vw, 60vw"
                  width="800"
                  height="600"
                  className="aspect-[4/3] w-full object-cover"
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

const manifesto = 'A rate can be copied. Trust cannot.'

function Manifesto() {
  const ref = useRef(null)
  const words = manifesto.split(' ')

  // Sets --p (0..1) while the section is pinned; words light up from it in CSS.
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const update = () => {
      frame = 0
      const rect = node.getBoundingClientRect()
      const distance = rect.height - window.innerHeight
      const progress = distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 1
      node.style.setProperty('--p', progress.toFixed(3))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section
      ref={ref}
      aria-labelledby="manifesto-title"
      className="manifesto relative h-[150vh]"
      style={{ '--n': words.length }}
    >
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] items-center md:top-20 md:h-[calc(100svh-5rem)]">
        <Container className="w-full">
          <SectionLabel index="03">Manifesto</SectionLabel>
          <figure className="manifesto-figure mt-5 max-w-4xl border-l-2 border-accent pl-6 md:pl-10">
            <blockquote
              id="manifesto-title"
              className="font-display text-[clamp(1.9rem,4.4vw,4rem)] font-medium leading-[1.06] tracking-[-0.035em] text-balance"
            >
              {words.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <span className="manifesto-word" style={{ '--i': index }}>
                    {index === 0 ? '\u201C' : null}
                    {word}
                    {index === words.length - 1 ? '\u201D' : null}
                  </span>
                  {index < words.length - 1 ? ' ' : null}
                </Fragment>
              ))}
            </blockquote>
            <figcaption className="mt-5 text-sm text-muted">
              How we think about brand in lending and real estate.
            </figcaption>
          </figure>
        </Container>
      </div>
    </section>
  )
}

function Method() {
  return (
    <section aria-labelledby="method-title" className="py-16 md:py-24">
      <Container>
        <SectionLabel index="04">How we work</SectionLabel>
        <Reveal variant="none">
          <H2 id="method-title" split className="mt-5 max-w-3xl">
            A practical four-step framework designed to replace guesswork with progress.
          </H2>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted text-pretty md:text-base">
            Every engagement follows the same spine, whether it is one listing launch or a year of
            borrower leads. The outputs change; the discipline does not.
          </p>
        </Reveal>
        <Reveal delay={120} className="mt-10">
          <ProcessDiagram steps={process} />
        </Reveal>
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
            <SectionLabel index="05">What we offer</SectionLabel>
            <Reveal variant="none">
              <H2 id="services-title" split className="mt-5 max-w-3xl">
                Everything your brand needs to move from potential to progress.
              </H2>
            </Reveal>
          </div>
          <Reveal delay={100}>
            <ButtonLink href="/services/" variant="outline">
              Explore services <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 md:mt-16 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.title} variant="clip" delay={(index % 2) * 100}>
              <div className="group relative">
                <div className="overflow-hidden rounded-3xl bg-sand">
                  <Photo
                    src={service.image}
                    alt={service.alt}
                    widths={[600, 1100]}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    width="1100"
                    height="825"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-6 flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl font-medium tracking-[-0.02em] md:text-3xl">
                    <a
                      href={`/services/${service.slug}/`}
                      className="link-underline after:absolute after:inset-0 after:content-['']"
                    >
                      {service.title}
                    </a>
                  </h3>
                  <span className="mt-1 font-mono text-xs text-muted" aria-hidden="true">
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
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium" aria-hidden="true">
                  View service
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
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
      <ParallaxImage
        speed={0.08}
        src={images.cta}
        srcSet={srcSet(images.cta, [800, 1600, 2000])}
        sizes="100vw"
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-ink/70" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/30" />

      <Container className="py-24 md:py-32">
        <div className="max-w-3xl">
          <Reveal>
            <SectionLabel tone="dark" index="07">Let&rsquo;s talk</SectionLabel>
          </Reveal>
          <Reveal variant="mask" delay={80}>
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
              Email, phone and social links go live at launch. The contact form reaches us now,
              and we reply within two business days.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <ButtonLink href="/contact/" className="mt-8">
              Start a project <ArrowUpRight className="h-4 w-4" />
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
              <SectionLabel index="08">Newsletter</SectionLabel>
              <Reveal variant="none">
                <H2
                  id="newsletter-title"
                  split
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
                  {subscribed
                    ? 'This demo form isn\u2019t connected yet, so nothing was sent. Signup goes live at launch.'
                    : ''}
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
      <Manifesto />
      <Method />
      <Offers />
      <FaqSection index="06" />
      <CtaBanner />
      <Newsletter />
    </>
  )
}
