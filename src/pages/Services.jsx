import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import FadeIn from '../components/FadeIn'
import FinalCTA from '../components/FinalCTA'
import { services } from '../data/services'

export default function Services() {
  return (
    <>
      <SEO
        title="Our Services"
        description="Specialist, community-based support across eight core areas — Health & Social Care, Welfare, Housing, General Health, Mental Health, Family, Sexual Health, and Additional Support. Confidential, person-centred, and no referral required."
      />

      {/* Hero banner */}
      <section className="relative overflow-hidden bg-navy py-24 text-center md:py-32">
        <div
          className="absolute inset-0 opacity-15 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1400&auto=format')" }}
          aria-hidden="true"
        />
        <div className="container-page relative z-10">
          <FadeIn>
            <span className="eyebrow !text-gold-light">What We Offer</span>
            <h1 className="mt-3 font-heading text-4xl font-bold text-white md:text-5xl">Our Services</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">
              Specialist, community-based support across eight core areas. Confidential,
              person-centred, and accessible to everyone — no referral required.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Services grid with image cards */}
      <section className="bg-offwhite py-20 dark:bg-[#241712] md:py-28">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = s.icon
              return (
                <FadeIn
                  key={s.slug}
                  delay={(i % 3) * 110}
                  className="group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-2xl shadow-sm"
                >
                  <img
                    src={s.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-navy/30 transition-colors duration-300 group-hover:from-navy-dark group-hover:via-navy-dark/85" />

                  <div className="relative z-10 p-6 text-white">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold/90 text-navy">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-heading text-xl font-semibold">{s.shortName || s.name}</h3>
                    <p className="mt-2 text-sm text-white/85">{s.tagline}</p>
                    <Link
                      to={`/${s.slug}`}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-light transition-all group-hover:gap-2"
                    >
                      Learn More <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <FinalCTA
        title="Not Sure Which Service You Need?"
        subtitle="You do not need to know before you reach out. Tell us what is going on and we will help you find the right support."
        buttonLabel="Get In Touch"
      />
    </>
  )
}
