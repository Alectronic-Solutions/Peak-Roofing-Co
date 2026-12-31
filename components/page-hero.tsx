import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { SiteIcon } from '@/components/ui/icon'
import { Button } from '@/components/ui/button'
import { SITE_URL, PHONE_DISPLAY, PHONE_HREF, asset } from '@/lib/company'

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
  bgImage?: string
  variant?: 'default' | 'emergency'
  showPhone?: boolean
}

export default function PageHero({
  title,
  subtitle,
  breadcrumbs,
  ctaLabel,
  ctaHref,
  bgImage = asset('/images/hero-services.webp'),
  variant = 'default',
  showPhone = false,
}: PageHeroProps) {
  const isEmergency = variant === 'emergency'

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
    <section className="relative min-h-[52vh] flex items-center overflow-hidden pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Background */}
      <Image
        src={bgImage}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className={`absolute inset-0 ${isEmergency ? 'bg-red-950/85' : 'bg-forest-950/85'}`} />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/60 via-forest-950/30 to-transparent" />


      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16">
        {/* Breadcrumbs */}
        <nav className="flex flex-wrap items-center gap-1.5 text-sm text-slate-300 mb-6" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, i) => (
            <span key={crumb.href} className="flex items-center gap-1.5">
              {i < breadcrumbs.length - 1 ? (
                <>
                  <Link href={crumb.href} className="hover:text-gold-400 transition-colors">
                    {crumb.label}
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
                </>
              ) : (
                <span className="text-gold-400 font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <h1 className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight max-w-3xl mb-4">
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-slate-300 text-lg sm:text-xl max-w-2xl mb-8 leading-relaxed">
            {subtitle}
          </p>
        )}

        {/* CTAs */}
        {(ctaLabel || showPhone) && (
          <div className="flex flex-wrap items-center gap-4 mt-6">
            {ctaLabel && ctaHref && (
              <Button
                asChild
                size="lg"
                className={`font-bold rounded-xl px-8 h-12 text-base ${
                  isEmergency
                    ? 'bg-red-500 hover:bg-red-400 text-white'
                    : 'bg-gold-500 hover:bg-gold-400 text-forest-950'
                }`}
              >
                <Link href={ctaHref}>{ctaLabel}</Link>
              </Button>
            )}
            {showPhone && (
              <a
                href={PHONE_HREF}
                className="flex items-center gap-2 text-white font-semibold hover:text-gold-400 transition-colors"
              >
                <SiteIcon name="phone" size={24} />
                {PHONE_DISPLAY}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
