import { routes } from './routes.mjs'
import { services, work, posts, faqs } from '../src/content/index.js'

const errors = []

function unique(values, label) {
  const seen = new Set()
  for (const value of values) {
    if (seen.has(value)) errors.push(`Duplicate ${label}: ${value}`)
    seen.add(value)
  }
}

unique(routes.map((route) => route.path), 'route')
unique(services.map((service) => service.slug), 'service slug')
unique(work.map((project) => project.slug), 'work slug')
unique(posts.map((post) => post.slug), 'post slug')

for (const route of routes) {
  if (!route.title) errors.push(`${route.path}: missing title`)
  if (route.title?.length > 65) errors.push(`${route.path}: title is ${route.title.length} chars`)
  if (!route.description) errors.push(`${route.path}: missing description`)
  else if (route.description.length < 40 || route.description.length > 170) {
    errors.push(`${route.path}: description is ${route.description.length} chars`)
  }
}

for (const service of services) {
  if (!service.image || !service.alt) errors.push(`Service ${service.slug}: missing image or alt`)
  if (!service.includes?.length) errors.push(`Service ${service.slug}: no includes`)
  if (!service.outcomes?.length) errors.push(`Service ${service.slug}: no outcomes`)
}

for (const project of work) {
  if (!project.image || !project.alt) errors.push(`Work ${project.slug}: missing image or alt`)
  if (!project.results?.length) errors.push(`Work ${project.slug}: no results`)
}

for (const post of posts) {
  if (!post.image || !post.alt) errors.push(`Post ${post.slug}: missing image or alt`)
  if (!post.body?.length) errors.push(`Post ${post.slug}: empty body`)
}

for (const faq of faqs) {
  if (!faq.question || !faq.answer) errors.push('FAQ: incomplete item')
}

for (const route of routes.filter((item) => item.slug)) {
  const list =
    route.page === 'service' ? services : route.page === 'work-item' ? work : posts
  if (!list.some((item) => item.slug === route.slug)) {
    errors.push(`${route.path}: slug "${route.slug}" not found in content`)
  }
}

if (errors.length) {
  console.error(`Check failed with ${errors.length} problem(s):`)
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}

console.log(
  `Checked ${routes.length} routes, ${services.length} services, ${work.length} case studies and ${posts.length} posts.`,
)
