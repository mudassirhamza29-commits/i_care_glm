import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, Plus, Minus } from 'lucide-react'
import SEO from '../components/SEO'
import FadeIn from '../components/FadeIn'
import FinalCTA from '../components/FinalCTA'
import { faqCategories } from '../data/faqs'

function AccordionItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="overflow-hidden rounded-xl border border-slate bg-white dark:border-white/10 dark:bg-[#34251e]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-navy transition-colors hover:text-gold dark:text-white"
        aria-expanded={open}
      >
        <span>{q}</span>
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
          {open ? <Minus size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-sm text-navy/70 dark:text-white/70">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQs() {
  const [query, setQuery] = useState('')
  const [activeCat, setActiveCat] = useState(faqCategories[0].id)

  const normalized = query.trim().toLowerCase()

  // When searching, flatten across all categories; otherwise show the active category.
  const searchResults = useMemo(() => {
    if (!normalized) return null
    return faqCategories
      .flatMap((c) => c.questions)
      .filter((item) => item.q.toLowerCase().includes(normalized) || item.a.toLowerCase().includes(normalized))
  }, [normalized])

  const activeCategory = faqCategories.find((c) => c.id === activeCat) || faqCategories[0]

  return (
    <>
      <SEO
        title="Frequently Asked Questions"
        description="Find clear answers about how I-Care Services ICC works, who we help, confidentiality, and what to expect when you reach out."
      />

      {/* Hero with search */}
      <section className="relative overflow-hidden bg-navy py-24 text-center md:py-28">
        <div className="container-page">
          <FadeIn>
            <span className="eyebrow !text-gold-light">Help &amp; Information</span>
            <h1 className="mt-3 font-heading text-4xl font-bold text-white md:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">
              Find clear answers about how we work, who we help, and what to expect when you reach
              out.
            </p>

            <div className="mx-auto mt-8 flex max-w-xl items-center gap-3 rounded-full bg-white px-5 py-3 text-left shadow-lg">
              <Search size={20} className="shrink-0 text-navy/50" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions…"
                aria-label="Search frequently asked questions"
                className="w-full bg-transparent text-navy placeholder:text-navy/40 focus:outline-none"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ body */}
      <section className="bg-offwhite py-20 dark:bg-[#241712] md:py-28">
        <div className="container-page">
          {/* Search mode */}
          {searchResults ? (
            <div className="mx-auto max-w-3xl">
              <p className="mb-6 text-sm font-medium text-navy/60 dark:text-white/60">
                {searchResults.length} result{searchResults.length === 1 ? '' : 's'} for “{query}”
              </p>
              {searchResults.length === 0 ? (
                <div className="rounded-2xl border border-slate bg-white p-8 text-center dark:border-white/10 dark:bg-[#34251e]">
                  <p className="text-navy/70 dark:text-white/70">
                    No questions match your search. Try a different word, or{' '}
                    <a href="/contact" className="font-semibold text-gold hover:underline">
                      contact us directly
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {searchResults.map((item) => (
                    <AccordionItem key={item.q} q={item.q} a={item.a} />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
              {/* Category tabs */}
              <FadeIn as="div" className="lg:sticky lg:top-28 lg:self-start">
                <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
                  {faqCategories.map((cat) => (
                    <li key={cat.id} className="shrink-0">
                      <button
                        type="button"
                        onClick={() => setActiveCat(cat.id)}
                        className={`whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 lg:w-full lg:text-left ${
                          activeCat === cat.id
                            ? 'bg-navy text-white dark:bg-gold dark:text-navy'
                            : 'bg-white text-navy/70 hover:text-navy dark:bg-[#34251e] dark:text-white/70 dark:hover:text-white'
                        }`}
                        aria-pressed={activeCat === cat.id}
                      >
                        {cat.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </FadeIn>

              {/* Active category questions */}
              <FadeIn key={activeCategory.id} className="space-y-3">
                <h2 className="font-heading text-2xl font-semibold text-navy dark:text-white">
                  {activeCategory.name}
                </h2>
                {activeCategory.questions.map((item) => (
                  <AccordionItem key={item.q} q={item.q} a={item.a} />
                ))}
              </FadeIn>
            </div>
          )}
        </div>
      </section>

      <FinalCTA
        title="Still Have Questions?"
        subtitle="We would rather you ask than wonder. Reach out and a real person will get back to you."
        buttonLabel="Contact Us"
      />
    </>
  )
}
