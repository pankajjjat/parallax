// Local, pre-optimized WebP imagery. Regenerate the files with `npm run images`
// (needs ImageMagick); a normal build only serves what is already in public/images.
const photo = (name, width) => `/images/${name}-${width}.webp`

export function srcSet(url, widths) {
  const match = url.match(/^(\/images\/.+)-\d+\.webp$/)
  if (!match) return undefined
  return widths.map((width) => `${match[1]}-${width}.webp ${width}w`).join(', ')
}

export const images = {
  hero: photo('hero', 2000),
  approachA: photo('approachA', 900),
  approachB: photo('approachB', 800),
  offerDigital: photo('offerDigital', 1100),
  offerIdentity: photo('offerIdentity', 1100),
  offerStrategy: photo('offerStrategy', 1100),
  offerMedia: photo('offerMedia', 1100),
  workA: photo('workA', 1200),
  workB: photo('workB', 1200),
  postA: photo('postA', 900),
  postB: photo('postB', 900),
  cta: photo('cta', 2000),
}
