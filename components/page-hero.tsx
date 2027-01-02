import Link from 'next/link'
import { RoofPicture, type RoofScene } from '@/components/roof-slab'
import { SITE_URL, PHONE_DISPLAY, PHONE_HREF } from '@/lib/company'

interface BreadcrumbItem {
  label: string
  href: string
}

interface PageHeroProps {
  eyebrow?: string
  title: string
  subtitle?: string
  breadcrumbs: BreadcrumbItem[]
  ctaLabel?: string
  ctaHref?: string
  /** Which 3D roof sits beside the title. Leave it out on legal pages. */
  roof?: RoofScene
  showPhone?: boolean
}

export default function PageHero({
  title,
  subtitle,
  breadcrumbs,
  ctaLabel,
  ctaHref,
  roof,
  showPhone = false,
}: PageHeroProps) {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.label,
      item: `${SITE_URL}${crumb.href}`,
    })),
  }

  return (
    <section className="bg-[#F7B733] pt-[92px] text-forest-950 lg:pt-[120px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className={`mx-auto grid max-w-7xl px-5 sm:px-8 lg:px-10 ${roof ? 'lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-10' : ''}`}>
        <div className={`pt-6 lg:py-16 ${roof ? 'pb-2' : 'pb-14'}`}>
          <nav className="mb-5 flex flex-wrap items-center gap-x-2 text-[15px]" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, i) =>
              i < breadcrumbs.length - 1 ? (
                <span key={crumb.href} className="flex items-center gap-2">
                  <Link href={crumb.href} className="inline-flex min-h-11 items-center underline decoration-forest-950/40 underline-offset-4 hover:decoration-forest-950">{crumb.label}</Link>
                  <span aria-hidden="true">/</span>
                </span>
              ) : (
                <span key={crumb.href} aria-current="page" className="font-semibold">{crumb.label}</span>
              ),
            )}
          </nav>
          <h1 className="max-w-3xl font-display text-[clamp(2.4rem,9.5vw,3.4rem)] leading-[1.12] lg:text-[clamp(3rem,4.6vw,4.5rem)]">{title}</h1>
          {subtitle && <p className="mt-5 max-w-[46ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">{subtitle}</p>}
          {(ctaLabel || showPhone) && (
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              {ctaLabel && ctaHref && (
                <Link href={ctaHref} className="inline-flex min-h-[54px] items-center rounded-md bg-forest-900 px-6 text-[17px] font-bold text-white transition-colors hover:bg-forest-700">{ctaLabel}</Link>
              )}
              {showPhone && (
                <a href={PHONE_HREF} className="inline-flex min-h-[54px] items-center text-[17px] font-bold underline decoration-gold-600 decoration-[3px] underline-offset-[6px]">Call {PHONE_DISPLAY}</a>
              )}
            </div>
          )}
        </div>
        {roof && <RoofPicture kind={roof} />}
      </div>
    </section>
  )
}
