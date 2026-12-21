import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { services, work, posts } from '../src/content.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const ORIGIN = 'https://parallax.example'
const OG_IMAGE =
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&h=630&q=80'
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=80'

const esc = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const routes = [
  {
    path: '/',
    page: 'home',
    title: 'PARALLAX - Marketing for real estate & mortgage brands',
    description:
      'Strategy-led marketing for real estate and mortgage teams: brand strategy, design, and campaigns that earn trust and generate qualified leads.',
    preloadHero: true,
  },
  {
    path: '/services/',
    page: 'services',
    title: 'Services - Real estate and mortgage marketing | PARALLAX',
    description:
      'Real estate marketing, mortgage lead generation, brand and trust, and media planning for property and lending teams.',
  },
  ...services.map((service) => ({
    path: `/services/${service.slug}/`,
    page: 'service',
    slug: service.slug,
    title: `${service.title} | PARALLAX`,
    description: service.short,
  })),
  {
    path: '/work/',
    page: 'work',
    title: 'Work - Case studies | PARALLAX',
    description:
      'Selected marketing work with real estate brokerages and mortgage teams, described honestly.',
  },
  ...work.map((project) => ({
    path: `/work/${project.slug}/`,
    page: 'work-item',
    slug: project.slug,
    title: `${project.title} - ${project.client} | PARALLAX`,
    description: project.summary,
  })),
  {
    path: '/about/',
    page: 'about',
    title: 'About - Founder-led marketing studio | PARALLAX',
    description:
      'Parallax is a strategy-led marketing and brand growth studio for real estate and mortgage companies, founded by Kaushal Sharma and Pankaj Singh.',
  },
  {
    path: '/insights/',
    page: 'insights',
    title: 'Insights - Real estate and mortgage marketing notes | PARALLAX',
    description:
      'Short, practical notes on property and lending marketing from the Parallax studio.',
  },
  ...posts.map((post) => ({
    path: `/insights/${post.slug}/`,
    page: 'post',
    slug: post.slug,
    title: `${post.title} | PARALLAX`,
    description: post.excerpt,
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
]

const organization = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${ORIGIN}/#organization`,
  name: 'PARALLAX',
  description: 'A strategy-led marketing and brand growth studio for real estate and mortgage companies.',
  url: `${ORIGIN}/`,
  logo: `${ORIGIN}/favicon.svg`,
  image: OG_IMAGE,
  priceRange: '$$',
  areaServed: 'Worldwide',
  knowsAbout: ['Real estate marketing', 'Mortgage marketing', 'Brand strategy', 'Media planning'],
  founder: [
    { '@type': 'Person', name: 'Kaushal Sharma' },
    { '@type': 'Person', name: 'Pankaj Singh' },
  ],
}

function shell({ path, page, slug = '', title, description, preloadHero = false }) {
  const canonical = `${ORIGIN}${path}`
  const slugAttr = slug ? ` data-slug="${slug}"` : ''

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta name="theme-color" content="#f4efe5" />
    <meta name="color-scheme" content="light" />
    <meta name="robots" content="index, follow" />
    <meta name="author" content="PARALLAX" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="canonical" href="${canonical}" />

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="PARALLAX" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${OG_IMAGE.replace(/&/g, '&amp;')}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="A PARALLAX team collaborating around a studio table" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${OG_IMAGE.replace(/&/g, '&amp;')}" />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="preconnect" href="https://images.unsplash.com" />
${preloadHero ? `    <link rel="preload" as="image" fetchpriority="high" href="${HERO_IMAGE.replace(/&/g, '&amp;')}" />\n` : ''}    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600&display=swap"
      rel="stylesheet"
    />

    <script type="application/ld+json">
${JSON.stringify(organization, null, 2)}
    </script>
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to content</a>
    <div id="root" data-page="${page}"${slugAttr}></div>
    <noscript>parallax needs JavaScript enabled to display this page.</noscript>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`
}

for (const route of routes) {
  const target = join(root, route.path, 'index.html')
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, shell(route))
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${ORIGIN}${route.path}</loc>
    <lastmod>${today}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`
writeFileSync(join(root, 'public/sitemap.xml'), sitemap)

console.log(`Generated ${routes.length} pages and the sitemap.`)
