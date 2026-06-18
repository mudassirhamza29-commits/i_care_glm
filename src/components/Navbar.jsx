import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Moon, Sun, ChevronDown, ArrowRight } from 'lucide-react'
import Logo from './Logo'
import { useTheme } from '../context/ThemeContext'
import { services } from '../data/services'

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/how-we-help', label: 'How We Help' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/contact', label: 'Contact' },
]

function navLinkClass({ isActive }) {
  return [
    'relative px-3 py-2 text-sm font-medium transition-colors duration-300',
    isActive
      ? 'text-navy dark:text-white'
      : 'text-navy/70 hover:text-navy dark:text-white/70 dark:hover:text-white',
  ].join(' ')
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [svcOpen, setSvcOpen] = useState(false)
  const { dark, toggle } = useTheme()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false)
    setSvcOpen(false)
  }, [location.pathname])

  // Lock scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const isActiveServices = services.some((s) => location.pathname === `/${s.slug}`) || location.pathname === '/services'

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-[#241712]/95 backdrop-blur shadow-md'
          : 'bg-white dark:bg-[#241712]'
      }`}
    >
      <nav className="container-page" aria-label="Primary navigation">
        <div className="flex h-20 items-center justify-between">
          <Logo />

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 lg:flex">
            <li>
              <NavLink to="/" end className={navLinkClass}>
                {({ isActive }) => (
                  <span className="relative">
                    Home
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 w-full origin-left bg-navy transition-transform duration-300 dark:bg-gold ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </span>
                )}
              </NavLink>
            </li>

            {/* Services dropdown */}
            <li
              className="relative"
              onMouseEnter={() => setSvcOpen(true)}
              onMouseLeave={() => setSvcOpen(false)}
            >
              <button
                type="button"
                onClick={() => setSvcOpen((o) => !o)}
                aria-haspopup="true"
                aria-expanded={svcOpen}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors duration-300 text-navy/70 hover:text-navy dark:text-white/70 dark:hover:text-white"
              >
                <span className="relative">
                  Services
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 w-full origin-left bg-navy transition-transform duration-300 dark:bg-gold ${
                      isActiveServices || svcOpen ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </span>
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${svcOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {svcOpen && (
                  <motion.ul
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3"
                  >
                    <li className="overflow-hidden rounded-2xl border border-slate bg-white p-2 shadow-card dark:border-white/10 dark:bg-[#34251e]">
                      <Link
                        to="/services"
                        className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-offwhite dark:text-white dark:hover:bg-white/10"
                      >
                        All Services →
                      </Link>
                      <li className="my-1 h-px bg-slate dark:bg-white/10" />
                      <div className="grid max-h-[60vh] grid-cols-1 gap-0.5 overflow-y-auto">
                        {services.map((s) => {
                          const Icon = s.icon
                          return (
                            <Link
                              key={s.slug}
                              to={`/${s.slug}`}
                              className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-navy/80 transition-colors hover:bg-offwhite hover:text-navy dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white"
                            >
                              <Icon size={16} className="text-gold" aria-hidden="true" />
                              {s.shortName || s.name}
                            </Link>
                          )
                        })}
                      </div>
                    </li>
                  </motion.ul>
                )}
              </AnimatePresence>
            </li>

            {navLinks
              .filter((l) => l.to !== '/')
              .map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} className={navLinkClass}>
                    {({ isActive }) => (
                      <span className="relative">
                        {l.label}
                        <span
                          className={`absolute -bottom-1 left-0 h-0.5 w-full origin-left bg-navy transition-transform duration-300 dark:bg-gold ${
                            isActive ? 'scale-x-100' : 'scale-x-0'
                          }`}
                        />
                      </span>
                    )}
                  </NavLink>
                </li>
              ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="grid h-10 w-10 place-items-center rounded-full text-navy transition-colors hover:bg-slate dark:text-white dark:hover:bg-white/10"
            >
              {dark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
            </button>

            <Link
              to="/contact"
              className="hidden rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-light sm:inline-flex dark:bg-gold dark:text-navy dark:hover:bg-gold-light"
            >
              Get Support
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="grid h-10 w-10 place-items-center rounded-full text-navy transition-colors hover:bg-slate dark:text-white dark:hover:bg-white/10 lg:hidden"
            >
              {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden bg-white dark:bg-[#241712] lg:hidden"
          >
            <div className="container-page flex h-[calc(100vh-5rem)] flex-col overflow-y-auto pb-10 pt-2">
              <ul className="flex flex-col gap-1">
                {navLinks.map((l) => (
                  <li key={l.to}>
                    <NavLink
                      to={l.to}
                      end={l.end}
                      className={({ isActive }) =>
                        `block rounded-xl px-4 py-3 text-lg font-medium transition-colors ${
                          isActive
                            ? 'bg-slate text-navy dark:bg-white/10 dark:text-white'
                            : 'text-navy/80 hover:bg-slate dark:text-white/80 dark:hover:bg-white/10'
                        }`
                      }
                    >
                      {l.label}
                    </NavLink>
                  </li>
                ))}
                <li>
                  <NavLink
                    to="/services"
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-lg font-medium transition-colors ${
                        isActive
                          ? 'bg-slate text-navy dark:bg-white/10 dark:text-white'
                          : 'text-navy/80 hover:bg-slate dark:text-white/80 dark:hover:bg-white/10'
                      }`
                    }
                  >
                    Services
                  </NavLink>
                </li>
              </ul>

              <p className="mt-6 px-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Our Services
              </p>
              <ul className="mt-2 grid grid-cols-1 gap-0.5">
                {services.map((s) => {
                  const Icon = s.icon
                  return (
                    <li key={s.slug}>
                      <Link
                        to={`/${s.slug}`}
                        className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-navy/80 transition-colors hover:bg-slate dark:text-white/80 dark:hover:bg-white/10"
                      >
                        <Icon size={16} className="text-gold" aria-hidden="true" />
                        {s.shortName || s.name}
                      </Link>
                    </li>
                  )
                })}
              </ul>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 font-semibold text-white transition-all hover:bg-navy-light dark:bg-gold dark:text-navy"
              >
                Get Support Today <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
