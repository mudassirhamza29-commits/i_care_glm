import { Link } from 'react-router-dom'
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react'
import Logo from './Logo'
import { services } from '../data/services'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/how-we-help', label: 'How We Help' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/contact', label: 'Contact' },
]

const socials = [
  { Icon: Facebook, label: 'Facebook', href: '#' },
  { Icon: Instagram, label: 'Instagram', href: '#' },
  { Icon: Twitter, label: 'X (Twitter)', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      {/* Wave top */}
      <div className="text-navy-dark dark:text-[#241712]" aria-hidden="true">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-[40px] md:h-[60px]" fill="currentColor">
          <path d="M0,32 C240,60 480,0 720,24 C960,48 1200,8 1440,36 L1440,60 L0,60 Z" />
        </svg>
      </div>

      <div className="container-page pb-10 pt-4">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand + socials */}
          <div>
            <Logo variant="white" />
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              Community-based. Person-centred. Always here.
            </p>
            <ul className="mt-5 flex gap-3">
              {socials.map(({ Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit I-Care Services on ${label}`}
                    className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-gold hover:text-navy"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <nav aria-label="Quick links">
            <h3 className="font-heading text-lg font-semibold text-gold-light">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-white/75 transition-colors duration-300 hover:text-gold-light"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services">
            <h3 className="font-heading text-lg font-semibold text-gold-light">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.slice(0, 5).map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/${s.slug}`}
                    className="text-white/75 transition-colors duration-300 hover:text-gold-light"
                  >
                    {s.shortName || s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="font-semibold text-gold-light hover:underline">
                  View all services →
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-gold-light">Contact Info</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <span>123 Community Way, London, UK</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href="mailto:hello@icareservices.org.uk"
                  className="transition-colors hover:text-gold-light"
                >
                  hello@icareservices.org.uk
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <a href="tel:+442012345678" className="transition-colors hover:text-gold-light">
                  +44 (0) 20 1234 5678
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-white/10 bg-[#1a100c]">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-center text-xs text-white/60 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} I-Care Services ICC. All Rights Reserved. Registered in England &amp; Wales.</p>
          <Link to="/privacy-policy" className="font-semibold text-white/80 transition-colors hover:text-gold-light">
            Privacy &amp; Cookie Policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
