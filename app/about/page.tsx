import type { Metadata } from 'next'
import Image from 'next/image'
import PageHero from '@/components/page-hero'
import LocalSeoSchema from '@/components/local-seo-schema'
import { Footer } from '@/components/footer'
import { YEARS_IN_BUSINESS, asset } from '@/lib/company'

export const metadata: Metadata = {
  title: 'About Peak Roofing Co | Quarry Flat\'s Trusted Roofer Since 1987',
  description: `Learn about Peak Roofing Co: ${YEARS_IN_BUSINESS} years of roofing craftsmanship in Quarry Flat, CA. Family owned.`,
  alternates: { canonical: '/about/' },
}

const CREDENTIALS = [
  '$2M general liability insurance',
  "Workers' compensation on every crew member",
  'Our own crews, no subcontractors',
  'Drone pilots in house',
]

const TEAM = [
  {
    name: 'James Harlow',
    title: 'Founder and owner',
    tenure: `${YEARS_IN_BUSINESS} years`,
    bio: 'Started Peak Roofing with one truck and two friends in 1987. Still reads every estimate before it goes out.',
    image: asset('/images/team-founder.webp'),
    position: 'object-[center_30%]',
  },
  {
    name: 'Maria Santos',
    title: 'Office manager',
    tenure: '14 years',
    bio: 'Runs the office: scheduling, permits, and insurance paperwork. If your install date moves, she is the one who calls you.',
    image: asset('/images/team-office.webp'),
    position: 'object-[30%_center]',
  },
  {
    name: 'Tyler Brooks',
    title: 'Lead foreman',
    tenure: '11 years',
    bio: 'The foreman on most of our residential jobs. Walks every finished roof before sign-off.',
    image: asset('/images/team-foreman.webp'),
    position: 'object-[center_25%]',
  },
]

const TIMELINE = [
  { year: 1987, event: 'Founded by James Harlow with one truck and three crew members.' },
  { year: 1995, event: 'First commercial roofing project: Quarry Flat Business Park.' },
  { year: 2001, event: 'The crew grows to 12.' },
  { year: 2008, event: 'Moved to one named foreman per job, start to finish.' },
  { year: 2015, event: 'Started flying a drone over every roof before quoting it.' },
  { year: 2020, event: 'Put a tarp crew on call around the clock after the spring storms.' },
]

export default function AboutPage() {
  return (
    <>
      <LocalSeoSchema pageType="about" />

      <PageHero
        eyebrow="Our Story"
        title="Family owned since 1987"
        subtitle="A Quarry Flat roofing company that still answers its own phone."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about/' }]}
        roof="layers"
      />

      <section className="bg-white py-16 text-forest-950 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="font-display text-4xl leading-[1.12] lg:text-5xl">One truck, three crew, {YEARS_IN_BUSINESS} years ago</h2>
            <div className="mt-6 max-w-[56ch] space-y-4 text-lg leading-relaxed">
              <p>In 1987, James Harlow loaded a pickup with tools, hired two friends, and started knocking on doors in Quarry Flat. Most of the early work was patching leaks and re-roofing garages for neighbors.</p>
              <p>The crew grew mostly by referral. By 2008 every job had one named foreman, the same person from the estimate to the last nail sweep.</p>
              <p>Today there are 20 of us, with our own drone pilots working across Quarry Flat and the surrounding towns. James still reads every estimate before it goes out.</p>
            </div>
          </div>
          <ol className="border-t-2 border-forest-950">
            {TIMELINE.map((t) => (
              <li key={t.year} className="grid grid-cols-[5.5rem_1fr] items-baseline gap-4 border-b border-forest-950/25 py-4">
                <span className="font-display text-xl">{t.year}</span>
                <span className="leading-relaxed">{t.event}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#F7B733] py-16 text-forest-950 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <h2 className="font-display text-4xl leading-tight lg:text-5xl">Who you’ll deal with</h2>
          <p className="mt-2">Sample team for this demo. Stock photos, not real staff.</p>
          <ul className="mt-10 space-y-10 lg:space-y-14">
            {TEAM.map((member, i) => (
              <li key={member.name} className={`grid items-center gap-5 sm:grid-cols-[18rem_1fr] sm:gap-10 lg:grid-cols-[24rem_1fr] lg:gap-14 ${i === 1 ? 'lg:ml-[16%]' : i === 2 ? 'lg:ml-[32%]' : ''}`}>
                <div className="relative aspect-[5/4] overflow-hidden rounded-md">
                  <Image src={member.image} alt="" fill sizes="(min-width: 1024px) 384px, (min-width: 640px) 288px, 100vw" className={`object-cover ${member.position}`} />
                </div>
                <div>
                  <h3 className="font-display text-3xl leading-tight">{member.name}</h3>
                  <p className="mt-1 font-bold">{member.title}, {member.tenure}</p>
                  <p className="mt-3 max-w-[46ch] text-lg leading-relaxed">{member.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sky-pale py-16 text-forest-950 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 grid gap-8 lg:grid-cols-[380px_1fr] lg:gap-16">
          <h2 className="font-display text-4xl leading-tight">Insured, and our own crew</h2>
          <ul className="border-t-2 border-forest-950">
            {CREDENTIALS.map((c) => <li key={c} className="border-b border-forest-950/25 py-4 text-lg">{c}</li>)}
          </ul>
        </div>
      </section>

      <Footer />
    </>
  )
}
