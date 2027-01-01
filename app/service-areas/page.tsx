import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/page-hero'
import LocalSeoSchema from '@/components/local-seo-schema'
import { Footer } from '@/components/footer'
import { CITIES } from '@/lib/cities'
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Roofing Service Areas | Quarry Flat CA & Surrounding Communities | Peak Roofing Co',
  description:
    'Peak Roofing Co serves Quarry Flat, Miller Grade, Bell Meadow, Sawmill Bend, Cedar Bench, Fern Crossing, Dutch Hollow, and Lantern Hill.',
  alternates: { canonical: '/service-areas/' },
}

export default function ServiceAreasPage() {
  return (
    <>
      <LocalSeoSchema pageType="home" />

      <PageHero
        eyebrow="Where We Work"
        title="Where we work"
        subtitle="Residential and commercial roofing within 35 miles of Quarry Flat, across three Sierra foothill counties."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Service Areas', href: '/service-areas/' }]}
        roof="drone"
        ctaLabel="Get my free estimate"
        ctaHref="/#contact"
      />

      <section className="bg-white py-14 text-forest-950 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 grid gap-10 lg:grid-cols-[380px_1fr] lg:gap-16">
          <div>
            <h2 className="font-display text-4xl leading-[1.12] lg:text-5xl">Eight towns, one yard</h2>
            <p className="mt-4 text-lg leading-relaxed">
              Every crew leaves from Industrial Boulevard in Quarry Flat. These are the miles we drive and how long it usually takes us to reach you in a storm.
            </p>
            <p className="mt-6 text-lg leading-relaxed">
              Town not listed? If you’re in Tamarack, Silver Fork or Ridgeway County, there’s a good chance we cover you.{' '}
              <a href={PHONE_HREF} className="whitespace-nowrap font-bold underline decoration-gold-600 decoration-[3px] underline-offset-[6px]">Call {PHONE_DISPLAY}</a>
            </p>
          </div>
          <ul className="border-t-2 border-forest-950">
            {[...CITIES].sort((a, b) => a.milesFromHQ - b.milesFromHQ).map((city) => (
              <li key={city.slug} className="border-b border-forest-950/25">
                <Link href={`/service-areas/${city.slug}/`} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-8 gap-y-1 py-5 sm:grid-cols-[1fr_9rem_11rem]">
                  <span className="font-display text-2xl leading-tight decoration-gold-600 decoration-[3px] underline-offset-[6px] group-hover:underline">{city.name}</span>
                  <span className="font-bold">{city.milesFromHQ === 0 ? 'Our yard' : `${city.milesFromHQ} miles`}</span>
                  <span className="col-span-2 sm:col-span-1">About {city.avgResponseMinutes} minutes</span>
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
