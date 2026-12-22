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

function FooterColumn({ title, links }) {
  return (
    <div>
      <h2 className="text-sm font-medium text-cream">{title}</h2>
      <ul className="mt-4 space-y-1 text-sm text-cream/60">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-cream"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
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
              className="mt-2 inline-flex min-h-11 items-center text-sm text-cream underline decoration-cream/30 underline-offset-4 transition-colors duration-200 hover:decoration-cream"
            >
              Contact the studio
            </a>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-14 select-none overflow-hidden pb-1 font-display text-[clamp(4.5rem,16.5vw,15rem)] font-semibold uppercase leading-[0.78] tracking-[-0.05em] text-cream/10 md:mt-20"
        >
          Parallax
        </p>

        <div className="mt-8 flex flex-col gap-2 border-t border-cream/15 pt-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Parallax Studio. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6">
            <a
              href="/privacy/"
              className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-cream"
            >
              Privacy Policy
            </a>
            <a
              href="/terms/"
              className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-cream"
            >
              Terms &amp; Conditions
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-cream"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </Container>
    </footer>
  )
}
