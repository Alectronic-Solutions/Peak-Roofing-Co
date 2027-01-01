import type { Metadata } from 'next'
import ServicePageTemplate from '@/components/service-page-template'
import HailSize from '@/components/hail-size'
import { getService } from '@/lib/services'

export const metadata: Metadata = {
  title: 'Storm Damage Roof Repair Quarry Flat CA | Free Drone Inspection | Peak Roofing Co',
  description:
    'Hail or wind damage? Free drone inspection within 2 hours. Photo report and estimate for your insurer. On approved claims you pay only your deductible. Call (209) 555-0100.',
  alternates: { canonical: '/services/storm-damage/' },
}

const FIRST_DAY = [
  { title: 'Look inside first', text: 'Check the attic and ceilings for drips or new stains. Put a bucket under anything wet and take a photo.' },
  { title: 'Walk the yard', text: 'Shingles on the grass, dented gutters and granules at the downspouts all point to roof damage.' },
  { title: 'Write down the date', text: 'Your insurer will ask when it happened. A photo of hail beside a coin helps.' },
  { title: 'Call before you sign', text: 'Door knockers arrive within hours. Get the inspection and the price in writing before you sign with anyone, us included.' },
]

export default function StormDamageServicePage() {
  const service = getService('storm-damage')!
  return (
    <ServicePageTemplate service={service}>
      <HailSize />
      <section className="bg-white py-16 text-forest-950 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 grid gap-10 lg:grid-cols-[380px_1fr] lg:gap-16">
          <div>
            <h2 className="font-display text-4xl leading-[1.12]">The first day after a storm</h2>
            <p className="mt-4 text-lg leading-relaxed">You can do all of this from the ground. Please don’t climb up.</p>
          </div>
          <ol className="border-t-2 border-forest-950">
            {FIRST_DAY.map((x) => (
              <li key={x.title} className="grid gap-x-10 gap-y-1 border-b border-forest-950/25 py-5 sm:grid-cols-[14rem_1fr]">
                <h3 className="font-display text-xl leading-tight">{x.title}</h3>
                <p className="leading-relaxed">{x.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </ServicePageTemplate>
  )
}
