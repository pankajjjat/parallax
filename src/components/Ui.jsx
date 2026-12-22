import { useEffect, useState } from 'react'
import SplitText from './SplitText.jsx'

export function Container({ className = '', children }) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  )
}

export function SectionLabel({ tone = 'light', index, className = '', children }) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] ${
        tone === 'dark' ? 'text-accent' : 'text-accent-strong'
      } ${className}`}
    >
      {index && <span aria-hidden="true">{index}</span>}
      <span aria-hidden="true" className="h-px w-7 bg-current opacity-50" />
      <span>{children}</span>
    </p>
  )
}

export function H2({ id, split = false, className = '', children }) {
  return (
    <h2
      id={id}
      className={`font-display text-[clamp(2.15rem,4.6vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.04em] text-balance ${className}`}
    >
      {split && typeof children === 'string' ? <SplitText text={children} /> : children}
    </h2>
  )
}

export function BrandMark({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="2" y="8" width="13" height="13" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="9" y="3" width="13" height="13" rx="3.5" className="fill-accent" />
    </svg>
  )
}

export function ArrowUpRight({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ArrowRight({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M5 12h14m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Check({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="m5 12.5 4.5 4.5L19 7.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Plus({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  )
}

const buttonBase =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium leading-none transition-[background-color,color,border-color,transform] duration-300 hover:-translate-y-0.5'

const buttonVariants = {
  primary: 'bg-accent text-ink hover:bg-ink hover:text-cream',
  outline: 'border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-cream',
  outlineLight: 'border border-cream/40 text-cream hover:bg-cream hover:text-ink',
}

export function ButtonLink({ href, variant = 'primary', className = '', children, ...rest }) {
  return (
    <a href={href} className={`${buttonBase} ${buttonVariants[variant]} ${className}`} {...rest}>
      {children}
    </a>
  )
}

// Short pages do not need it; on long mobile pages it appears after the hero
// and steps aside near the footer so it never covers the legal links.
export function StickyCta() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (window.location.pathname === '/contact/') return
    let frame = 0
    const update = () => {
      frame = 0
      const nearEnd =
        window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 640
      setShow(window.scrollY > 700 && !nearEnd)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  if (!show) return null

  return (
    <nav aria-label="Quick contact" className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
      <a
        href="/contact/"
        className="flex min-h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-ink shadow-lift"
      >
        Start a project
      </a>
    </nav>
  )
}
