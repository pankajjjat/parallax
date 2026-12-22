import { services, work, posts } from '../src/content/index.js'

const short = (value, max = 60) =>
  value.length <= max ? value : `${value.slice(0, max - 1).trimEnd()}\u2026`

const withBrand = (title, max = 60) => {
  const full = `${title} | PARALLAX`
  return full.length <= max ? full : short(title, max)
}

export const routes = [
  {
    path: '/',
    page: 'home',
    title: 'PARALLAX - Real estate & mortgage marketing',
    description:
      'Strategy-led marketing for real estate and mortgage teams: brand strategy, design, and campaigns that earn trust and generate qualified leads.',
    preloadHero: true,
  },
  {
    path: '/services/',
    page: 'services',
    title: 'Services - Real estate & mortgage marketing | PARALLAX',
    description:
      'Real estate marketing, mortgage lead generation, brand and trust, and media planning for property and lending teams.',
  },
  ...services.map((service) => ({
    path: `/services/${service.slug}/`,
    page: 'service',
    slug: service.slug,
    title: withBrand(service.title),
    description: service.short,
    image: service.image,
    imageAlt: service.alt,
  })),
  {
    path: '/work/',
    page: 'work',
    title: 'Work - Real estate & mortgage case studies | PARALLAX',
    description:
      'Selected marketing work with real estate brokerages and mortgage teams, described honestly.',
  },
  ...work.map((project) => ({
    path: `/work/${project.slug}/`,
    page: 'work-item',
    slug: project.slug,
    title: `${project.client} case study | PARALLAX`,
    description: project.summary,
    image: project.image,
    imageAlt: project.alt,
  })),
  {
    path: '/about/',
    page: 'about',
    title: 'About - Marketing studio for real estate | PARALLAX',
    description:
      'Parallax is a strategy-led marketing and brand growth studio for real estate and mortgage companies: brand strategy, design and campaigns.',
  },
  {
    path: '/insights/',
    page: 'insights',
    title: 'Insights - Real estate & mortgage marketing | PARALLAX',
    description:
      'Short, practical notes on property and lending marketing from the Parallax studio.',
  },
  ...posts.map((post) => ({
    path: `/insights/${post.slug}/`,
    page: 'post',
    slug: post.slug,
    title: withBrand(post.title),
    description: post.excerpt,
    image: post.image,
    imageAlt: post.alt,
  })),
  {
    path: '/careers/',
    page: 'careers',
    title: 'Careers - Join the studio | PARALLAX',
    description:
      'Open roles at Parallax, a small, senior marketing studio for real estate and mortgage clients.',
  },
  {
    path: '/contact/',
    page: 'contact',
    title: 'Contact - Start a project | PARALLAX',
    description:
      'Tell us about your market, your team, and the challenge. Parallax works with real estate and mortgage companies.',
  },
  {
    path: '/privacy/',
    page: 'privacy',
    title: 'Privacy Policy | PARALLAX',
    description:
      'How Parallax handles the information you share through this site: what we collect, why, how long we keep it, and the choices you have.',
  },
  {
    path: '/terms/',
    page: 'terms',
    title: 'Terms & Conditions | PARALLAX',
    description:
      'The terms for using the Parallax website, and how project engagements are agreed in writing before work starts.',
  },
  {
    path: '/404.html',
    page: 'not-found',
    title: 'Page not found | PARALLAX',
    description: 'The page you were looking for is not here.',
    noindex: true,
  },
]
