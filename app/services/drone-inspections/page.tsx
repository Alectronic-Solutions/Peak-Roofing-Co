import type { Metadata } from 'next'
import ServicePageTemplate from '@/components/service-page-template'
import { getService } from '@/lib/services'

export const metadata: Metadata = {
  title: 'Drone Roof Inspections Quarry Flat CA | Peak Roofing Co',
  description:
    'drone roof inspections in Quarry Flat CA. Full 4K report in 24 hours. Free with estimate. Standalone: $149.',
  alternates: { canonical: '/services/drone-inspections/' },
}

export default function DroneInspectionsPage() {
  const service = getService('drone-inspections')!
  return <ServicePageTemplate service={service} />
}
