import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold font-body transition-all duration-300 focus-visible:outline-none disabled:opacity-60 disabled:pointer-events-none'

const variants = {
  primary:
    'bg-navy text-white hover:bg-navy-light hover:-translate-y-0.5 shadow-sm dark:bg-gold dark:text-navy dark:hover:bg-gold-light',
  secondary:
    'border-2 border-navy text-navy hover:bg-navy hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-navy',
  cta: 'bg-white text-navy hover:bg-gold-light hover:-translate-y-0.5 shadow-sm',
  outline:
    'border-2 border-white text-white hover:bg-white hover:text-navy dark:border-white dark:text-white',
}

/**
 * Button — polymorphic. Use `to` for internal routes, `href` for external links,
 * or neither for a native <button>.
 */
export default function Button({ to, href, variant = 'primary', className = '', children, ...rest }) {
  const cls = `${base} ${variants[variant] || variants.primary} ${className}`

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        className={cls}
        target={rest.target || '_blank'}
        rel="noopener noreferrer"
        {...rest}
      >
        {children}
      </a>
    )
  }

  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  )
}
