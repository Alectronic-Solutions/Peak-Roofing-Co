import Link from 'next/link'
import PageHero from '@/components/page-hero'
import type { RoofScene } from '@/components/roof-slab'
import FaqAccordion from '@/components/faq-accordion'
import LocalSeoSchema from '@/components/local-seo-schema'
import { Footer } from '@/components/footer'
import { SERVICES, type Service } from '@/lib/services'
import { reviewsFor, initialsOf } from '@/lib/reviews'

const ROOF: Record<string, RoofScene> = {
  'roof-replacement': 'layers',
  'storm-damage': 'storm',
  'drone-inspections': 'drone',
  'insurance-claims': 'claim',
  'commercial-roofing': 'flat',
  financing: 'renew',
}

interface ServicePageTemplateProps {
  service: Service
  children?: React.ReactNode
}

export default function ServicePageTemplate({ service, children }: ServicePageTemplateProps) {
  const related = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug))
  const reviews = reviewsFor((r) => r.service === service.slug, 2)

  return (
    <>
      <LocalSeoSchema pageType="service" serviceName={service.title} />

      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        subtitle={service.tagline}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services/' },
          { label: service.shortTitle, href: `/services/${service.slug}/` },
        ]}
        roof={ROOF[service.slug]}
        ctaLabel="Get my free estimate"
        ctaHref="/#contact"
        showPhone
      />

      <section className="bg-white py-16 text-forest-950 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:gap-20 lg:px-10">
          <div>
            <h2 className="font-display text-3xl leading-tight sm:text-4xl">What’s included</h2>
            <ul className="mt-6 divide-y divide-forest-950/15 border-y border-forest-950/15">
              {service.features.map((f) => (
                <li key={f} className="py-3.5">{f}</li>
              ))}
            </ul>
          </div>
          <div className="border-t-4 border-gold-500 pt-6 lg:self-start">
            <h2 className="font-display text-3xl leading-tight">{service.price}</h2>
            <p className="mt-4 leading-relaxed">{service.pricingNote}</p>
          </div>
        </div>
      </section>

      <section className="bg-sky-pale py-16 text-forest-950 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">Your {service.shortTitle.toLowerCase()}, step by step</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {service.processSteps.map((step) => (
              <li key={step.title} className="border-t-4 border-forest-950 pt-4 lg:pr-8">
                <h3 className="font-display text-lg leading-tight">{step.title}</h3>
                <p className="mt-2 leading-relaxed">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {children}

      <section className="bg-[#F7B733] py-16 text-forest-950 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <h2 className="font-display text-3xl leading-tight">What a good job sounds like</h2>
          <p className="mt-3">Sample quotes written for this demo, not real customers.</p>
          <div className="mt-8 grid gap-10 md:grid-cols-2 lg:gap-20">
            {reviews.map((r) => (
              <figure key={r.name} className="border-t-2 border-forest-950 pt-5">
                <blockquote className="text-lg leading-relaxed">“{r.body}”</blockquote>
                <figcaption className="mt-4 font-semibold">{r.name}, {r.town}. Sample quote.</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest-950 py-16 text-white lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[380px_1fr] lg:gap-16 lg:px-10">
          <h2 className="font-display text-3xl leading-tight text-white sm:text-4xl">Questions about {service.shortTitle.toLowerCase()}</h2>
          <FaqAccordion items={service.faqs} outputSchema schemaPageName={`${service.title} FAQ`} />
        </div>
      </section>

      <section className="bg-white py-16 text-forest-950 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <h2 className="font-display text-3xl leading-tight">Often done at the same time</h2>
          <ul className="mt-6 divide-y divide-forest-950/20 border-y-2 border-forest-950">
            {related.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-5 hover:bg-sky-pale">
                  <span className="font-display text-xl">{s.title}</span>
                  <span className="font-semibold">{s.price}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Footer />
    </>
  )
}
