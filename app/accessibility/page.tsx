import type { Metadata } from 'next'
import PageHero from '@/components/page-hero'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'Accessibility | Peak Roofing Co',
  description: 'How the Peak Roofing Co website works with keyboards, screen readers and zoom, and who to tell when it does not.',
  alternates: { canonical: '/accessibility/' },
}

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Accessibility"
        subtitle="How this site works for everyone, and who to tell when it does not."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Accessibility', href: '/accessibility/' }]}
      />

      <section className="bg-white text-forest-950 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            <div>
              <h2 className="font-display font-bold text-forest-950 text-2xl mb-4">What we aim for</h2>
              <p className="text-forest-950 leading-relaxed [overflow-wrap:anywhere]">Anyone should be able to book an inspection or check a price on this website. We build it to the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. We check it with automated tools, by keyboard alone and in high contrast mode. People who use a screen reader every day have not tested it yet.</p>
            </div>
            <div>
              <h2 className="font-display font-bold text-forest-950 text-2xl mb-4">How the site works</h2>
              <p className="text-forest-950 leading-relaxed [overflow-wrap:anywhere]">Every page can be used with a keyboard alone. Text keeps strong contrast and can be enlarged to 200 percent. Pictures that carry information are described in words, and form errors are written out next to the field. If your device is set to reduce motion, the photos at the top of the page hold still.</p>
            </div>
            <div>
              <h2 className="font-display font-bold text-forest-950 text-2xl mb-4">What still falls short</h2>
              <p className="text-forest-950 leading-relaxed [overflow-wrap:anywhere]">The roof photos show each layer as you scroll. The buttons under the photo do the same job without scrolling. The chat assistant writes its own answers and can get things wrong. Everything it knows is also on the pages, so you never need it.</p>
            </div>
            <div>
              <h2 className="font-display font-bold text-forest-950 text-2xl mb-4">When we come to you</h2>
              <p className="text-forest-950 leading-relaxed [overflow-wrap:anywhere]">If stairs, ladders or noise are a concern on the day, say so when you book and we will plan around it. We can go over the written estimate by phone if that is easier.</p>
            </div>
            <div>
              <h2 className="font-display font-bold text-forest-950 text-2xl mb-4">Tell us</h2>
              <p className="text-forest-950 leading-relaxed [overflow-wrap:anywhere]">If something on this site gets in your way, email info@peakroofingco.example or call (209) 555-0100. Tell us the page and what you were trying to do, and we will give you the same information another way while we fix it.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
