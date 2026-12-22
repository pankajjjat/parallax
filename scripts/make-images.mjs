// Downloads the studio photography once, then writes the responsive WebP
// variants used by the site. Needs curl and ImageMagick; the results are
// committed, so a normal build never runs this.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'public/images')
const ogDir = join(root, 'public/og')
const cache = join(root, 'node_modules/.cache/parallax-photos')
mkdirSync(out, { recursive: true })
mkdirSync(ogDir, { recursive: true })
mkdirSync(cache, { recursive: true })

// Photography from Unsplash, used under the Unsplash License.
const specs = [
  { name: 'hero', id: 'photo-1522071820081-009f0129c71c', widths: [800, 1600, 2000] },
  { name: 'cta', id: 'photo-1556761175-5973dc0f32e7', widths: [800, 1600, 2000] },
  { name: 'approachA', id: 'photo-1531403009284-440f080d1e12', widths: [450, 900] },
  { name: 'approachB', id: 'photo-1524634126442-357e0eac3c14', widths: [400, 800] },
  { name: 'offerDigital', id: 'photo-1551288049-bebda4e38f71', widths: [600, 1100] },
  { name: 'offerIdentity', id: 'photo-1611532736597-de2d4265fba3', widths: [600, 1100] },
  { name: 'offerStrategy', id: 'photo-1552664730-d307ca884978', widths: [600, 1100] },
  { name: 'offerMedia', id: 'photo-1454165804606-c3d57bc86b40', widths: [600, 1100] },
  { name: 'workA', id: 'photo-1523726491678-bf852e717f6a', widths: [600, 1200] },
  { name: 'workB', id: 'photo-1557804506-669a67965ba0', widths: [600, 1200] },
  { name: 'postA', id: 'photo-1499750310107-5fef28a66643', widths: [450, 900] },
  { name: 'postB', id: 'photo-1502691876148-a84978e59af8', widths: [450, 900] },
]

for (const spec of specs) {
  const master = join(cache, `${spec.name}.jpg`)
  if (!existsSync(master)) {
    execFileSync('curl', [
      '-fsSL',
      `https://images.unsplash.com/${spec.id}?auto=format&fit=max&w=2400&q=90`,
      '-o',
      master,
    ])
  }
  for (const width of spec.widths) {
    execFileSync('magick', [
      master,
      '-resize',
      `${width}x`,
      '-strip',
      '-quality',
      '80',
      join(out, `${spec.name}-${width}.webp`),
    ])
  }
  execFileSync('magick', [
    join(out, `${spec.name}-${spec.widths.at(-1)}.webp`),
    '-resize',
    '1200x630^',
    '-gravity',
    'center',
    '-extent',
    '1200x630',
    join(ogDir, `${spec.name}.png`),
  ])
  console.log(`${spec.name}: ${spec.widths.join(', ')} + og`)
}

rmSync(cache, { recursive: true, force: true })
console.log('Done.')
