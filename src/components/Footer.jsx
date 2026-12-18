import { useEffect, useRef, useState } from 'react'
import { Container, BrandMark } from './Ui.jsx'

const explore = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
]

const company = [
  { label: 'Pricing', href: '#pricing' },
  { label: 'Insights', href: '#insights' },
  { label: 'Careers', href: '#contact' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    path: (
      <path
        d="M4.5 9h3v10.5h-3V9Zm1.5-4.6a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5ZM10.5 9h3v1.5c.5-.9 1.7-1.8 3.4-1.8 2.6 0 3.6 1.6 3.6 4.4v6.4h-3v-5.7c0-1.4-.5-2.3-1.8-2.3-1.1 0-1.8.8-2 1.5-.1.2-.2.6-.2.9v5.6h-3V9Z"
        fill="currentColor"
        stroke="none"
      />
    ),
  },
  {
    label: 'X',
    href: 'https://x.com',
    path: (
      <path
        d="M18.9 2H22l-6.8 7.8L23 22h-6.3l-4.9-6.4L6.2 22H3l7.3-8.3L1 2h6.4l4.4 5.9L18.9 2Zm-1.1 18h1.7L6.9 3.9H5.1L17.8 20Z"
        fill="currentColor"
        stroke="none"
      />
    ),
  },
]

const legalCopy = {
  privacy: {
    title: 'Privacy Policy',
    body: 'We collect only what you send us: your email if you subscribe, and the details you share when you contact us. We never sell it. Email hello@parallax.example to have your details removed.',
  },
  terms: {
    title: 'Terms & Conditions',
    body: 'This site is a studio showcase. Project work is agreed in writing before it starts, and the terms for each engagement are set out in that agreement.',
  },
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="text-sm font-medium text-cream">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm text-cream/60">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} className="transition-colors duration-200 hover:text-cream">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  const [legal, setLegal] = useState(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    if (legal) dialogRef.current?.showModal()
  }, [legal])

  return (
    <footer className="bg-ink text-cream">
      <Container className="pb-8 pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.6fr_0.6fr_1.1fr]">
          <div>
            <a href="#top" className="inline-flex items-center gap-3">
              <BrandMark className="h-8 w-8 text-cream" />
              <span className="font-display text-4xl font-semibold uppercase leading-none tracking-[0.02em]">
                PARALLAX
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
              parallax is a strategy-led marketing and brand growth studio helping businesses
              connect clear thinking with creative execution.
            </p>
            <ul className="mt-6 flex gap-2">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`parallax on ${social.label}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream/70 transition-colors duration-200 hover:border-cream hover:text-cream"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="h-4 w-4">
                      {social.path}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <FooterColumn title="Explore" links={explore} />
          <FooterColumn title="Company" links={company} />

          <div>
            <h3 className="text-sm font-medium text-cream">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/60">
              <li>
                <a href="mailto:hello@parallax.example" className="transition-colors duration-200 hover:text-cream">
                  hello@parallax.example
                </a>
              </li>
              <li>
                <a href="tel:+15550102480" className="transition-colors duration-200 hover:text-cream">
                  +1 (555) 010-2480
                </a>
              </li>
              <li>
                120 Market Street, Suite 400
                <br />
                New York, NY 10005
              </li>
              <li>Monday-Friday, 9:00 AM-5:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/15 pt-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 parallax Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <button type="button" onClick={() => setLegal('privacy')} className="transition-colors duration-200 hover:text-cream">
              Privacy Policy
            </button>
            <button type="button" onClick={() => setLegal('terms')} className="transition-colors duration-200 hover:text-cream">
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </Container>

      <dialog
        ref={dialogRef}
        onClose={() => setLegal(null)}
        aria-labelledby="legal-title"
        className="m-auto w-[min(92vw,34rem)] rounded-3xl border border-ink/15 bg-paper p-0 text-ink"
      >
        {legal && (
          <div className="p-6 md:p-8">
            <div className="flex items-start justify-between gap-6">
              <h2 id="legal-title" className="font-display text-2xl font-medium">
                {legalCopy[legal].title}
              </h2>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/20 transition-colors duration-200 hover:border-ink"
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
                  <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">{legalCopy[legal].body}</p>
          </div>
        )}
      </dialog>
    </footer>
  )
}
