import { useEffect, useRef, useState } from 'react'
import { Container, BrandMark } from './Ui.jsx'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Insights', href: '#insights' },
  { label: 'Careers', href: '#contact' },
]

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
      <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!open) return

    menuRef.current?.querySelector('a')?.focus()
    document.body.style.overflow = 'hidden'

    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/80 backdrop-blur-xl">
      <Container>
        <div className="flex h-16 items-center justify-between gap-6 md:h-20">
          <a
            href="#top"
            aria-label="PARALLAX - home"
            className="group flex items-center gap-2.5"
          >
            <BrandMark className="h-6 w-6 text-ink transition-transform duration-300 group-hover:-rotate-6 md:h-7 md:w-7" />
            <span className="font-display text-xl font-semibold uppercase leading-none tracking-[0.02em] md:text-2xl">
              PARALLAX
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-ink/70 transition-colors duration-200 hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-ink hover:text-cream sm:inline-flex"
            >
              Start a Project
            </a>
            <button
              type="button"
              ref={toggleRef}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 transition-colors duration-200 hover:border-ink lg:hidden"
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </Container>

      {open && (
        <div id="mobile-menu" ref={menuRef} className="border-t border-ink/10 bg-cream lg:hidden">
          <Container className="py-5">
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-ink/10 py-4 font-display text-2xl leading-none"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-medium text-ink"
            >
              Start a Project
            </a>
          </Container>
        </div>
      )}
    </header>
  )
}
