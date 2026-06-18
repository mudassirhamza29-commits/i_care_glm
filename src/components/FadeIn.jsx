import { useInView } from '../hooks/useInView'

/**
 * FadeIn — wraps children and reveals them with a fade-up when scrolled into view.
 * Built on the IntersectionObserver useInView hook.
 */
export default function FadeIn({
  children,
  delay = 0,
  duration = 700,
  y = 24,
  className = '',
  as: Tag = 'div',
}) {
  const [ref, inView] = useInView()

  return (
    <Tag
      ref={ref}
      className={`transition-all ease-out will-change-transform ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : `translateY(${y}px)`,
      }}
    >
      {children}
    </Tag>
  )
}
