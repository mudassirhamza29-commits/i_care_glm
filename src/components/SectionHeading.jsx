import FadeIn from './FadeIn'

/**
 * SectionHeading — consistent overline + title + subtitle block.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}) {
  const alignment = align === 'left' ? 'text-left' : 'text-center mx-auto'
  return (
    <FadeIn className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <span className={`eyebrow ${light ? '!text-gold-light' : ''}`}>{eyebrow}</span>
      )}
      {title && (
        <h2
          className={`mt-3 text-3xl md:text-4xl font-bold text-balance ${
            light ? 'text-white' : 'text-navy dark:text-white'
          }`}
        >
          {title}
        </h2>
      )}
      {subtitle && (
        <p
          className={`mt-4 text-lg text-balance ${
            light ? 'text-white/80' : 'text-navy/70 dark:text-white/70'
          }`}
        >
          {subtitle}
        </p>
      )}
    </FadeIn>
  )
}
