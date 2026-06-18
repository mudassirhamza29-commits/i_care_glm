import { useEffect } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import { useInView } from '../hooks/useInView'

/**
 * AnimatedCounter — counts from 0 to `to` using Framer Motion, triggered on scroll.
 */
export default function AnimatedCounter({ to, suffix = '', duration = 2, className = '' }) {
  const [ref, inView] = useInView({ once: true })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v))

  useEffect(() => {
    if (!inView) return
    const controls = animate(count, to, { duration, ease: 'easeOut' })
    return () => controls.stop()
  }, [inView, to, duration, count])

  return (
    <span ref={ref} className={`inline-flex items-baseline ${className}`}>
      <motion.span>{rounded}</motion.span>
      {suffix && <span className="text-gold">{suffix}</span>}
    </span>
  )
}
