import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import SEO from '../components/SEO'
import FadeIn from '../components/FadeIn'
import { services } from '../data/services'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
  consent: false,
  company: '', // honeypot — must stay empty
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | success

  const update = (field) => (e) => {
    const value = field === 'consent' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) next.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email.'
    if (!form.message.trim()) next.message = 'Please tell us how we can help.'
    if (!form.consent) next.consent = 'Please agree to be contacted.'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Honeypot: if filled, a bot likely submitted. Pretend success and bail silently.
    if (form.company) {
      setStatus('success')
      return
    }

    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return

    // No backend — simulate a successful submission with an animated state.
    setStatus('success')
  }

  const reset = () => {
    setForm(initialForm)
    setErrors({})
    setStatus('idle')
  }

  const fieldClass = (field) =>
    [
      'w-full rounded-xl border bg-white px-4 py-3 text-navy transition-colors placeholder:text-navy/40 focus:outline-none dark:bg-[#34251e] dark:text-white dark:placeholder:text-white/40',
      errors[field] ? 'border-red-400 focus:border-red-500' : 'border-slate focus:border-gold dark:border-white/10',
    ].join(' ')

  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with I-Care Services ICC. Free, confidential support across health, mental wellbeing, housing, welfare, and family services. No referral needed."
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy py-24 text-center md:py-28">
        <div className="container-page">
          <FadeIn>
            <span className="eyebrow !text-gold-light">Get Support</span>
            <h1 className="mt-3 font-heading text-4xl font-bold text-white md:text-5xl">Contact Us</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">
              However you are feeling right now, you are not alone. Reach out — in confidence, and
              without judgement. We aim to reply within one to two working days.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Body */}
      <section className="bg-offwhite py-20 dark:bg-[#241712] md:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_360px]">
          {/* Form / success */}
          <FadeIn>
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl bg-white p-10 text-center shadow-sm dark:bg-[#34251e]"
                >
                  <motion.span
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.1 }}
                    className="grid h-20 w-20 place-items-center rounded-full bg-gold/15 text-gold"
                  >
                    <CheckCircle2 size={48} aria-hidden="true" />
                  </motion.span>
                  <h2 className="mt-6 font-heading text-2xl font-bold text-navy dark:text-white">
                    Thank you, {form.name.split(' ')[0] || 'friend'}.
                  </h2>
                  <p className="mt-3 max-w-md text-navy/70 dark:text-white/70">
                    Your message has reached our team. A specialist will be in touch with you soon,
                    in confidence. You have taken a brave first step today.
                  </p>
                  <button
                    onClick={reset}
                    className="mt-8 rounded-full bg-navy px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-navy-light dark:bg-gold dark:text-navy dark:hover:bg-gold-light"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl bg-white p-7 shadow-sm dark:bg-[#34251e]"
                >
                  {/* Honeypot (visually hidden, not for humans) */}
                  <div className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                    <label htmlFor="company">Company (leave blank)</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      tabIndex="-1"
                      autoComplete="off"
                      value={form.company}
                      onChange={update('company')}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy dark:text-white">
                        Full name <span className="text-gold">*</span>
                      </label>
                      <input id="name" type="text" value={form.name} onChange={update('name')} className={fieldClass('name')} placeholder="Your name" autoComplete="name" />
                      {errors.name && <FieldError msg={errors.name} />}
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy dark:text-white">
                        Email <span className="text-gold">*</span>
                      </label>
                      <input id="email" type="email" value={form.email} onChange={update('email')} className={fieldClass('email')} placeholder="you@example.com" autoComplete="email" />
                      {errors.email && <FieldError msg={errors.email} />}
                    </div>
                  </div>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy dark:text-white">
                        Phone <span className="text-navy/40 dark:text-white/40">(optional)</span>
                      </label>
                      <input id="phone" type="tel" value={form.phone} onChange={update('phone')} className={fieldClass('phone')} placeholder="07…" autoComplete="tel" />
                    </div>
                    <div>
                      <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-navy dark:text-white">
                        Service of interest
                      </label>
                      <select id="service" value={form.service} onChange={update('service')} className={fieldClass('service')}>
                        <option value="">General enquiry</option>
                        {services.map((s) => (
                          <option key={s.slug} value={s.slug}>{s.shortName || s.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy dark:text-white">
                      How can we help? <span className="text-gold">*</span>
                    </label>
                    <textarea id="message" rows={5} value={form.message} onChange={update('message')} className={fieldClass('message')} placeholder="Tell us a little about what is going on. There is no right or wrong way to say it." />
                    {errors.message && <FieldError msg={errors.message} />}
                  </div>

                  <label className="mt-5 flex items-start gap-3 text-sm text-navy/80 dark:text-white/80">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={update('consent')}
                      className="mt-1 h-4 w-4 rounded border-slate text-gold focus:ring-gold dark:border-white/20 dark:bg-[#241712]"
                    />
                    <span>
                      I agree to be contacted by I-Care Services ICC regarding my enquiry. See our{' '}
                      <a href="/privacy-policy" className="font-semibold text-gold hover:underline">Privacy Policy</a>.
                      <span className="text-gold">*</span>
                    </span>
                  </label>
                  {errors.consent && <FieldError msg={errors.consent} />}

                  <button
                    type="submit"
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-light dark:bg-gold dark:text-navy dark:hover:bg-gold-light sm:w-auto"
                  >
                    Send Message <Send size={18} aria-hidden="true" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </FadeIn>

          {/* Contact details */}
          <FadeIn delay={120} className="space-y-4">
            <div className="rounded-2xl bg-navy p-7 text-white">
              <h2 className="font-heading text-xl font-semibold">Other Ways to Reach Us</h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                  <span>123 Community Way,<br />London, UK</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={20} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                  <a href="mailto:hello@icareservices.org.uk" className="transition-colors hover:text-gold-light">
                    hello@icareservices.org.uk
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={20} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                  <a href="tel:+442012345678" className="transition-colors hover:text-gold-light">
                    +44 (0) 20 1234 5678
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={20} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                  <span>Mon–Fri, 9:00am – 5:00pm</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate bg-white p-7 dark:border-white/10 dark:bg-[#34251e]">
              <h3 className="font-heading text-lg font-semibold text-navy dark:text-white">In a crisis?</h3>
              <p className="mt-2 text-sm text-navy/70 dark:text-white/70">
                If you or someone else is in immediate danger, call <span className="font-semibold text-navy dark:text-white">999</span>.
                For urgent mental health support, call NHS <span className="font-semibold text-navy dark:text-white">111</span> or
                the Samaritans free on <span className="font-semibold text-navy dark:text-white">116 123</span> (24/7).
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}

function FieldError({ msg }) {
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-500">
      <AlertCircle size={14} aria-hidden="true" /> {msg}
    </p>
  )
}
