import { motion } from 'framer-motion'
import { User, Home, Heart, Check } from 'lucide-react'
import SEO from '../components/SEO'
import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'
import SupportMethods from '../components/SupportMethods'
import FinalCTA from '../components/FinalCTA'

const steps = [
  {
    n: 1,
    title: 'Get in Touch',
    text: 'Call, email, or use our online form. No GP letter or referral needed — just reach out however feels easiest.',
  },
  {
    n: 2,
    title: 'Initial Conversation',
    text: 'A relaxed, confidential chat to understand your situation. We listen first, with no judgement and no pressure.',
  },
  {
    n: 3,
    title: 'Needs Assessment',
    text: 'Together we identify the right services and support options for you, across as many areas as you need.',
  },
  {
    n: 4,
    title: 'Support Plan',
    text: 'A personalised plan built around your goals and circumstances — not a one-size-fits-all template.',
  },
  {
    n: 5,
    title: 'Ongoing Support',
    text: 'Regular check-ins and plan adjustments as your needs change. We stay with you for as long as it takes.',
  },
]

const whoWeHelp = [
  { Icon: User, title: 'Individuals', text: 'Personal, one-to-one support tailored to exactly what you are going through.' },
  { Icon: Home, title: 'Families', text: 'Whole-household support to ease pressure and build lasting resilience together.' },
  { Icon: Heart, title: 'Carers & Loved Ones', text: 'Support for the people who care for others — because you matter too.' },
]

const differences = [
  { title: 'No Referral Needed', text: 'Contact us directly — no GP letter, no gatekeeping, no waiting list.' },
  { title: 'Culturally Sensitive', text: 'Support that respects your background, faith, language, and identity.' },
  { title: 'Holistic Approach', text: 'We look at the whole picture, not just one isolated issue.' },
  { title: 'Community-Rooted', text: 'Built by and for our community — accountable to the people we serve.' },
]

/** Animated dotted journey path: dots travel along a curved path. */
function JourneyPath() {
  return (
    <svg viewBox="0 0 400 320" className="mx-auto w-full max-w-md" role="img" aria-label="A journey path showing support from first contact to ongoing help">
      <defs>
        <path id="journey" d="M40 280 C 40 200, 120 220, 160 180 S 260 120, 200 80 S 320 40, 360 40" fill="none" />
      </defs>
      <use href="#journey" xlinkHref="#journey" stroke="#d4a23e" strokeWidth="2" strokeDasharray="6 8" opacity="0.6" />
      {[0, 0.25, 0.5, 0.75].map((offset, i) => (
        <motion.circle
          key={i}
          r="7"
          fill={i % 2 === 0 ? '#e8c26a' : '#ffffff'}
          initial={{ offsetDistance: '0%' }}
        >
          <animateMotion dur={`${3}s`} begin={`${i * 0.6}s`} repeatCount="indefinite">
            <mpath href="#journey" />
          </animateMotion>
        </motion.circle>
      ))}
      {/* End markers */}
      <circle cx="40" cy="280" r="8" fill="#ffffff" opacity="0.8" />
      <circle cx="360" cy="40" r="10" fill="#d4a23e" />
    </svg>
  )
}

export default function HowWeHelp() {
  return (
    <>
      <SEO
        title="How We Help"
        description="From your first message to ongoing support, here is exactly what to expect when you reach out to I-Care Services ICC. No referral needed — just a warm, confidential conversation."
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy py-24 md:py-32">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <FadeIn>
            <span className="eyebrow !text-gold-light">The Journey</span>
            <h1 className="mt-3 font-heading text-4xl font-bold text-white md:text-5xl">
              How We Help You
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/85">
              Reaching out can feel daunting — so let us show you exactly what happens next. No
              mystery, no jargon, no waiting lists. Just a clear, human path from first contact to
              lasting support.
            </p>
          </FadeIn>
          <FadeIn delay={150}>
            <JourneyPath />
          </FadeIn>
        </div>
      </section>

      {/* 5-step vertical process */}
      <section className="bg-offwhite py-20 dark:bg-[#241712] md:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Step by Step"
            title="Your Path to Support"
            subtitle="Five simple steps — and we are with you at every single one."
          />

          <div className="relative mx-auto mt-16 max-w-4xl">
            {/* Vertical line */}
            <span
              className="absolute left-5 top-2 h-full w-0.5 border-l-2 border-dashed border-gold/50 md:left-1/2 md:-translate-x-1/2"
              aria-hidden="true"
            />

            <ol className="space-y-10">
              {steps.map((step, i) => {
                const right = i % 2 === 1
                return (
                  <FadeIn key={step.n} delay={i * 80}>
                    <li className={`relative flex items-start gap-6 md:w-1/2 ${right ? 'md:ml-auto md:flex-row' : 'md:flex-row-reverse md:text-right'}`}>
                      <span className="z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold font-heading text-lg font-bold text-navy shadow-md ring-4 ring-offwhite dark:ring-[#241712] md:absolute md:left-full md:-translate-x-1/2">
                        {step.n}
                      </span>
                      <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-[#34251e]">
                        <h3 className="font-heading text-xl font-semibold text-navy dark:text-white">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm text-navy/70 dark:text-white/70">{step.text}</p>
                      </div>
                    </li>
                  </FadeIn>
                )
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Who we help */}
      <section className="bg-white py-20 dark:bg-[#241712] md:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Who We Support" title="Who We Help" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {whoWeHelp.map((w, i) => {
              const Icon = w.Icon
              return (
                <FadeIn
                  key={w.title}
                  delay={i * 110}
                  className="rounded-2xl bg-offwhite p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card dark:bg-[#34251e]"
                >
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-navy/5 text-navy dark:bg-white/10 dark:text-white">
                    <Icon size={28} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-xl font-semibold text-navy dark:text-white">
                    {w.title}
                  </h3>
                  <p className="mt-2 text-sm text-navy/70 dark:text-white/70">{w.text}</p>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* Support methods */}
      <section className="bg-offwhite py-20 dark:bg-[#241712] md:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Ways We Help" title="Support That Fits Your Life" />
          <div className="mt-14">
            <SupportMethods />
          </div>
        </div>
      </section>

      {/* What makes us different */}
      <section className="bg-white py-20 dark:bg-[#241712] md:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Why Us" title="What Makes Us Different" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {differences.map((d, i) => (
              <FadeIn
                key={d.title}
                delay={i * 100}
                className="rounded-2xl border-2 border-gold bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card dark:bg-[#34251e]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gold text-navy">
                  <Check size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-navy dark:text-white">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm text-navy/70 dark:text-white/70">{d.text}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        title="Start Your Journey Today"
        subtitle="The first step is the hardest. We will make the rest as easy as we can."
        buttonLabel="Get In Touch"
      />
    </>
  )
}
