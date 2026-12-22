import { useId } from 'react'

function Figure({ label, caption, children, className = '' }) {
  const id = useId()
  return (
    <figure
      aria-labelledby={id}
      className={`rounded-3xl border border-ink/15 bg-paper p-5 md:p-8 ${className}`}
    >
      <figcaption
        id={id}
        className="text-xs font-medium uppercase tracking-[0.14em] text-accent-strong"
      >
        {label}
      </figcaption>
      <div className="mt-5">{children}</div>
      {caption && <p className="mt-5 max-w-2xl text-xs leading-relaxed text-muted">{caption}</p>}
    </figure>
  )
}

export function ProcessDiagram({ steps }) {
  return (
    <Figure
      label="How the work moves"
      caption="Each step ends with something you can use, not a status update."
    >
      <ol className="grid gap-px overflow-hidden rounded-2xl border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} className="flex flex-col bg-paper p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-sm text-accent-strong">0{index + 1}</span>
              <span className="rounded-full bg-sand px-2.5 py-1 text-[10px] uppercase tracking-[0.1em] text-ink/70">
                {step.output}
              </span>
            </div>
            <h3 className="mt-6 font-display text-xl font-medium tracking-[-0.02em]">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Figure>
  )
}

const serviceLayers = [
  {
    step: 'Position',
    service: 'Brand & Trust',
    text: 'Who you are, what you promise, and why anyone should believe it.',
    href: '/services/brand-trust/',
  },
  {
    step: 'Demand',
    service: 'Real Estate & Mortgage Marketing',
    text: 'The campaigns that put you in front of people ready to move or borrow.',
    href: '/services/real-estate-marketing/',
  },
  {
    step: 'Decision',
    service: 'Media Planning',
    text: 'Where the money goes, what it returns, and what changes next.',
    href: '/services/media-planning/',
  },
]

export function ServiceMap() {
  return (
    <Figure
      label="How the four services fit together"
      caption="Most clients start in one layer. The work gets better when the layers agree."
    >
      <ol className="relative ml-2 space-y-7 border-l border-ink/20 pl-7">
        {serviceLayers.map((layer) => (
          <li key={layer.step} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-9 top-1 h-4 w-4 rounded-full bg-accent ring-4 ring-paper"
            />
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
              {layer.step}
            </p>
            <a
              href={layer.href}
              className="mt-1 inline-block font-display text-xl font-medium tracking-[-0.02em] underline-offset-4 hover:underline"
            >
              {layer.service}
            </a>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">{layer.text}</p>
          </li>
        ))}
        <li className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-9 top-1 h-4 w-4 rounded-full border-2 border-accent bg-paper ring-4 ring-paper"
          />
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
            Then back to position
          </p>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
            What the data shows changes what you say, who you say it to, and where you spend.
          </p>
        </li>
      </ol>
    </Figure>
  )
}

const journeys = {
  buyer: {
    label: 'The buyer and seller path',
    caption: 'Each stage has one job. If a stage is weak, more budget rarely fixes it.',
    stages: [
      {
        name: 'Notice',
        job: 'Be recognized in the neighborhood, before anyone is ready to move.',
        signal: 'Reach, recall',
      },
      {
        name: 'Consider',
        job: 'Make the listing easy to understand and the agent easy to like.',
        signal: 'Saves, site visits',
      },
      {
        name: 'Trust',
        job: 'Show the process, the proof, and the person who will answer.',
        signal: 'Showing requests',
      },
      {
        name: 'Act',
        job: 'Make the next step obvious and remove the friction around it.',
        signal: 'Appointments, offers',
      },
    ],
  },
  borrower: {
    label: 'The borrower path',
    caption: 'The form is not the finish line. The first useful conversation is.',
    stages: [
      {
        name: 'Notice',
        job: 'Show up when someone is thinking about a move or a refinance.',
        signal: 'Reach, search share',
      },
      {
        name: 'Learn',
        job: 'Explain options in plain language, without promising an outcome.',
        signal: 'Content engagement',
      },
      {
        name: 'Qualify',
        job: 'Ask the three questions that change the call.',
        signal: 'Qualified leads',
      },
      {
        name: 'Apply',
        job: 'Hand off with context, an owner, and speed.',
        signal: 'Applications, response time',
      },
    ],
  },
}

export function JourneyDiagram({ variant = 'buyer' }) {
  const journey = journeys[variant] ?? journeys.buyer

  return (
    <Figure label={journey.label} caption={journey.caption}>
      <ol className="space-y-2">
        {journey.stages.map((stage, index) => (
          <li key={stage.name} className="flex items-center gap-3">
            <span className="w-5 shrink-0 text-right font-display text-xs text-muted">
              {index + 1}
            </span>
            <div
              className="flex h-11 items-center rounded-full bg-sand px-4"
              style={{ width: `${100 - index * 15}%` }}
            >
              <span className="font-display text-sm font-medium">{stage.name}</span>
              <span className="ml-auto hidden text-[10px] uppercase tracking-[0.1em] text-ink/50 sm:block">
                {stage.signal}
              </span>
            </div>
          </li>
        ))}
      </ol>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        {journey.stages.map((stage) => (
          <div key={stage.name} className="border-t border-ink/15 pt-3">
            <dt className="text-sm font-medium">{stage.name}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{stage.job}</dd>
            <dd className="mt-1 text-xs text-accent-strong sm:hidden">Signal: {stage.signal}</dd>
          </div>
        ))}
      </dl>
    </Figure>
  )
}

const measurementLinks = [
  { label: 'Spend', question: 'What did it cost?' },
  { label: 'Response', question: 'Did they act?' },
  { label: 'Qualified lead', question: 'Could they buy?' },
  { label: 'Appointment', question: 'Did they show up?' },
  { label: 'Closed', question: 'Did it become business?' },
]

export function MeasurementChain() {
  return (
    <Figure
      label="One chain, five questions"
      caption="Most reports stop at response. We agree on the last box before we spend the first dollar."
    >
      <ol className="flex flex-wrap items-stretch gap-2">
        {measurementLinks.map((link, index) => (
          <li key={link.label} className="flex items-center gap-2">
            <div className="rounded-2xl border border-ink/15 bg-cream px-4 py-3">
              <p className="font-display text-sm font-medium">{link.label}</p>
              <p className="mt-0.5 text-xs text-muted">{link.question}</p>
            </div>
            {index < measurementLinks.length - 1 && (
              <span aria-hidden="true" className="text-accent">
                &rarr;
              </span>
            )}
          </li>
        ))}
      </ol>
    </Figure>
  )
}

export function Timeline({ label, caption, phases }) {
  return (
    <Figure label={label} caption={caption}>
      <ol className="relative space-y-7 border-l border-ink/20 pl-7">
        {phases.map((phase) => (
          <li key={phase.title} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-9 top-1 h-4 w-4 rounded-full border-2 border-accent bg-paper"
            />
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent-strong">
              {phase.period}
            </p>
            <h3 className="mt-1 font-display text-xl font-medium tracking-[-0.02em]">
              {phase.title}
            </h3>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">{phase.text}</p>
          </li>
        ))}
      </ol>
    </Figure>
  )
}

const trustLayers = [
  {
    title: 'Looks credible',
    text: 'A consistent visual system across ads, listings, documents and the site.',
    note: 'First impression',
  },
  {
    title: 'Sounds credible',
    text: 'One voice, plain claims, and the same story from the first ad to closing.',
    note: 'Message',
  },
  {
    title: 'Is credible',
    text: 'Proof, disclosures, and a process people can check.',
    note: 'Evidence',
  },
]

export function TrustLadder() {
  return (
    <Figure
      label="Trust is built in three layers"
      caption="The bottom layer is the one most teams skip, and the one that makes the other two work."
    >
      <div aria-hidden="true" className="mb-4 flex h-2 overflow-hidden rounded-full">
        <span className="w-1/3 bg-accent" />
        <span className="w-1/3 bg-accent/60" />
        <span className="w-1/3 bg-accent/30" />
      </div>
      <ol className="space-y-3">
        {trustLayers.map((layer, index) => (
          <li
            key={layer.title}
            className="grid gap-3 rounded-2xl border border-ink/15 p-4 sm:grid-cols-[3rem_1fr] sm:items-start"
          >
            <span className="font-display text-2xl text-accent-strong">0{index + 1}</span>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-medium tracking-[-0.02em]">
                  {layer.title}
                </h3>
                <span className="text-[10px] uppercase tracking-[0.12em] text-muted">
                  {layer.note}
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted">{layer.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Figure>
  )
}
