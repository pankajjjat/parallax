import { useEffect, useRef } from 'react'

export default function ParallaxImage({ speed = 0.06, className = '', ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const update = () => {
      frame = 0
      const rect = node.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) return
      const distance = rect.top + rect.height / 2 - window.innerHeight / 2
      const offset = Math.max(-40, Math.min(40, distance * speed))
      node.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.06)`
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
  }, [speed])

  return <img ref={ref} className={className} {...props} />
}
