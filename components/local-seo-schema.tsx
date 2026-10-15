/* Peak Roofing Co is a fictional business, so it publishes no LocalBusiness
   markup that could be read as a real roofer. Kept as a no-op so the pages
   that render it need no changes. */
interface LocalSeoSchemaProps {
  pageType?: 'home' | 'service' | 'city' | 'about'
  serviceName?: string
  cityName?: string
}

export default function LocalSeoSchema(props: LocalSeoSchemaProps) {
  void props
  return null
}
