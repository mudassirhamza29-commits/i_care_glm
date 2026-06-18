import { useEffect, useRef, useState } from 'react'

/**
 * useInView — IntersectionObserver hook for scroll-triggered animations.
 * Returns a [ref, inView] tuple.
 *
 * @param {Object} options
 * @param {number} options.threshold   - visibility ratio that triggers (0-1)
 * @param {string} options.rootMargin  - root margin, e.g. "0px 0px -10% 0px"
 * @param {boolean} options.once       - if true, stops observing after first reveal
 */
export function useInView({ threshold = 0.15, rootMargin = '0px 0px -10% 0px', once = true } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Fallback for very old browsers without IntersectionObserver.
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.unobserve(el)
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return [ref, inView]
}
