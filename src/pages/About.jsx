import { motion } from 'framer-motion'
import { Heart, Lock, Globe, Star } from 'lucide-react'
import SEO from '../components/SEO'
import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'
import FinalCTA from '../components/FinalCTA'

const values = [
  { Icon: Heart, title: 'Compassion', text: 'Leading with empathy in everything we do.' },
  { Icon: Lock, title: 'Confidentiality', text: 'Your privacy is sacred and always protected.' },
  { Icon: Globe, title: 'Community', text: 'Rooted in and accountable to the community we serve.' },
  { Icon: Star, title: 'Excellence', text: 'Holding ourselves to the highest standards of care.' },
]

const team = [
  {
    name: 'Sarah M.',
    role: 'Service Director',
    bio: 'Sarah leads I-Care with two decades of experience in community health and social care, driven by a belief that no one should face hardship alone.',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format',
  },
  {
    name: 'James K.',
    role: 'Community Coordinator',
    bio: 'James builds the local partnerships and pathways that make fast, friendly support possible for everyone who walks through our doors.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format',
  },
  {
    name: 'Priya T.',
    role: 'Support Specialist',
    bio: 'Priya works one-to-one with individuals and families, bringing warmth, deep listening, and practical expertise to every case.',
    img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&auto=format',
  },
]

const badges = ['Fully Confidential', 'No Referral Needed', 'Community-Based', 'Specialist Trained']

/** Animated circle of 8 pulsing dots (alternating gold / white-grey). */
function PulseCircle() {
  const dots = Array.from({ length: 8 })
  return (
    <div className="relative mx-auto aspect-square w-64 sm:w-80">
      <motion.div
        className="absolute inset-0 rounded-full border border-dashed border-white/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, ease: 'linear', repeat: Infinity }}
      />
      <div className="absolute inset-0">
        {dots.map((_, i) => {
          const angle = (i / dots.length) * Math.PI * 2
          const x = 50 + 42 * Math.cos(angle)
          const y = 50 + 42 * Math.sin(angle)
          const gold = i % 2 === 0
          return (
            <motion.span
              key={i}
              className={`absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full ${
                gold ? 'bg-gold' : 'bg-white/40'
              }`}
              style={{ left: `${x}%`, top: `${y}%` }}
              animate={{ scale: [1, 1.45, 1], opacity: [0.7, 1, 0.7] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: (i / dots.length) * 2,
              }}
            />
          )
        })}
      </div>
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid h-24 w-24 place-items-center rounded-full bg-white/10 text-3xl">💛</span>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="I-Care Services ICC is a Community Interest Company founded on the belief that community-based support changes lives. Meet our team, mission, and values."
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy py-24 md:py-32">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <FadeIn>
            <span className="eyebrow !text-gold-light">Who We Are</span>
            <h1 className="mt-3 font-heading text-4xl font-bold text-white md:text-5xl">
              About I-Care Services ICC
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/85">
              A community-based, person-centred support hub — built on the belief that everyone
              deserves somewhere to turn, free from judgement, free from cost, and free from red tape.
            </p>
            <p className="mt-3 max-w-xl text-white/70">
              We listen first. We act second. And we stay for as long as you need us.
            </p>
          </FadeIn>
          <FadeIn delay={150}>
            <PulseCircle />
          </FadeIn>
        </div>
      </section>

      {/* Mission + Vision */}
      <section className="bg-offwhite py-20 dark:bg-[#241712] md:py-28">
        <div className="container-page grid gap-8 md:grid-cols-2">
          <FadeIn className="rounded-2xl border-t-4 border-gold bg-white p-8 shadow-sm dark:bg-[#34251e]">
            <h2 className="font-heading text-2xl font-semibold text-navy dark:text-white">Our Mission</h2>
            <p className="mt-4 text-navy/75 dark:text-white/75">
              To provide compassionate, specialist, community-based support to every individual and
              family, regardless of background, circumstance, or need.
            </p>
          </FadeIn>
          <FadeIn delay={120} className="rounded-2xl border-t-4 border-gold bg-white p-8 shadow-sm dark:bg-[#34251e]">
            <h2 className="font-heading text-2xl font-semibold text-navy dark:text-white">Our Vision</h2>
            <p className="mt-4 text-navy/75 dark:text-white/75">
              A community where no one faces hardship alone — where support is always within reach,
              and reaching out is met with warmth, not paperwork.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-20 dark:bg-[#241712] md:py-28">
        <div className="container-page">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Our Story</span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-navy dark:text-white md:text-4xl">
              Built by Listening
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-navy/75 dark:text-white/75">
              I-Care Services ICC was founded on a simple belief: that community-based support
              changes lives. We did not begin with a plan written in a boardroom — we began by
              listening. Sitting with neighbours, hearing what was really missing, and building
              something to fill those gaps.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-navy/75 dark:text-white/75">
              From those first conversations, we have grown into a trusted multi-service hub —
              offering specialist support across health, mental wellbeing, housing, welfare, family,
              and more. As a Community Interest Company, every decision we make is driven by one
              question: <span className="font-semibold text-gold">does this help our community?</span>
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section className="bg-offwhite py-20 dark:bg-[#241712] md:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="What Drives Us" title="Our Values" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = v.Icon
              return (
                <FadeIn
                  key={v.title}
                  delay={i * 100}
                  className="rounded-2xl bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card dark:bg-[#34251e]"
                >
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold/15 text-gold">
                    <Icon size={26} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-navy dark:text-white">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm text-navy/70 dark:text-white/70">{v.text}</p>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-20 dark:bg-[#241712] md:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="The People" title="Meet The Team" subtitle="The humans behind the support." />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {team.map((member, i) => (
              <FadeIn
                key={member.name}
                delay={i * 120}
                className="rounded-2xl bg-offwhite p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card dark:bg-[#34251e]"
              >
                <img
                  src={member.img}
                  alt={`Portrait of ${member.name}`}
                  loading="lazy"
                  className="mx-auto h-28 w-28 rounded-full border-4 border-gold object-cover"
                />
                <h3 className="mt-4 font-heading text-xl font-semibold text-navy dark:text-white">
                  {member.name}
                </h3>
                <p className="text-sm font-semibold text-gold">{member.role}</p>
                <p className="mt-3 text-sm text-navy/70 dark:text-white/70">{member.bio}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Stats / badges */}
      <section className="bg-navy py-14">
        <div className="container-page">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {badges.map((b, i) => (
              <FadeIn key={b} delay={i * 90} className="rounded-full border border-white/20 bg-white/5 px-4 py-4 text-center">
                <span className="text-sm font-semibold text-white">{b}</span>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        title="Want to Know How We Can Help You?"
        subtitle="Reach out for a friendly, confidential chat. No pressure, no judgement — just support."
        buttonLabel="Get In Touch"
      />
    </>
  )
}
