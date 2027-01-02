import Link from 'next/link'
import PageHero from '@/components/page-hero'
import { ServiceList } from '@/components/service-list'
import { Footer } from '@/components/footer'

export default function NotFound() {
  return (
    <>
      <PageHero
        title="This page blew off"
        subtitle="The link may be old or mistyped. The rest of the roof is fine. Pick a service below, or call and a person will answer."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Page not found', href: '/404/' }]}
        ctaLabel="Back to the home page"
        ctaHref="/"
        roof="storm"
        showPhone
      />
      <section className="bg-white py-14 text-forest-950 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><ServiceList descriptions={false} /></div>
      </section>
      <Footer />
    </>
  )
}
