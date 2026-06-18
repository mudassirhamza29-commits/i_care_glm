import FadeIn from './FadeIn'
import { supportMethods } from '../data/services'

/**
 * SupportMethods — 5 horizontal cards describing how support is delivered.
 */
export default function SupportMethods({ dark = false }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {supportMethods.map((m, i) => {
        const Icon = m.Icon
        return (
          <FadeIn
            key={m.title}
            delay={i * 90}
            className={`flex flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card ${
              dark
                ? 'border-white/10 bg-[#34251e]'
                : 'border-slate bg-white dark:border-white/10 dark:bg-[#34251e]'
            }`}
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold/15 text-gold">
              <Icon size={22} aria-hidden="true" />
            </span>
            <h3
              className={`mt-4 font-heading text-lg font-semibold ${
                dark ? 'text-white' : 'text-navy dark:text-white'
              }`}
            >
              {m.title}
            </h3>
            <p className={`mt-2 text-sm ${dark ? 'text-white/75' : 'text-navy/70 dark:text-white/70'}`}>
              {m.text}
            </p>
          </FadeIn>
        )
      })}
    </div>
  )
}
