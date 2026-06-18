import FadeIn from './FadeIn'
import { processSteps } from '../data/services'

/**
 * ProcessSteps — 3 numbered steps joined by a dashed gold line.
 * `dark` prop switches text for navy backgrounds.
 */
export default function ProcessSteps({ dark = false, steps = processSteps }) {
  return (
    <div className="relative grid gap-10 md:grid-cols-3">
      {/* Dashed connector (desktop) */}
      <div
        className="absolute left-0 right-0 top-7 hidden border-t-2 border-dashed border-gold/50 md:block"
        aria-hidden="true"
      />
      {steps.map((step, i) => (
        <FadeIn
          key={step.n}
          delay={i * 120}
          className="relative flex flex-col items-center text-center"
        >
          <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full bg-gold font-heading text-xl font-bold text-navy shadow-md ring-8 ring-navy dark:ring-[#241712]">
            {step.n}
          </span>
          <h3
            className={`mt-5 font-heading text-xl font-semibold ${
              dark ? 'text-white' : 'text-navy dark:text-white'
            }`}
          >
            {step.title}
          </h3>
          <p className={`mt-2 text-sm ${dark ? 'text-white/75' : 'text-navy/70 dark:text-white/70'}`}>
            {step.text}
          </p>
        </FadeIn>
      ))}
    </div>
  )
}
