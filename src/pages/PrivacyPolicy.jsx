import SEO from '../components/SEO'
import FadeIn from '../components/FadeIn'
import Breadcrumb from '../components/Breadcrumb'

const sections = [
  {
    title: 'Introduction',
    body: [
      'I-Care Services ICC ("we", "us", "our") is a Community Interest Company committed to protecting your privacy. This policy explains what personal information we collect, why we collect it, how we use it, and the choices you have.',
      'We are committed to being transparent and to handling your information responsibly, in line with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.',
    ],
  },
  {
    title: 'Information We Collect',
    body: [
      'When you contact us — for example through our online form, by email, or by phone — we may collect your name, email address, phone number, and any details you choose to share about your situation.',
      'We also collect limited technical information automatically, such as the pages you visit on our website, through cookies and similar technologies (see the Cookies section below).',
    ],
  },
  {
    title: 'How We Use Your Information',
    body: [
      'We use your information to respond to your enquiry, to provide and coordinate support, and to improve the services we offer our community.',
      'We never use your data to make automated decisions about you, and we never sell your personal information to anyone.',
    ],
  },
  {
    title: 'Cookies',
    body: [
      'We use essential cookies that are necessary for the website to function. With your consent, we also use optional analytics cookies to understand how the website is used so we can improve it.',
      'You can manage your cookie preferences at any time using the cookie banner, or by clearing your browser storage. Essential-only means we will not set optional analytics cookies.',
    ],
  },
  {
    title: 'How Long We Keep Your Data',
    body: [
      'We only keep your personal information for as long as we need it to provide support to you, or as required by law. After that, we securely delete or anonymise it.',
    ],
  },
  {
    title: 'Your Rights',
    body: [
      'Under data protection law you have rights including: the right to access your personal data, the right to correct it, the right to request its deletion, and the right to object to certain processing.',
      'To exercise any of these rights, simply contact us using the details below.',
    ],
  },
  {
    title: 'Contact Us',
    body: [
      'If you have any questions about this policy or how we handle your information, please contact us at hello@icareservices.org.uk or write to us at 123 Community Way, London, UK.',
    ],
  },
]

export default function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy & Cookie Policy"
        description="How I-Care Services ICC collects, uses, and protects your personal information, and the choices you have about cookies and your data."
      />

      <div className="border-b border-slate bg-white dark:border-white/10 dark:bg-[#241712]">
        <div className="container-page py-4">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Privacy & Cookie Policy' }]} />
        </div>
      </div>

      <section className="bg-navy py-20 text-center md:py-24">
        <div className="container-page">
          <FadeIn>
            <span className="eyebrow !text-gold-light">Your Privacy</span>
            <h1 className="mt-3 font-heading text-4xl font-bold text-white md:text-5xl">
              Privacy &amp; Cookie Policy
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-white/80">
              Your trust matters. Here is exactly how we handle your information.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-offwhite py-20 dark:bg-[#241712] md:py-24">
        <div className="container-page">
          <div className="mx-auto max-w-3xl space-y-10">
            {sections.map((s, i) => (
              <FadeIn key={s.title} delay={i * 60}>
                <h2 className="font-heading text-2xl font-semibold text-navy dark:text-white">
                  {i + 1}. {s.title}
                </h2>
                <div className="mt-3 space-y-3">
                  {s.body.map((p, idx) => (
                    <p key={idx} className="leading-relaxed text-navy/75 dark:text-white/75">
                      {p}
                    </p>
                  ))}
                </div>
              </FadeIn>
            ))}

            <FadeIn>
              <div className="rounded-2xl border-l-4 border-gold bg-white p-6 dark:bg-[#34251e]">
                <p className="text-sm text-navy/70 dark:text-white/70">
                  This policy was last updated in 2026. We may update it from time to time; any
                  changes will be posted on this page.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  )
}
