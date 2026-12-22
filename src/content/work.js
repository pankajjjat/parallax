import { images } from './images.js'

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
