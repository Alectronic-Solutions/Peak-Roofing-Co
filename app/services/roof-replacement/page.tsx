import type { Metadata } from 'next'
import ServicePageTemplate from '@/components/service-page-template'
import { getService } from '@/lib/services'

export const metadata: Metadata = {
  title: 'Roof Replacement Quarry Flat CA | Peak Roofing Co',
  description:
    'Full roof replacement in Quarry Flat CA. Architectural shingles, 30-year warranty, drone post-install inspection. From $4.50/sq ft. Free estimate.',
  alternates: { canonical: '/services/roof-replacement/' },
}

export default function RoofReplacementPage() {
  const service = getService('roof-replacement')!
  return <ServicePageTemplate service={service} />
}
