// TODO: this is demo/placeholder business data. Before going live, replace:
//  - Phone number: (209) 555-0100 / tel:+12095550100, search-and-replace across the codebase
//  - The forms: they end in the thank-you window (components/ThankYou.tsx) and send nothing
//  - Stock photography in public/images (sources in lib/photo-credits.ts): swap in real job photos,
//    team headshots, and same-roof before/after pairs for components/before-after-gallery.tsx
//  - Sample reviews in lib/reviews.ts: replace with real customer reviews (with permission)
//  - Placeholder social links (footer.tsx `href: '#'`) and generic sameAs URLs (local-seo-schema.tsx)
//  - public/og-default.jpg is a cropped hero poster used as a placeholder OG/Twitter share image, replace with real branded creative

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

/** Prefix a /public asset path with the basePath. next/image and raw <img>/<video> don't do this for string srcs. */
export const asset = (path: string) => `${BASE_PATH}${path}`

export const PHONE_DISPLAY = '(209) 555-0100'
export const PHONE_HREF = 'tel:+12095550100'
export const EMAIL = 'info@peakroofingco.example'

export const SITE_URL =
  process.env.NODE_ENV === 'production'
    ? 'https://alectronic-solutions.github.io/Peak-Roofing-Co'
    : 'http://localhost:3000'

export const FOUNDING_YEAR = 1987

export const YEARS_IN_BUSINESS = new Date().getFullYear() - FOUNDING_YEAR
