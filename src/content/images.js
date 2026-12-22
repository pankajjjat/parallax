const photo = (id, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`

export function srcSet(url, widths) {
  return widths
    .map((width) => `${url.replace(/([?&])w=\d+/, `$1w=${width}`)} ${width}w`)
    .join(', ')
}

export const images = {
  hero: photo('photo-1522071820081-009f0129c71c', 2000),
  approachA: photo('photo-1531403009284-440f080d1e12', 900),
  approachB: photo('photo-1524634126442-357e0eac3c14', 800),
  offerDigital: photo('photo-1551288049-bebda4e38f71', 1100),
  offerIdentity: photo('photo-1611532736597-de2d4265fba3', 1100),
  offerStrategy: photo('photo-1552664730-d307ca884978', 1100),
  offerMedia: photo('photo-1454165804606-c3d57bc86b40', 1100),
  workA: photo('photo-1523726491678-bf852e717f6a', 1200),
  workB: photo('photo-1557804506-669a67965ba0', 1200),
  postA: photo('photo-1499750310107-5fef28a66643', 900),
  postB: photo('photo-1502691876148-a84978e59af8', 900),
  cta: photo('photo-1556761175-5973dc0f32e7', 2000),
}
