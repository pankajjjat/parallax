import { useEffect, useRef, useState } from 'react'
import { Container, BrandMark } from './Ui.jsx'

const explore = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'Work', href: '/work/' },
  { label: 'About', href: '/about/' },
  { label: 'Insights', href: '/insights/' },
  { label: 'Careers', href: '/careers/' },
  { label: 'Contact', href: '/contact/' },
]

const legalCopy = {
  privacy: {
    title: 'Privacy Policy',
    body: 'We collect only what you send us: your email if you subscribe, and the details you share when you contact us. We never sell it. Contact details for data requests will be published at launch.',
  },
  terms: {
    title: 'Terms & Conditions',
    body: 'This site is a studio showcase. Project work is agreed in writing before it starts, and the terms for each engagement are set out in that agreement.',
  },
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h2 className="text-sm font-medium text-cream">{title}</h2>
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
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_0.7fr_1fr]">
          <div>
            <a href="/" className="inline-flex items-center gap-3">
              <BrandMark className="h-8 w-8 text-cream" />
              <span className="font-display text-4xl font-semibold uppercase leading-none tracking-[0.02em]">
                PARALLAX
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
              Parallax is a strategy-led marketing and brand growth studio for real estate and
              mortgage teams.
            </p>
          </div>

          <FooterColumn title="Explore" links={explore} />

          <div>
            <h2 className="text-sm font-medium text-cream">Contact</h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              Email, phone, social profiles and our studio address will be published after
              launch. Until then, the contact form is the best way to reach us.
            </p>
            <a
              href="/contact/"
              className="mt-4 inline-block text-sm text-cream underline decoration-cream/30 underline-offset-4 transition-colors duration-200 hover:decoration-cream"
            >
              Contact the studio
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/15 pt-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Parallax Studio. All rights reserved.</p>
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
