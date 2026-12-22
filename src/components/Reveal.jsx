import { useEffect, useRef, useState } from 'react'

// One observer for every Reveal on the page.
const handlers = new Map()
let observer = null

function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const handler = handlers.get(entry.target)
        if (!handler) continue
        if (entry.isIntersecting) {
          handler.show()
          handlers.delete(entry.target)
          observer.unobserve(entry.target)
        } else {
          handler.hide()
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -48px 0px' },
  )
  return observer
}

export default function Reveal({
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null)
  // Visible by default: content must survive without JS, in print, and for crawlers.
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (typeof IntersectionObserver === 'undefined') return

    const io = getObserver()
    handlers.set(node, {
      show: () => setVisible(true),
      hide: () => setVisible(false),
    })
    io.observe(node)
    return () => {
      handlers.delete(node)
      io.unobserve(node)
    }
  }, [])

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${variant === 'up' ? '' : `reveal-${variant}`} ${
        visible ? 'is-visible' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
