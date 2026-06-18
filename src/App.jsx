import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import SplashScreen from './components/SplashScreen'
import CookieBanner from './components/CookieBanner'
import ErrorBoundary from './components/ErrorBoundary'

import Home from './pages/Home'
import Services from './pages/Services'
import ServicePage from './pages/ServicePage'
import About from './pages/About'
import HowWeHelp from './pages/HowWeHelp'
import FAQs from './pages/FAQs'
import Contact from './pages/Contact'
import PrivacyPolicy from './pages/PrivacyPolicy'
import NotFound from './pages/NotFound'

/** Wraps a page in an enter/exit fade for route transitions. */
function Page({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <ErrorBoundary>
      <ScrollToTop />
      <SplashScreen />

      <div className="flex min-h-screen flex-col">
        <Navbar />

        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Page><Home /></Page>} />
            <Route path="/services" element={<Page><Services /></Page>} />
            <Route path="/about" element={<Page><About /></Page>} />
            <Route path="/how-we-help" element={<Page><HowWeHelp /></Page>} />
            <Route path="/faqs" element={<Page><FAQs /></Page>} />
            <Route path="/contact" element={<Page><Contact /></Page>} />
            <Route path="/privacy-policy" element={<Page><PrivacyPolicy /></Page>} />
            {[
              'health-social-care',
              'welfare-support',
              'housing-support',
              'general-health',
              'mental-health',
              'family-support',
              'sexual-health',
              'additional-support',
            ].map((slug) => (
              <Route key={slug} path={`/${slug}`} element={<Page><ServicePage slug={slug} /></Page>} />
            ))}
            <Route path="*" element={<Page><NotFound /></Page>} />
          </Routes>
        </AnimatePresence>

        <Footer />
      </div>

      <CookieBanner />
    </ErrorBoundary>
  )
}
