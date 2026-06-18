import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, ArrowRight, LifeBuoy } from 'lucide-react'
import SEO from '../components/SEO'

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you are looking for could not be found." />
      <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-navy">
        <div
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1400&auto=format')" }}
          aria-hidden="true"
        />
        <div className="container-page relative z-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading text-[8rem] font-bold leading-none text-gold sm:text-[12rem]"
          >
            404
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 font-heading text-3xl font-bold text-white md:text-4xl"
          >
            This page has wandered off
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-4 max-w-xl text-lg text-white/80"
          >
            We could not find the page you were looking for — but we are still here for you. Let us
            get you back to where the support is.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
            >
              <Home size={18} aria-hidden="true" /> Back to Home
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-navy"
            >
              <LifeBuoy size={18} aria-hidden="true" /> Get Support <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/60"
          >
            <Link to="/services" className="transition-colors hover:text-gold-light">Services</Link>
            <Link to="/about" className="transition-colors hover:text-gold-light">About</Link>
            <Link to="/how-we-help" className="transition-colors hover:text-gold-light">How We Help</Link>
            <Link to="/faqs" className="transition-colors hover:text-gold-light">FAQs</Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
