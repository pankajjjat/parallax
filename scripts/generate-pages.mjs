import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { routes } from './routes.mjs'
import { services, work, posts, images, faqs, srcSet } from '../src/content/index.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const ORIGIN = (process.env.SITE_ORIGIN ?? 'https://parallax-one-eta.vercel.app').replace(/\/$/, '')
const OG_IMAGE = `${ORIGIN}/og/parallax.png`
const HERO_IMAGE = images.hero
const BRAND_ALT =
  'The PARALLAX brand card: cream background, a vermilion accent, and the wordmark above a marketing headline'

const esc = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const organization = {
  '@type': 'ProfessionalService',
  '@id': `${ORIGIN}/#organization`,
  name: 'PARALLAX',
  description:
    'A strategy-led marketing and brand growth studio for real estate and mortgage companies.',
  url: `${ORIGIN}/`,
  logo: `${ORIGIN}/favicon.svg`,
  image: OG_IMAGE,
  priceRange: '$$',
  areaServed: 'Worldwide',
  knowsAbout: ['Real estate marketing', 'Mortgage marketing', 'Brand strategy', 'Media planning'],
}

const website = {
  '@type': 'WebSite',
  '@id': `${ORIGIN}/#website`,
  url: `${ORIGIN}/`,
  name: 'PARALLAX',
  publisher: { '@id': `${ORIGIN}/#organization` },
}

const breadcrumb = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, url], index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    ...(url ? { item: url } : {}),
  })),
})

const faqSchema = {
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
}

const publisher = { '@id': `${ORIGIN}/#organization` }

function pageSchema(route) {
  const url = `${ORIGIN}${route.path}`

  switch (route.page) {
    case 'home':
      return [website, faqSchema]
    case 'service': {
      const service = services.find((item) => item.slug === route.slug)
      if (!service) return []
      return [
        {
          '@type': 'Service',
          name: service.title,
          description: service.short,
          url,
          serviceType: service.title,
          provider: publisher,
          areaServed: 'Worldwide',
        },
        breadcrumb([['Home', `${ORIGIN}/`], ['Services', `${ORIGIN}/services/`], [service.title]]),
        faqSchema,
      ]
    }
    case 'work-item': {
      const project = work.find((item) => item.slug === route.slug)
      if (!project) return []
      return [
        {
          '@type': 'Article',
          headline: project.title,
          description: project.summary,
          url,
          image: project.image,
          about: project.client,
          author: publisher,
          publisher,
          mainEntityOfPage: url,
        },
        breadcrumb([['Home', `${ORIGIN}/`], ['Work', `${ORIGIN}/work/`], [project.client]]),
      ]
    }
    case 'post': {
      const post = posts.find((item) => item.slug === route.slug)
      if (!post) return []
      return [
        {
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          url,
          image: post.image,
          datePublished: post.date,
          author: publisher,
          publisher,
          mainEntityOfPage: url,
        },
        breadcrumb([['Home', `${ORIGIN}/`], ['Insights', `${ORIGIN}/insights/`], [post.title]]),
      ]
    }
    case 'services':
      return [
        { '@type': 'CollectionPage', name: 'Services', url, isPartOf: { '@id': `${ORIGIN}/#website` } },
        breadcrumb([['Home', `${ORIGIN}/`], ['Services', url]]),
      ]
    case 'work':
      return [
        { '@type': 'CollectionPage', name: 'Work', url, isPartOf: { '@id': `${ORIGIN}/#website` } },
        breadcrumb([['Home', `${ORIGIN}/`], ['Work', url]]),
      ]
    case 'insights':
      return [
        { '@type': 'Blog', name: 'PARALLAX Insights', url, publisher },
        breadcrumb([['Home', `${ORIGIN}/`], ['Insights', url]]),
      ]
    case 'about':
      return [
        { '@type': 'AboutPage', url, about: publisher },
        breadcrumb([['Home', `${ORIGIN}/`], ['About', url]]),
      ]
    case 'contact':
      return [
        { '@type': 'ContactPage', url },
        breadcrumb([['Home', `${ORIGIN}/`], ['Contact', url]]),
      ]
    case 'careers':
      return [
        { '@type': 'WebPage', name: 'Careers', url, isPartOf: { '@id': `${ORIGIN}/#website` } },
        breadcrumb([['Home', `${ORIGIN}/`], ['Careers', url]]),
      ]
    case 'privacy':
    case 'terms':
      return [
        { '@type': 'WebPage', name: route.title, url, isPartOf: { '@id': `${ORIGIN}/#website` } },
        breadcrumb([['Home', `${ORIGIN}/`], [route.title.replace(' | PARALLAX', '')]]),
      ]
    default:
      return []
  }
}

const ogFrom = (url) => {
  const match = url.match(/\/images\/([a-zA-Z]+)-\d+\.webp$/)
  return match ? `${ORIGIN}/og/${match[1]}.png` : OG_IMAGE
}

function shell(route) {
  const {
    path,
    page,
    slug = '',
    title,
    description,
    preloadHero = false,
    noindex = false,
    image,
    imageAlt,
  } = route
  const canonical = `${ORIGIN}${path}`
  const slugAttr = slug ? ` data-slug="${slug}"` : ''
  const ogImage = image ? ogFrom(image) : OG_IMAGE
  const ogAlt = imageAlt ?? BRAND_ALT
  const ogType = page === 'post' ? 'article' : 'website'
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [organization, ...pageSchema(route)],
  }

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta name="theme-color" content="#f4efe5" />
    <meta name="color-scheme" content="light" />
    <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow'}" />
    <meta name="author" content="PARALLAX" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="alternate" type="application/rss+xml" title="PARALLAX Insights" href="/feed.xml" />
${noindex ? '' : `    <link rel="canonical" href="${canonical}" />\n`}
    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="PARALLAX" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${esc(ogImage)}" />
    <meta property="og:image:alt" content="${esc(ogAlt)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${esc(ogImage)}" />
    <meta name="twitter:image:alt" content="${esc(ogAlt)}" />

    <link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/fonts/space-grotesk.woff2" as="font" type="font/woff2" crossorigin />
${preloadHero ? `    <link rel="preload" as="image" fetchpriority="high" href="${esc(HERO_IMAGE)}" imagesrcset="${esc(srcSet(HERO_IMAGE, [800, 1600, 2000]))}" imagesizes="100vw" />\n` : ''}
    <script type="application/ld+json">
${JSON.stringify(graph, null, 2)}
    </script>
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to content</a>
    <div id="root" data-page="${page}"${slugAttr}></div>
    <noscript>PARALLAX works best with JavaScript enabled. Every page is readable without it, but the interactive parts are not.</noscript>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`
}

for (const route of routes) {
  const target = route.path.endsWith('.html')
    ? join(root, route.path)
    : join(root, route.path, 'index.html')
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, shell(route))
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .filter((route) => !route.noindex)
  .map(
    (route) => `  <url>
    <loc>${ORIGIN}${route.path}</loc>
  </url>`,
  )
  .join('\n')}
</urlset>
`
writeFileSync(join(root, 'public/sitemap.xml'), sitemap)
writeFileSync(
  join(root, 'public/robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`,
)

const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>PARALLAX Insights</title>
    <link>${ORIGIN}/insights/</link>
    <description>Notes on real estate marketing, lending, and brand from the Parallax studio.</description>
    <language>en-us</language>
${posts
  .map(
    (post) => `    <item>
      <title>${esc(post.title)}</title>
      <link>${ORIGIN}/insights/${post.slug}/</link>
      <guid>${ORIGIN}/insights/${post.slug}/</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${esc(post.excerpt)}</description>
    </item>`,
  )
  .join('\n')}
  </channel>
</rss>
`
writeFileSync(join(root, 'public/feed.xml'), feed)

console.log(`Generated ${routes.length} pages, the sitemap and robots.txt.`)
