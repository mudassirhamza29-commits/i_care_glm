import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, ArrowRight, Star, MapPin } from 'lucide-react'
import SEO from '../components/SEO'
import FadeIn from '../components/FadeIn'
import AnimatedCounter from '../components/AnimatedCounter'
import SectionHeading from '../components/SectionHeading'
import ProcessSteps from '../components/ProcessSteps'
import SupportMethods from '../components/SupportMethods'
import FinalCTA from '../components/FinalCTA'
import { services } from '../data/services'

const stats = [
  { to: 500, suffix: '+', label: 'Lives Touched' },
  { to: 8, suffix: '', label: 'Specialist Services' },
  { to: 5, suffix: '', label: 'Ways to Get Help' },
  { to: 100, suffix: '%', label: 'Confidential' },
]

const pills = ['Free to Access', 'No Referral Needed', '100% Confidential']

const testimonials = [
  {
    quote:
      'I had nowhere to turn. Within a week, I had a support plan and felt genuinely cared for.',
    name: 'Michael T.',
    service: 'Housing Support',
  },
  {
    quote:
      'The team listened without judgement. My mental health has improved enormously since I reached out.',
    name: 'Amina R.',
    service: 'Mental Health Support',
  },
  {
    quote:
      'They helped me access benefits I did not know I was entitled to. A genuinely life-changing service.',
    name: 'David O.',
    service: 'Welfare Support',
  },
]

export default function Home() {
  return (
    <>
      <SEO
        title="Community Support You Can Trust"
        description="I-Care Services ICC is a community hub offering free, confidential, specialist support across health, mental wellbeing, housing, welfare, and family services. No referral. No judgement. Just support."
      />

      {/* ===== HERO ===== */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1400&auto=format')",
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-hero-overlay" aria-hidden="true" />

        <div className="container-page relative z-10 py-24">
          <motion.div
            className="max-w-2xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <span className="text-xl font-medium tracking-wide text-white/90">Every Person</span>
            <h1 className="mt-2 font-heading text-5xl font-bold leading-[1.05] text-white sm:text-6xl md:text-7xl">
              Deserves <span className="text-gold">Support.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              I-Care Services ICC is a community hub offering free, confidential, specialist
              support across health, mental wellbeing, housing, welfare, and family services.
              No referral. No judgement. Just support.
            </p>

            <ul className="mt-7 flex flex-wrap gap-3">
              {pills.map((p) => (
                <li
                  key={p}
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm"
                >
                  <Check size={16} className="text-gold-light" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-navy shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
              >
                Get Support Today <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-navy"
              >
                Explore Our Services
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/70 md:flex" aria-hidden="true">
          <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
          <span className="h-10 w-px bg-gradient-to-b from-white/70 to-transparent" />
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="bg-white py-14 dark:bg-[#241712]">
        <div className="container-page">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s, i) => (
              <FadeIn key={s.label} delay={i * 100} className="text-center">
                <div className="font-heading text-4xl font-bold text-navy dark:text-white md:text-5xl">
                  <AnimatedCounter to={s.to} suffix={s.suffix} />
                </div>
                <p className="mt-2 text-sm font-medium uppercase tracking-wide text-navy/60 dark:text-white/60">
                  {s.label}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES GRID ===== */}
      <section className="bg-offwhite py-20 dark:bg-[#241712] md:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="What We Do"
            title="Specialist Support, Built Around You"
            subtitle="No referral. No waiting list. Just expert help when you need it most."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => {
              const Icon = s.icon
              return (
                <FadeIn
                  key={s.slug}
                  delay={(i % 4) * 90}
                  className="group flex flex-col rounded-2xl border-t-4 border-gold bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card dark:bg-[#34251e]"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-xl bg-navy/5 text-navy dark:bg-white/10 dark:text-white">
                    <Icon size={28} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-xl font-semibold text-navy dark:text-white">
                    {s.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-navy/70 dark:text-white/70">
                    {s.tagline}
                  </p>
                  <Link
                    to={`/${s.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold transition-all group-hover:gap-2"
                  >
                    Learn More <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="bg-navy py-20 md:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="How It Works"
            title="From First Contact to Lasting Support"
            subtitle="Reaching out is the hardest part. We make everything after that simple, warm, and human."
            light
          />
          <div className="mt-16">
            <ProcessSteps dark />
          </div>
        </div>
      </section>

      {/* ===== SUPPORT METHODS ===== */}
      <section className="bg-offwhite py-20 dark:bg-[#241712] md:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Ways We Help"
            title="Support That Fits Your Life"
            subtitle="Everyone is different. That is why we offer more than one way to get the help you need."
          />
          <div className="mt-14">
            <SupportMethods />
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="bg-white py-20 dark:bg-[#241712] md:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="In Their Words"
            title="Real People. Real Change."
            subtitle="A few words from people who took that first step."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <FadeIn
                key={t.name}
                delay={i * 120}
                className="flex flex-col rounded-2xl border border-slate bg-offwhite p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card dark:border-white/10 dark:bg-[#34251e]"
              >
                <div className="flex gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={18} className="fill-gold text-gold" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-navy/80 italic dark:text-white/80">
                  “{t.quote}”
                </blockquote>
                <div className="mt-5 border-t border-slate pt-4 dark:border-white/10">
                  <p className="font-heading font-semibold text-navy dark:text-white">{t.name}</p>
                  <p className="text-sm font-medium text-gold">{t.service}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <FinalCTA />

      {/* Tiny reassurance strip */}
      <section className="bg-navy-dark pb-10 pt-2 text-center text-white/70 dark:bg-[#241712]">
        <div className="container-page flex items-center justify-center gap-2 text-sm">
          <MapPin size={16} className="text-gold" aria-hidden="true" />
          Proudly serving our London community — in confidence, and without judgement.
        </div>
      </section>
    </>
  )
}
