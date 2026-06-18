import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Plus, Minus, ArrowRight, ArrowLeft } from 'lucide-react'
import SEO from '../components/SEO'
import FadeIn from '../components/FadeIn'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeading from '../components/SectionHeading'
import ProcessSteps from '../components/ProcessSteps'
import Button from '../components/Button'
import NotFound from './NotFound'
import { getServiceBySlug } from '../data/services'

/** Small accessible accordion for the per-service mini FAQ. */
function MiniFaq({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="divide-y divide-slate overflow-hidden rounded-2xl border border-slate bg-white dark:divide-white/10 dark:border-white/10 dark:bg-[#34251e]">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={i}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-medium text-navy transition-colors hover:text-gold dark:text-white"
              aria-expanded={isOpen}
            >
              <span>{item.q}</span>
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                {isOpen ? <Minus size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-sm text-navy/70 dark:text-white/70">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

export default function ServicePage({ slug }) {
  const service = getServiceBySlug(slug)

  if (!service) return <NotFound />

  const Icon = service.icon

  return (
    <>
      <SEO title={service.name} description={`${service.name}: ${service.tagline}. Free, confidential, community-based support from I-Care Services ICC.`} />

      {/* Breadcrumb */}
      <div className="border-b border-slate bg-white dark:border-white/10 dark:bg-[#241712]">
        <div className="container-page py-4">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/services' },
              { label: service.shortName || service.name },
            ]}
          />
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy py-24 text-center md:py-32">
        <Icon
          size={520}
          strokeWidth={0.6}
          className="pointer-events-none absolute left-1/2 top-1/2 -z-0 -translate-x-1/2 -translate-y-1/2 text-white/5"
          aria-hidden="true"
        />
        <div className="container-page relative z-10">
          <FadeIn className="flex flex-col items-center">
            <span className="grid h-20 w-20 place-items-center rounded-2xl bg-gold/15 text-gold-light">
              <Icon size={40} aria-hidden="true" />
            </span>
            <h1 className="mt-6 font-heading text-4xl font-bold text-gold-light md:text-5xl">
              {service.name}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85">{service.subtitle}</p>
          </FadeIn>
        </div>
      </section>

      {/* Two columns: What we offer + Who this is for */}
      <section className="bg-offwhite py-20 dark:bg-[#241712] md:py-28">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-2">
            <FadeIn className="rounded-2xl border-t-4 border-gold bg-white p-8 shadow-sm dark:bg-[#34251e]">
              <h2 className="font-heading text-2xl font-semibold text-navy dark:text-white">
                What We Offer
              </h2>
              <ul className="mt-5 space-y-3">
                {service.whatWeOffer.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-navy/80 dark:text-white/80">
                    <Check size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={120} className="rounded-2xl border-t-4 border-gold bg-white p-8 shadow-sm dark:bg-[#34251e]">
              <h2 className="font-heading text-2xl font-semibold text-navy dark:text-white">
                Who This Is For
              </h2>
              <ul className="mt-5 space-y-3">
                {service.whoFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-navy/80 dark:text-white/80">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          {/* Quote box */}
          <FadeIn className="mt-8">
            <blockquote className="rounded-r-2xl border-l-4 border-gold bg-white px-8 py-6 shadow-sm dark:bg-[#34251e]">
              <p className="font-heading text-xl italic text-navy dark:text-white md:text-2xl">
                “{service.quote}”
              </p>
            </blockquote>
          </FadeIn>
        </div>
      </section>

      {/* Mini FAQ */}
      <section className="bg-white py-20 dark:bg-[#241712] md:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Good To Know"
            title={`${service.shortName || service.name} — Your Questions`}
            subtitle="A few of the things people ask us most about this service."
          />
          <div className="mx-auto mt-12 max-w-3xl">
            <MiniFaq items={service.faqs} />
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-navy py-20 md:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="How It Works"
            title="Simple. Human. Three Steps."
            subtitle="From your first message to lasting support, here is what to expect."
            light
          />
          <div className="mt-16">
            <ProcessSteps dark />
          </div>
        </div>
      </section>

      {/* CTA row */}
      <section className="bg-offwhite py-16 dark:bg-[#241712]">
        <div className="container-page flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button to="/contact" variant="primary" className="px-7">
            Get Support Now <ArrowRight size={18} aria-hidden="true" />
          </Button>
          <Link
            to="/services"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-navy px-7 py-3 font-semibold text-navy transition-all duration-300 hover:bg-navy hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-navy"
          >
            <ArrowLeft size={18} aria-hidden="true" /> Back to All Services
          </Link>
        </div>
      </section>
    </>
  )
}
