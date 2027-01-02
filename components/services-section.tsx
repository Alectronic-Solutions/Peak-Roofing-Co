import Link from 'next/link'
import Image from 'next/image'
import { SERVICE_NAV } from '@/lib/navigation'
import { SERVICES as SERVICE_DATA } from '@/lib/services'

const DETAILS: Record<string, { blurb: string; price: string }> = {
  'roof-replacement': { blurb: 'Tear-off, new underlayment, flashing, shingles and ridge vent. Most homes take one day.', price: 'From $4.50 a sq ft' },
  'storm-damage': { blurb: 'A tarp the same day if water is getting in, then a repair or a full claim-ready report.', price: 'Free inspection' },
  'drone-inspections': { blurb: 'Every slope photographed in about 30 minutes. A marked-up report the next day.', price: 'Free with an estimate' },
  'insurance-claims': { blurb: 'You file it. We supply the photos and estimate, and meet your adjuster on the roof.', price: 'No extra fee' },
  'commercial-roofing': { blurb: 'Flat and low-slope roofs, worked around your opening hours.', price: 'Fixed quote' },
  financing: { blurb: 'Spread the cost over 5, 10 or 15 years. Checking your rate doesn’t touch your credit score.', price: 'From 6.9% APR' },
}

const slugOf = (href: string) => href.split('/').filter(Boolean).pop() ?? ''

/** The work and what it costs, set as a list so prices line up and can be compared. */
export function ServicesSection() {
  const photo = SERVICE_DATA.find((s) => s.slug === 'roof-replacement')?.cardImage
  return (
    <section id="services" className="bg-white py-16 text-forest-950 sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-4">
          <h2 className="font-display text-4xl leading-[1.12] lg:text-[3.25rem]">What we do, and what it costs</h2>
          <p className="mt-4 text-lg leading-relaxed">
            Our own crews do all of it. The person who quotes your roof is the foreman on the day.
          </p>
          {photo && (
            <div className="relative mt-8 hidden aspect-[4/5] overflow-hidden rounded-md lg:block">
              <Image src={photo} alt="A finished shingle roof on a brick house" fill sizes="400px" className="object-cover" />
            </div>
          )}
        </div>
        <ul className="border-t-2 border-forest-950 lg:col-span-8">
          {SERVICE_NAV.map((service) => {
            const { blurb, price } = DETAILS[slugOf(service.href)]
            return (
              <li key={service.href} className="border-b border-forest-950/25">
                <Link href={service.href} className="group grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[1fr_auto] lg:py-7">
                  <span className="font-display text-2xl leading-tight decoration-gold-600 decoration-[3px] underline-offset-[6px] group-hover:underline lg:text-[1.75rem]">
                    {service.label}
                  </span>
                  <span className="text-lg font-bold sm:text-right">{price}</span>
                  <span className="max-w-[56ch] text-[17px] leading-relaxed">{blurb}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
