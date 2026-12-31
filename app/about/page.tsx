import type { Metadata } from 'next'
import Image from 'next/image'
import { Reveal } from '@/components/ui/reveal'
import { SiteIcon } from '@/components/ui/icon'
import PageHero from '@/components/page-hero'
import LocalSeoSchema from '@/components/local-seo-schema'
import { Footer } from '@/components/footer'
import { YEARS_IN_BUSINESS, asset } from '@/lib/company'

export const metadata: Metadata = {
  title: 'About Peak Roofing Co | Springfield\'s Trusted Roofer Since 1987',
  description: `Learn about Peak Roofing Co: ${YEARS_IN_BUSINESS} years of roofing craftsmanship in Springfield, IL. Family owned.`,
  alternates: { canonical: '/about/' },
}

const CREDENTIALS = [
  '$2M General Liability Insurance',
  "Workers' Compensation: Full Coverage",
  'Our own crews, no subcontractors',
  'Drone pilots in house',
]

const TEAM = [
  {
    name: 'James Harlow',
    title: 'Founder & Owner',
    tenure: `${YEARS_IN_BUSINESS} years`,
    bio: 'Started Peak Roofing with one truck and two friends in 1987. Still reads every estimate before it goes out.',
    image: asset('/images/team-founder.webp'),
    position: 'object-[center_30%]',
  },
  {
    name: 'Maria Santos',
    title: 'Office Manager',
    tenure: '14 years',
    bio: 'Runs the office: scheduling, permits, and insurance paperwork. If your install date moves, she is the one who calls you.',
    image: asset('/images/team-office.webp'),
    position: 'object-[30%_center]',
  },
  {
    name: 'Tyler Brooks',
    title: 'Lead Foreman',
    tenure: '11 years',
    bio: 'The foreman on most of our residential jobs. Walks every finished roof before sign-off.',
    image: asset('/images/team-foreman.webp'),
    position: 'object-[center_25%]',
  },
]

const TIMELINE = [
  { year: 1987, event: 'Founded by James Harlow with one truck and three crew members.' },
  { year: 1995, event: 'First commercial roofing project: Springfield Business Park.' },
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
        subtitle="A Springfield roofing company that still answers its own phone."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about/' }]}
        bgImage={asset('/images/hero-about.webp')}
      />

      {/* Origin Story */}
      <section className="bg-forest-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Copy */}
            <div>
              <h2 className="font-display font-bold text-white text-3xl sm:text-4xl mb-6 leading-tight">
                One truck. Three crew. {YEARS_IN_BUSINESS} years later.
              </h2>
              <div className="space-y-4 text-slate-300 text-base leading-relaxed">
                <p>
                  In 1987, James Harlow loaded a pickup with tools, hired two friends, and started knocking on doors in
                  Springfield. Most of the early work was patching leaks and re-roofing garages for neighbors.
                </p>
                <p>
                  The crew grew mostly by referral. By 2008 every job had one named foreman, the same person from the estimate to the last nail sweep.
                </p>
                <p>
                  Today there are 20 of us, with our own drone pilots working across Springfield and the surrounding towns. James still reads
                  every estimate before it goes out.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-4">
              {TIMELINE.map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-gold-500 mt-1 shrink-0" />
                    {i < TIMELINE.length - 1 && <div className="w-px flex-1 bg-white/10 mt-1" />}
                  </div>
                  <div className="pb-4">
                    <span className="text-gold-400 text-xs font-bold">{item.year}</span>
                    <p className="text-slate-300 text-sm mt-0.5">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Credentials */}
      <section className="bg-forest-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <div>
              <h2 className="font-display font-bold text-white text-3xl sm:text-4xl mb-6">
                Insured, and our own crew
              </h2>
              <ul className="space-y-3">
                {CREDENTIALS.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <SiteIcon name="check" size={20} />
                    <span className="text-slate-300 text-sm">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section className="bg-forest-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display font-bold text-white text-3xl sm:text-4xl text-center mb-12">
              Meet the team
            </h2>
          </Reveal>
          <Reveal className="grid sm:grid-cols-3 gap-6">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-white/[0.04] border border-white/[0.08] rounded-2xl overflow-hidden"
              >
                <div className="relative aspect-[4/3] bg-forest-800 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.title}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className={`object-cover grayscale ${member.position}`}
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-display font-bold text-white text-lg">{member.name}</h3>
                      <p className="text-gold-400 text-xs font-semibold">{member.title}</p>
                    </div>
                    <span className="text-sm text-slate-300">
                      {member.tenure}
                    </span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  )
}
