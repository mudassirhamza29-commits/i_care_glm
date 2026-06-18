import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Cookie } from 'lucide-react'

const KEY = 'icare-cookie-consent'

/**
 * CookieBanner — fixed-bottom consent banner. Choice persisted to localStorage
 * and remembered for the session.
 */
export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const choice = localStorage.getItem(KEY)
    if (!choice) {
      const t = setTimeout(() => setVisible(true), 1200)
      return () => clearTimeout(t)
    }
  }, [])

  const choose = (value) => {
    localStorage.setItem(KEY, value)
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-[90] p-4"
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          role="region"
          aria-label="Cookie consent"
        >
          <div className="container-page">
            <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-navy p-5 text-white shadow-xl md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold/20 text-gold">
                  <Cookie size={18} aria-hidden="true" />
                </span>
                <p className="text-sm text-white/85">
                  We use essential cookies to make our website work. We'd also like to set
                  optional analytics cookies to help us improve it.{' '}
                  <Link to="/privacy-policy" className="font-semibold text-gold-light underline-offset-2 hover:underline">
                    Read our cookie policy
                  </Link>
                  .
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  onClick={() => choose('essential')}
                  className="rounded-full border-2 border-white/70 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-navy"
                >
                  Essential Only
                </button>
                <button
                  onClick={() => choose('all')}
                  className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy transition-all duration-300 hover:bg-gold-light"
                >
                  Accept All
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
