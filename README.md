# Parallax

A one-page 3D digital marketing site for the fictional studio Parallax.

- Plain HTML, CSS and JavaScript, no build step.
- `scene.js` renders the hero field with three.js (vendored in `vendor/`, so it works offline).
- The depth cube and service-card tilt are CSS 3D.
- Fonts come from Google Fonts; everything else is local.

## Run it

Any static server works:

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly will not load the 3D scene: ES modules need a server.

## Deploy to Vercel

```sh
npx vercel
```

It is static output, so no framework preset or build command is needed.

## Replace before going live

- `hello@parallax.studio` in the contact form, footer and `main.js`
- the social links in the footer
- the brand name and copy
