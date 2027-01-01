import type { Metadata } from 'next'
import { ServiceList } from '@/components/service-list'
import PageHero from '@/components/page-hero'
import LocalSeoSchema from '@/components/local-seo-schema'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'Roofing Services | Replacement, Storm Repair, Inspections | Peak Roofing Co',
  description:
    'Roof replacement, storm damage repair, drone inspections, insurance claim assistance, financing, and commercial roofing in Quarry Flat CA.',
  alternates: { canonical: '/services/' },
}

/** Questions worth asking any roofer before you sign, with how we answer them. */
const QUESTIONS: { q: string; a: string }[] = [
  { q: 'Can I see your certificate of insurance?', a: 'Yes. We email the insurance certificate before any work starts. A real roofer would show the California license number here too.' },
  { q: 'Is the workmanship warranty in writing, and for how long?', a: '10 years, in writing, and it transfers if you sell. The manufacturer’s shingle warranty is registered in your name at the walkthrough.' },
  { q: 'Who will actually be on my roof?', a: 'Our own employees, led by the foreman who quoted the job. We don’t hand residential work to subcontractors.' },
  { q: 'Is the price fixed, and what could change it?', a: 'The price is fixed. The only variable is rotten decking, which is priced per sheet on the estimate so you know the cost in advance.' },
  { q: 'Will you waive or cover my insurance deductible?', a: 'No. The deductible is yours to pay. A roofer who offers to cover it is asking you to hide that from your insurer, and it puts your claim at risk.' },
  { q: 'How do you protect the house and yard?', a: 'Tarps over landscaping, plywood against the siding where needed, and a magnetic sweep of the lot before we leave.' },
]

const PROCESS = [
  { title: 'Free drone inspection', description: 'We fly every plane of the roof and send you a marked-up photo report. Nobody walks on a damaged roof to look.' },
  { title: 'Written estimate', description: 'An itemized, fixed price within 24 hours. We go through it line by line with you, in person or on the phone.' },
  { title: 'Install day', description: 'Your foreman runs the crew from tear-off to cleanup. Most homes are finished in one day.' },
  { title: 'Final walkthrough', description: 'We walk the finished roof with you, register your manufacturer warranty, and hand you the paperwork.' },
]

export default function ServicesPage() {
  return (
    <>
      <LocalSeoSchema pageType="service" serviceName="Roofing Services" />

      <PageHero
        eyebrow="What We Do"
        title="Roofing services"
        subtitle="Replacement, storm repair, drone inspections, insurance claims, financing, and commercial roofing, all handled by our own crews."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }]}
        roof="layers"
        ctaLabel="Get my free estimate"
        ctaHref="/#contact"
      />

      <section className="bg-white py-14 text-forest-950 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><ServiceList /></div>
      </section>

      <section className="bg-[#F7B733] py-16 text-forest-950 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 grid gap-10 lg:grid-cols-[380px_1fr] lg:gap-16">
          <div>
            <h2 className="font-display text-4xl leading-[1.12] lg:text-5xl">Six questions to ask any roofer</h2>
            <p className="mt-4 text-lg leading-relaxed">Ask everyone you get a quote from. Here are our answers.</p>
          </div>
          <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {QUESTIONS.map((x) => (
              <div key={x.q} className="border-t-2 border-forest-950 pt-4">
                <dt className="font-display text-xl leading-tight">{x.q}</dt>
                <dd className="mt-2 leading-relaxed">{x.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-sky-pale py-16 text-forest-950 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <h2 className="font-display text-4xl leading-tight">How a Peak job runs</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {PROCESS.map((p) => (
              <li key={p.title} className="border-t-4 border-forest-950 pt-4 lg:pr-8">
                <h3 className="font-display text-xl leading-tight">{p.title}</h3>
                <p className="mt-2 leading-relaxed">{p.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Footer />
    </>
  )
}
