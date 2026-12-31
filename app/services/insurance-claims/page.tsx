import type { Metadata } from 'next'
import ServicePageTemplate from '@/components/service-page-template'
import { getService } from '@/lib/services'

export const metadata: Metadata = {
  title: 'Roof Insurance Claims Assistance | Peak Roofing Co',
  description:
    'Help with your roofing insurance claim. Photos, a written estimate, and a foreman on the roof with your adjuster. No extra fee. Springfield IL.',
  alternates: { canonical: '/services/insurance-claims/' },
}

export default function InsuranceClaimsPage() {
  const service = getService('insurance-claims')!
  return <ServicePageTemplate service={service} />
}
