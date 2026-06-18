# I-Care Services ICC

A production-ready multi-page website for **I-Care Services ICC** — a community-based, person-centred support hub.

Built with **React 18 + Vite**, **React Router v6**, **Tailwind CSS v3**, **Framer Motion**, and **Lucide icons**.

## Run locally

```bash
npm install
npm run dev
```

The dev server runs on **http://localhost:4040**.

## Build for production

```bash
npm run build
npm run preview
```

## What's inside

- **Pages:** Home, Services, 8 Service detail pages, About, How We Help, FAQs, Contact, Privacy Policy, custom 404.
- **Global:** sticky Navbar with Services dropdown + dark-mode toggle, navy Footer, Splash screen, Cookie banner, branded ErrorBoundary, ScrollToTop.
- **Design system:** Warm "Terracotta & Sand" palette — Terracotta `#b5533c` (primary) + Saffron `#d4a23e` (accent) on cream `#faf6f0`, Playfair Display (headings) + Inter (body), dark mode, custom button variants.
- **Motion:** IntersectionObserver `useInView` hook, Framer Motion animated stat counters, page transitions, scroll fade-ups.
- **Improvements over the original:** real content (no placeholders), ARIA labels, lazy-loaded images, `rel="noopener noreferrer"` on external links, honeypot anti-spam on the contact form, per-page meta tags (title / description / OG), branded error + 404 pages, working `/privacy-policy` link.

## Structure

```
src/
  components/   Logo, Navbar, Footer, Button, SEO, FadeIn, etc.
  context/      ThemeContext (dark mode)
  data/         services.js, faqs.js
  hooks/        useInView
  pages/        Home, Services, ServicePage, About, HowWeHelp, FAQs, Contact, PrivacyPolicy, NotFound
```

© 2026 I-Care Services ICC. All Rights Reserved.
