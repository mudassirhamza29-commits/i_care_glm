import { Link } from 'react-router-dom'

/**
 * Logo — SVG heart with a gold circle inside, next to the I-Care Services wordmark
 * with "ICC" beneath. `variant="white"` for dark backgrounds (footer / splash).
 */
export default function Logo({ variant = 'navy', className = '' }) {
  const heartClass = variant === 'white' ? 'fill-white' : 'fill-navy dark:fill-white'
  const titleColor = variant === 'white' ? 'text-white' : 'text-navy dark:text-white'
  const subColor = variant === 'white' ? 'text-gold-light' : 'text-gold'

  return (
    <Link
      to="/"
      className={`flex items-center gap-3 group ${className}`}
      aria-label="I-Care Services ICC — home"
    >
      <svg
        width="46"
        height="46"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:scale-105"
      >
        <path
          className={heartClass}
          d="M24 42S6 30 6 18.5C6 12.7 10.7 8 16.5 8c3.1 0 5.9 1.5 7.5 3.9C25.6 9.5 28.4 8 31.5 8 37.3 8 42 12.7 42 18.5 42 30 24 42 24 42Z"
        />
        <circle cx="24" cy="20" r="5" className="fill-gold" />
      </svg>
      <span className="leading-tight">
        <span className={`block font-heading font-bold text-lg ${titleColor}`}>
          I-Care Services
        </span>
        <span className={`block text-[11px] font-semibold tracking-[0.35em] ${subColor}`}>
          ICC
        </span>
      </span>
    </Link>
  )
}
