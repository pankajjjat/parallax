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
  workNorthline: photo('photo-1523726491678-bf852e717f6a', 1200),
  workEverwell: photo('photo-1557804506-669a67965ba0', 1200),
  workFormField: photo('photo-1460925895917-afdab827c52f', 1200),
  jordan: photo('photo-1494790108377-be9c29b29330', 240),
  taylor: photo('photo-1500648767791-00dcc994a43e', 240),
  blogStrategy: photo('photo-1499750310107-5fef28a66643', 900),
  blogBrand: photo('photo-1502691876148-a84978e59af8', 900),
  blogMedia: photo('photo-1542744173-8e7e53415bb0', 900),
  cta: photo('photo-1556761175-5973dc0f32e7', 2000),
}

export const stats = [
  { value: '10+', label: 'Years of Combined Experience' },
  { value: '120M+', label: 'Campaign Impressions' },
  { value: '180+', label: 'Projects Delivered' },
]

export const marqueeItems = [
  'Brand Strategy',
  'Digital Campaigns',
  'Visual Identity',
  'Paid Media',
  'Content & Social',
  'SEO & Growth',
]

export const clients = [
  { name: 'NORTHLINE', className: 'font-display text-sm font-semibold uppercase tracking-[0.2em]' },
  { name: 'Form & Field', className: 'font-display text-xl font-medium tracking-[-0.02em]' },
  { name: 'VERITY WORKS', className: 'text-xs font-semibold uppercase tracking-[0.25em]' },
  { name: 'ALTO LIVING', className: 'font-display text-base font-medium uppercase tracking-[0.12em]' },
  { name: 'Everwell', className: 'font-display text-xl font-semibold tracking-[-0.03em]' },
]

export const process = [
  {
    title: 'Discover',
    text: 'We learn your business, audience, category, and competitors to understand where the biggest opportunities lie.',
  },
  {
    title: 'Define',
    text: 'We turn those insights into a focused strategy, clear priorities, channel choices, and a roadmap everyone can work toward.',
  },
  {
    title: 'Deliver',
    text: 'Our strategists, designers, and marketing specialists bring the plan to life with considered creative and careful execution.',
  },
  {
    title: 'Develop',
    text: 'We measure what matters, learn from the results, and keep improving the work as your business evolves.',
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

export const offers = [
  {
    title: 'Digital Marketing',
    text: 'Reach the right audience with coordinated campaigns built around your business goals. From paid media to content and reporting, every channel has a clear job to do.',
    tags: ['Paid Campaigns', 'Content Marketing', 'Email Campaigns', 'Analytics & Reporting'],
    image: images.offerDigital,
    alt: 'A laptop showing a campaign performance dashboard',
  },
  {
    title: 'Visual Identity',
    text: 'Create a distinctive, consistent brand presence with a visual system that makes your business recognizable wherever people encounter it.',
    tags: ['Logo & Identity', 'Art Direction', 'Design Systems', 'Brand Guidelines'],
    image: images.offerIdentity,
    alt: 'A tablet with a hand-drawn letter A beside an orange design book',
  },
  {
    title: 'Brand Strategy',
    text: 'Find your position in the market, sharpen your message, and give your team a clear foundation for every brand decision.',
    tags: ['Positioning', 'Audience Research', 'Messaging Framework', 'Brand Roadmap'],
    image: images.offerStrategy,
    alt: 'A team mapping ideas with sticky notes during a workshop',
  },
  {
    title: 'Media Planning',
    text: 'Make your budget work harder with channel planning and campaign timing built around your audience, objectives, and available resources.',
    tags: ['Channel Strategy', 'Budget Allocation', 'Campaign Planning', 'Performance Reviews'],
    image: images.offerMedia,
    alt: 'A team reviewing notes and laptops around a planning table',
  },
]

export const work = [
  {
    client: 'Northline',
    tags: ['Brand Strategy', 'Visual Identity'],
    title: 'Identity with Direction',
    text: 'A brand refresh built around a clearer position, a more confident visual language, and a consistent toolkit for digital touchpoints.',
    image: images.workNorthline,
    alt: 'A sketchbook of early identity drawings with a pencil',
  },
  {
    client: 'Everwell',
    tags: ['Digital Marketing', 'Paid Media'],
    title: 'Campaigns with Purpose',
    text: 'A coordinated digital campaign concept designed to connect audience insight, useful content, and paid media into one focused customer journey.',
    image: images.workEverwell,
    alt: 'A team planning around a whiteboard in a bright studio',
  },
  {
    client: 'Form & Field',
    tags: ['Media Planning', 'Analytics'],
    title: 'A Smarter Media Mix',
    text: 'A channel planning project exploring how better budget allocation and a more consistent reporting rhythm can support sustainable growth.',
    image: images.workFormField,
    alt: 'A laptop displaying analytics charts',
  },
]

export const testimonials = [
  {
    quote:
      'parallax helped us get clear on what mattered most. The strategy gave our team a stronger direction and made every next step easier to prioritize.',
    name: 'Jordan Lee',
    role: 'Marketing Lead',
    image: images.jordan,
  },
  {
    quote:
      'The process felt collaborative from day one. We had a clear plan, thoughtful creative, and reporting that made the work easy to understand.',
    name: 'Taylor Morgan',
    role: 'Founder',
    image: images.taylor,
  },
]

export const plans = [
  {
    name: 'Starter',
    price: '$1,500',
    unit: '/ project',
    blurb: 'For teams that need a clear starting point.',
    features: [
      'Brand and channel review',
      'Focused campaign or launch plan',
      'Core messaging recommendations',
      'Action roadmap',
      'One review session',
    ],
  },
  {
    name: 'Momentum',
    price: '$3,200',
    unit: '/ project',
    blurb: 'For businesses ready to build consistency.',
    featured: true,
    features: [
      'Strategy workshop',
      'Multi-channel campaign plan',
      'Creative direction and key assets',
      'Measurement framework',
      'Two review sessions',
    ],
  },
  {
    name: 'Scale',
    price: 'Custom',
    unit: 'scope & pricing',
    blurb: 'For teams with broader goals and ongoing needs.',
    features: [
      'Integrated growth strategy',
      'Multi-channel planning and execution',
      'Creative testing roadmap',
      'Reporting and optimization cadence',
      'Dedicated project lead',
    ],
  },
]

export const faqs = [
  {
    question: 'What kind of businesses do you work with?',
    answer:
      "We work with growing businesses, established teams, and ambitious founders who want clearer positioning and more effective marketing. We'll assess fit during an initial conversation.",
  },
  {
    question: 'Can you support one project rather than an ongoing retainer?',
    answer:
      'Yes. We can scope a focused engagement such as a brand strategy, identity project, campaign plan, or marketing audit.',
  },
  {
    question: 'How do you measure success?',
    answer:
      'We agree on meaningful goals at the beginning, then track relevant indicators such as qualified leads, conversion rate, engagement, acquisition cost, or campaign efficiency—depending on the project.',
  },
  {
    question: 'How soon can we get started?',
    answer:
      "Timing depends on scope and availability. After an introductory call, we'll share a proposed timeline and clear next steps.",
  },
  {
    question: 'Do you work with in-house teams?',
    answer:
      'Absolutely. We can work alongside your marketing, product, sales, or creative team, with responsibilities agreed at the start.',
  },
]

export const posts = [
  {
    category: 'Marketing Strategy',
    read: '5 min read',
    title: 'Why Marketing Needs a Strategy Before a Bigger Budget',
    excerpt:
      "More spend won't fix a message that isn't clear. Start by aligning your audience, offer, and channels before you scale.",
    image: images.blogStrategy,
    alt: 'A laptop and coffee on a wooden desk',
  },
  {
    category: 'Brand Strategy',
    read: '4 min read',
    title: 'Design That Makes a Brand Easier to Choose',
    excerpt:
      'A strong identity does more than look good. It helps people recognize your value and understand what sets you apart.',
    image: images.blogBrand,
    alt: 'A corridor of saturated colour panels',
  },
  {
    category: 'Media Planning',
    read: '6 min read',
    title: 'Media Planning: Make Every Channel Earn Its Place',
    excerpt:
      'Connect audience behavior, channel selection, budget, and measurement to make a more intentional media mix.',
    image: images.blogMedia,
    alt: 'A team meeting around a boardroom table',
  },
]
