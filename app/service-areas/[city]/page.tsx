import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ServiceList } from '@/components/service-list'
import PageHero from '@/components/page-hero'
import FaqAccordion from '@/components/faq-accordion'
import LocalSeoSchema from '@/components/local-seo-schema'
import { Footer } from '@/components/footer'
import { CITIES, getCity } from '@/lib/cities'
import { REVIEWS } from '@/lib/reviews'
import { PHONE_DISPLAY } from '@/lib/company'

export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city: citySlug } = await params
  const city = getCity(citySlug)
  if (!city) return { title: 'Not Found' }
  return {
    title: `${city.name} Roofing Contractor | Peak Roofing Co | Since 1987`,
    description: `Roofing contractor in ${city.name}, ${city.state}. Storm damage repair, roof replacement, free drone inspection. Call ${PHONE_DISPLAY}.`,
    alternates: { canonical: `/service-areas/${city.slug}/` },
  }
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city: citySlug } = await params
  const city = getCity(citySlug)
  if (!city) notFound()

  const localReviews = REVIEWS.filter((r) => r.city === city.slug).slice(0, 2)

  const facts = [
    ['From our yard', city.milesFromHQ === 0 ? 'It’s here' : `${city.milesFromHQ} miles`],
    ['Storm response', `About ${city.avgResponseMinutes} minutes`],
    ['Most homes', 'One day, start to finish'],
    ['County', city.county],
  ]

  const cityFaqs = [
    {
      q: `Do you serve all of ${city.name}?`,
      a: `Yes, every neighborhood and ZIP code in and around ${city.name}.`,
    },
    {
      q: `How quickly can you get to ${city.name} in an emergency?`,
      a: `Our average response time to ${city.name} is about ${city.avgResponseMinutes} minutes. After a big storm we stage crews in the hardest-hit towns so we are not driving out from Springfield each time.`,
    },
    {
      q: `Do you handle insurance claims in ${city.name}?`,
      a: `Yes. Most Illinois policies give you one to two years from the storm date to file, though your policy sets the exact deadline. We meet the adjuster on your roof whoever insures you.`,
    },
    {
      q: `What roofing materials hold up best in ${city.name}?`,
      a: `Central Illinois gets hail, high wind, and ice. We usually recommend a Class 4 impact-rated shingle. Some insurers give a premium discount for Class 4 roofs, so it is worth asking yours.`,
    },
  ]

  return (
    <>
      <LocalSeoSchema pageType="city" cityName={city.name} />

      <PageHero
        eyebrow={`Serving ${city.name} since 1987`}
        title={`${city.name} Roofing Contractor`}
        subtitle={`Serving ${city.name} and ${city.county}. Free drone inspections and written estimates.`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Service Areas', href: '/service-areas/' },
          { label: city.name, href: `/service-areas/${city.slug}/` },
        ]}
        roof="renew"
        ctaLabel="Get Free Estimate"
        ctaHref="/#contact"
        showPhone
      />

      <section className="bg-white py-14 text-forest-950 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <p className="max-w-[34ch] font-display text-2xl leading-snug lg:text-[2rem]">{city.localFact}</p>
          <dl className="border-t-2 border-forest-950">
            {facts.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 border-b border-forest-950/25 py-4">
                <dt>{k}</dt>
                <dd className="text-right font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-sky-pale py-16 text-forest-950 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <h2 className="mb-8 font-display text-4xl leading-tight">What we do in {city.name}</h2>
          <ServiceList descriptions={false} />
        </div>
      </section>

      {localReviews.length > 0 && (
        <section className="bg-[#F7B733] py-16 text-forest-950 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <h2 className="font-display text-4xl leading-tight">What a good job sounds like</h2>
            <p className="mt-2">Sample quotes written for this demo, not real customers.</p>
            <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
              {localReviews.map((r) => (
                <figure key={r.name} className="border-t-2 border-forest-950 pt-5">
                  <blockquote className="text-lg leading-relaxed">“{r.body}”</blockquote>
                  <figcaption className="mt-3 font-bold">{r.name.replace(/\.$/, "")}. Sample quote.</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-white py-16 text-forest-950 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 grid gap-10 lg:grid-cols-[380px_1fr] lg:gap-16">
          <h2 className="font-display text-4xl leading-tight">{city.name} roofing questions</h2>
          <FaqAccordion items={cityFaqs} outputSchema schemaPageName={`${city.name} Roofing FAQ`} />
        </div>
      </section>

      <Footer />
    </>
  )
}
