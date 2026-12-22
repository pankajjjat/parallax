import { images } from './images.js'

export const services = [
  {
    slug: 'real-estate-marketing',
    title: 'Real Estate Marketing',
    short:
      'Fill your pipeline for listings, buyer and seller clients, and new developments with campaigns that run end to end.',
    intro:
      'Real estate is local, personal, and fast-moving. We build campaigns around the way people actually search for a home: a clear listing story, strong photography direction, paid and organic reach, and a simple path to a showing request.',
    diagram: 'buyer',
    forWho: [
      'Brokerages with more than one office',
      'Developers launching a new community',
      'Agent teams that need one consistent listing playbook',
    ],
    kpis: [
      { label: 'Showing requests', text: 'Qualified buyers who book a time, not just clicks.' },
      {
        label: 'Cost per appointment',
        text: 'What it takes to get a serious buyer or seller on the calendar.',
      },
      {
        label: 'Listing-to-close time',
        text: 'Whether the campaign is helping homes move, not just look busy.',
      },
    ],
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
    diagram: 'borrower',
    forWho: [
      'Bank mortgage departments and independent lenders',
      'Loan officers building a personal brand',
      'Lenders entering a new market or product line',
    ],
    kpis: [
      {
        label: 'Cost per qualified borrower',
        text: 'Measured after a short qualifying step, not at form fill.',
      },
      {
        label: 'Application starts',
        text: 'The bridge between interest and a real conversation.',
      },
      {
        label: 'Speed to first contact',
        text: 'How fast a lead reaches the person who will call them.',
      },
    ],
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
    diagram: 'trust',
    forWho: [
      'Brokerages and lenders that look different in every channel',
      'Teams recruiting agents or loan officers',
      'Companies after a merger, rename, or new leader',
    ],
    kpis: [
      { label: 'Recognition', text: 'Whether people in your market know the name.' },
      {
        label: 'Creative approval time',
        text: 'How much faster compliant work gets out the door.',
      },
      {
        label: 'Template adoption',
        text: 'Whether agents and officers actually use the system.',
      },
    ],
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
    diagram: 'measurement',
    forWho: [
      'Teams spending real budget without a clear view',
      'Marketing leaders who have to defend a number',
      'Lenders expanding into new markets',
    ],
    kpis: [
      {
        label: 'Blended cost per lead',
        text: 'One number for the whole mix, tracked over time.',
      },
      {
        label: 'Channel contribution',
        text: 'What each channel actually adds, not just what it claims.',
      },
      {
        label: 'Budget pacing',
        text: 'Whether spend is landing when the market needs it.',
      },
    ],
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
