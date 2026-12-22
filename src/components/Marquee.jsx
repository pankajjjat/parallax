import { useState } from 'react'

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
      <path d="M9 6v12M15 6v12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
      <path d="M8 5.5v13l10-6.5-10-6.5Z" fill="currentColor" />
    </svg>
  )
}

export default function Marquee({ items, className = '' }) {
  const [paused, setPaused] = useState(false)
  const row = [...items, ...items]

  return (
    <div className={className}>
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="relative">
        <div className="marquee overflow-hidden" aria-hidden="true">
          <div
            className="marquee-track flex w-max animate-marquee items-center"
            style={{ animationPlayState: paused ? 'paused' : undefined }}
          >
            {row.map((item, index) => (
              <span key={`${item}-${index}`} className="flex items-center whitespace-nowrap">
                <span className="px-6 font-display text-lg font-medium uppercase leading-none md:px-9 md:text-2xl">
                  {item}
                </span>
                <span className="text-accent">•</span>
              </span>
            ))}
          </div>
        </div>
        <button
          type="button"
          aria-pressed={paused}
          aria-label={paused ? 'Play scrolling text' : 'Pause scrolling text'}
          onClick={() => setPaused((value) => !value)}
          className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ink/20 bg-cream/90 text-ink/70 backdrop-blur transition-colors duration-200 hover:border-ink hover:text-ink motion-reduce:hidden"
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
      </div>
    </div>
  )
}
