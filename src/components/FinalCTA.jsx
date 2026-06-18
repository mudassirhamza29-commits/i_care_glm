import FadeIn from './FadeIn'
import Button from './Button'

/**
 * FinalCTA — navy closing call-to-action band with wave dividers.
 */
export default function FinalCTA({
  title = "You Don't Have to Face This Alone",
  subtitle = 'Thousands of people in our community have already taken that first step. Reach out — in confidence and without judgement.',
  buttonLabel = 'Reach Out Today',
  to = '/contact',
}) {
  return (
    <section className="relative bg-navy">
      <div className="text-offwhite dark:text-[#241712]" aria-hidden="true">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-[40px] md:h-[60px] -mb-px" fill="currentColor">
          <path d="M0,28 C240,60 480,0 720,22 C960,44 1200,8 1440,32 L1440,60 L0,60 Z" />
        </svg>
      </div>
      <div className="container-page py-16 md:py-20 text-center">
        <FadeIn className="mx-auto max-w-3xl">
          <h2 className="font-heading text-3xl font-bold text-white text-balance md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg text-white/80 text-balance">{subtitle}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to={to} variant="outline">
              {buttonLabel} →
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
