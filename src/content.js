const photo = (id, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`

export const images = {
  hero: photo('photo-1522071820081-009f0129c71c', 2000),
  approachA: photo('photo-1531403009284-440f080d1e12', 900),
  approachB: photo('photo-1524634126442-357e0eac3c14', 800),
  offerDigital: photo('photo-1551288049-bebda4e38f71', 1100),
  offerIdentity: photo('photo-1611532736597-de2d4265fba3', 1100),
  offerStrategy: photo('photo-1552664730-d307ca884978', 1100),
  offerMedia: photo('photo-1454165804606-c3d57bc86b40', 1100),
  workA: photo('photo-1523726491678-bf852e717f6a', 1200),
  workB: photo('photo-1557804506-669a67965ba0', 1200),
  postA: photo('photo-1499750310107-5fef28a66643', 900),
  postB: photo('photo-1502691876148-a84978e59af8', 900),
  cta: photo('photo-1556761175-5973dc0f32e7', 2000),
}

export const founders = [
  { name: 'Kaushal Sharma', role: 'Founder' },
  { name: 'Pankaj Singh', role: 'Co-founder' },
]

export const marqueeItems = [
  'Real Estate Marketing',
  'Mortgage Lead Generation',
  'Property Campaigns',
  'Brand & Trust',
  'Local Media',
  'Compliance-Aware Creative',
]

export const process = [
  {
    title: 'Discover',
    text: 'We learn your market, loan products, audience, and competitors so the strategy reflects how buyers, sellers, and borrowers actually decide.',
  },
  {
    title: 'Define',
    text: 'We turn those insights into a focused position, clear channel priorities, and a campaign roadmap that fits your team and your review process.',
  },
  {
    title: 'Deliver',
    text: 'Our strategists, designers, and marketing specialists build the campaigns, creative, and landing experiences with careful execution.',
  },
  {
    title: 'Develop',
    text: 'We measure lead quality and pipeline, not just clicks, and keep improving the work as rates, listings, and your market shift.',
  },
]

export const values = [
  {
    title: 'Curiosity',
    text: 'We ask better questions, challenge assumptions, and look beyond the obvious to find meaningful opportunities.',
  },
  {
    title: 'Partnership',
    text: 'The best work happens together. We keep communication open and bring your team into the process from the start.',
  },
  {
    title: 'Accountability',
    text: 'We set clear expectations, share honest reporting, and take responsibility for the quality and impact of our work.',
  },
]

export const services = [
  {
    slug: 'real-estate-marketing',
    title: 'Real Estate Marketing',
    short:
      'Fill your pipeline for listings, buyer and seller clients, and new developments with campaigns that run end to end.',
    intro:
      'Real estate is local, personal, and fast-moving. We build campaigns around the way people actually search for a home: a clear listing story, strong photography direction, paid and organic reach, and a simple path to a showing request.',
    includes: [
      'Listing launch campaigns and open house promotion',
      'Buyer and seller lead generation',
      'New development positioning and launch plans',
      'Agent and team branding',
      'Content for email, social, and the website',
      'Monthly reporting on leads and appointments',
    ],
    outcomes: [
      'A repeatable launch playbook for every listing',
      'More qualified showing requests, fewer dead-end leads',
      'A brand that looks consistent across every channel',
    ],
    image: images.offerDigital,
    alt: 'A laptop showing a campaign performance dashboard',
    tags: ['Listing Campaigns', 'Paid Media', 'Content & Social', 'Agent Branding'],
  },
  {
    slug: 'mortgage-lead-generation',
    title: 'Mortgage Lead Generation',
    short:
      'Reach the right borrowers with clear, useful messaging and a funnel built to turn interest into qualified conversations.',
    intro:
      'Borrowers do not need more noise. They need to understand their options and trust the person on the other end. We build the message, the landing experience, and the follow-up so your loan officers spend their time with people who are ready to talk.',
    includes: [
      'Paid search and social campaigns for borrower intent',
      'Landing pages and inquiry forms built for conversion',
      'Email and SMS nurture sequences',
      'Loan officer personal branding',
      'Lead scoring and attribution setup',
      'Compliance-aware creative review workflow',
    ],
    outcomes: [
      'Clearer cost per qualified lead',
      'Faster follow-up with better context',
      'Reporting your sales team actually uses',
    ],
    image: images.offerIdentity,
    alt: 'A tablet with a hand-drawn letter A beside an orange design book',
    tags: ['Paid Search', 'Landing Pages', 'Email Nurture', 'Lead Attribution'],
  },
  {
    slug: 'brand-trust',
    title: 'Brand & Trust',
    short:
      'In lending and real estate, trust is the product. We sharpen your position, voice, and visual system.',
    intro:
      'A rate can be copied. Trust cannot. We help brokerages, lenders, and loan officers look credible and sound human at every touchpoint, from the first ad to the closing packet.',
    includes: [
      'Positioning and messaging framework',
      'Visual identity and design system',
      'Brand guidelines for distributed teams',
      'Presentation and document templates',
      'Tone-of-voice guidance',
      'Recruitment and culture materials',
    ],
    outcomes: [
      'A brand that holds up across agents and offices',
      'Creative that clears review faster',
      'A consistent first impression everywhere',
    ],
    image: images.offerStrategy,
    alt: 'A team mapping ideas with sticky notes during a workshop',
    tags: ['Positioning', 'Visual Identity', 'Design Systems', 'Brand Guidelines'],
  },
  {
    slug: 'media-planning',
    title: 'Media Planning',
    short:
      'Make every dollar accountable across search, social, local, and referral channels.',
    intro:
      'Budgets are finite and the market moves. We plan spend around your objectives, seasonality, and market, then review performance on a cadence that lets us shift money toward what works.',
    includes: [
      'Channel strategy and budget allocation',
      'Campaign timing and market-by-market plans',
      'Creative testing roadmap',
      'Measurement and attribution review',
      'Monthly performance reviews',
      'Quarterly planning checkpoints',
    ],
    outcomes: [
      'A clear view of what each channel contributes',
      'Faster decisions when results change',
      'A plan your finance team can follow',
    ],
    image: images.offerMedia,
    alt: 'A team reviewing notes and laptops around a planning table',
    tags: ['Channel Strategy', 'Budget Allocation', 'Campaign Planning', 'Performance Reviews'],
  },
]

export const work = [
  {
    slug: 'riverbend-realty',
    client: 'Riverbend Realty',
    sector: 'Residential brokerage',
    title: 'A listing launch system that filled open houses',
    summary:
      'A repeatable launch kit for a 14-agent brokerage, so each listing looked sharp without starting from scratch.',
    challenge:
      'Riverbend had strong agents but no consistent launch process. Every listing looked different, agents posted at different times, and showing requests were hard to trace back to a channel.',
    approach:
      'We built a launch checklist, a flexible listing template, and a small paid media playbook. Each campaign ran for three weeks with a clear landing page, an email sequence, and a weekly report the team could read in five minutes.',
    results: [
      { value: '22%', label: 'more qualified buyer leads' },
      { value: '1.4x', label: 'open house attendance' },
      { value: '3', label: 'campaign templates in use' },
    ],
    image: images.workA,
    alt: 'A sketchbook of early identity drawings with a pencil',
  },
  {
    slug: 'harbor-mortgage',
    client: 'Harbor Mortgage',
    sector: 'Bank mortgage department',
    title: 'Clearer borrower journey for a four-officer team',
    summary:
      'A quieter funnel for a mortgage team that needed better conversations, not more forms.',
    challenge:
      'Harbor was generating plenty of form fills, but loan officers could not tell which ones were worth calling first. Follow-up was inconsistent and the team had no shared view of what happened after submission.',
    approach:
      'We rewrote the inquiry experience, added a short qualifying step, and set up a simple lead score with an owner and a next action for every lead. Compliance reviewed the creative before launch, as it does for every campaign.',
    results: [
      { value: '18%', label: 'lower cost per qualified lead' },
      { value: '9 min', label: 'average first response' },
      { value: '4', label: 'loan officers on one dashboard' },
    ],
    image: images.workB,
    alt: 'A team planning around a whiteboard in a bright studio',
  },
]

export const posts = [
  {
    slug: 'mortgage-leads-that-convert',
    category: 'Mortgage Marketing',
    date: '2026-11-12',
    read: '4 min read',
    title: 'Mortgage Leads That Convert: Fewer Forms, Better Questions',
    excerpt:
      'More form fills is not the goal. A shorter path and a clearer next step usually beat a bigger list.',
    image: images.postA,
    alt: 'A laptop and coffee on a wooden desk',
    body: [
      'Most mortgage funnels are built to maximize submissions. That is easy to measure and easy to celebrate, but it is not the same as building a pipeline. A borrower who submits a form with no idea what happens next is a lead in name only.',
      'Start with one question: what does the loan officer need to know before the first call? Usually it is not much. Loan purpose, rough timeline, and whether the person wants a call or an email. Three fields and a clear promise of what happens next will often produce fewer, better conversations.',
      'Then make the next step visible. A confirmation page that says who will reach out, when, and what to have ready does more for conversion than another testimonial. It also sets expectations that reduce no-shows.',
      'Finally, give every lead an owner and a next action. The best creative in the world cannot fix a list nobody calls.',
    ],
  },
  {
    slug: 'listing-launch-checklist',
    category: 'Real Estate Marketing',
    date: '2026-10-28',
    read: '5 min read',
    title: 'The Listing Launch Checklist Most Teams Skip',
    excerpt:
      'A consistent launch is less about budget and more about sequencing, assets, and who does what.',
    image: images.postB,
    alt: 'A corridor of saturated colour panels',
    body: [
      'A listing launch is a small project with a hard deadline. The teams that do it well are not spending more. They have decided what happens in what order, and who owns each step.',
      'We start two weeks out: confirm the story of the home, book photography, and write the headline and description before anyone touches social. One week out: landing page, email, and the paid campaign shell. Launch day: publish, email, and turn on paid. Day three: review what people are asking and adjust.',
      'The last step is the one most teams skip: a five-minute debrief after the first ten days. What did people ask? Which channel drove showings? That answer is worth more than another template.',
    ],
  },
]

export const roles = [
  {
    title: 'Brand Strategist',
    meta: 'Full-time · New York or remote',
    text: 'Turn research into positioning, messaging and brand platforms that teams can actually use. Real estate or financial services experience helps.',
  },
  {
    title: 'Growth Marketing Manager',
    meta: 'Full-time · Remote (US)',
    text: 'Plan, run and measure paid and organic campaigns for property and lending clients, then turn the results into the next plan.',
  },
]

export const faqs = [
  {
    question: 'What kind of clients do you work with?',
    answer:
      'Real estate teams and brokerages, mortgage lenders and bank mortgage departments, loan officers, and property developers. We focus on businesses that depend on trust and a steady flow of qualified leads.',
  },
  {
    question: 'Do you understand mortgage marketing compliance?',
    answer:
      'We build for your review process rather than around it: disclosures stay intact, claims are sourced, and creative goes through your legal, compliance, or MLO review before launch. We are marketers, not your compliance department, so final approval always stays with your team.',
  },
  {
    question: 'Can you support one project rather than an ongoing retainer?',
    answer:
      'Yes. We scope focused engagements too, such as a brand refresh, a single development launch, a campaign plan, or a marketing audit.',
  },
  {
    question: 'How do you measure success?',
    answer:
      'We agree on goals first, then track the numbers that matter to your business: qualified leads, cost per lead, appointment rate, applications, and conversion to closing.',
  },
  {
    question: 'Do you work with in-house marketing teams?',
    answer:
      'Absolutely. We can work alongside your marketing, sales, and lending teams, with responsibilities agreed at the start.',
  },
]
