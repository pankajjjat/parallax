import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { routes } from './routes.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')

const vite = await createServer({
  root,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx')
  let count = 0

  for (const route of routes) {
    const file = route.path.endsWith('.html')
      ? join(dist, route.path)
      : join(dist, route.path, 'index.html')
    if (!existsSync(file)) {
      console.warn(`No build output for ${route.path}, skipped.`)
      continue
    }

    const html = readFileSync(file, 'utf8')
    const markup = render(route.page, route.slug ?? '')
    const next = html.replace(/(<div id="root"[^>]*>)<\/div>/, (_, open) => `${open}${markup}</div>`)
    if (next === html) {
      console.warn(`No root placeholder in ${file}, skipped.`)
      continue
    }

    writeFileSync(file, next)
    count += 1
  }

  console.log(`Prerendered ${count} pages.`)
} finally {
  await vite.close()
}
