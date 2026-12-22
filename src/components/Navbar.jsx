import { useEffect, useRef, useState } from 'react'
import { Container, BrandMark } from './Ui.jsx'

const links = [
  { label: 'Services', href: '/services/' },
  { label: 'Work', href: '/work/' },
  { label: 'About', href: '/about/' },
  { label: 'Insights', href: '/insights/' },
  { label: 'Careers', href: '/careers/' },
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
  const barRef = useRef(null)
  const path = typeof window === 'undefined' ? '/' : window.location.pathname
  const isActive = (href) => (href === '/' ? path === '/' : path.startsWith(href))

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress.toFixed(3)})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    menuRef.current?.querySelector('a')?.focus()
    document.documentElement.style.overflow = 'hidden'
    const background = [...document.querySelectorAll('main, footer')]
    background.forEach((element) => {
      element.inert = true
    })

    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (event.key !== 'Tab') return

      const items = [
        toggleRef.current,
        ...(menuRef.current?.querySelectorAll('a[href], button:not([disabled])') ?? []),
      ].filter(Boolean)
      if (!items.length) return

      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      background.forEach((element) => {
        element.inert = false
      })
    }
  }, [open])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onChange = (event) => {
      if (event.matches) setOpen(false)
    }
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/80 backdrop-blur-xl">
      <span
        ref={barRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 bg-accent"
      />
      <Container>
        <div className="flex h-16 items-center justify-between gap-6 md:h-20">
          <a
            href="/"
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
                aria-current={isActive(link.href) ? 'location' : undefined}
                className={`inline-flex min-h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-200 hover:text-ink ${
                  isActive(link.href) ? 'text-ink' : 'text-ink/60'
                }`}
              >
                {isActive(link.href) && (
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                )}
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/contact/"
              className="inline-flex min-h-11 items-center rounded-full bg-accent px-4 text-xs font-medium text-ink transition-colors duration-300 hover:bg-ink hover:text-cream sm:px-5 sm:text-sm"
            >
              Start a project
            </a>
            <button
              type="button"
              ref={toggleRef}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 transition-colors duration-200 hover:border-ink lg:hidden"
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </Container>

      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink/10 bg-cream lg:hidden"
        >
          <Container className="py-5">
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-current={isActive(link.href) ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                  className={`border-b border-ink/10 py-4 font-display text-2xl leading-none ${
                    isActive(link.href) ? 'text-accent-strong' : ''
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <a
              href="/contact/"
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-medium text-ink"
            >
              Start a project
            </a>
          </Container>
        </div>
      )}
    </header>
  )
}
