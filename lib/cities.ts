export interface City {
  slug: string
  name: string
  county: string
  state: string
  zip: string
  milesFromHQ: number
  population: string
  avgResponseMinutes: number
  localFact: string
}

/**
 * Storm events referenced across the site. Keep city storm lists, project notes, and the
 * storm-damage page pulling from the same three events so the story stays consistent.
 */
export const CITIES: City[] = [
  {
    slug: 'springfield',
    name: 'Springfield',
    county: 'Sangamon County',
    state: 'IL',
    zip: '62701',
    milesFromHQ: 0,
    population: '114,000',
    avgResponseMinutes: 35,
    localFact:
      'Most Springfield homes we re-roof were built between 1950 and 1990, so we budget for a decking check on every older roof before we quote.',
  },
  {
    slug: 'chatham',
    name: 'Chatham',
    county: 'Sangamon County',
    state: 'IL',
    zip: '62629',
    milesFromHQ: 10,
    population: '14,000',
    avgResponseMinutes: 45,
    localFact:
      'Many Chatham subdivisions went up in the 2000s with builder-grade shingles that are now reaching the end of their life at the same time.',
  },
  {
    slug: 'sherman',
    name: 'Sherman',
    county: 'Sangamon County',
    state: 'IL',
    zip: '62684',
    milesFromHQ: 9,
    population: '4,500',
    avgResponseMinutes: 45,
    localFact:
      'A lot of Sherman properties have detached garages and pole barns, so we inspect and quote every structure on the same visit.',
  },
  {
    slug: 'auburn',
    name: 'Auburn',
    county: 'Sangamon County',
    state: 'IL',
    zip: '62615',
    milesFromHQ: 18,
    population: '4,700',
    avgResponseMinutes: 55,
    localFact:
      'Auburn has a good number of older homes with original cedar shake under later layers, which changes how a tear-off has to be done.',
  },
  {
    slug: 'rochester',
    name: 'Rochester',
    county: 'Sangamon County',
    state: 'IL',
    zip: '62563',
    milesFromHQ: 8,
    population: '4,000',
    avgResponseMinutes: 40,
    localFact:
      'Rochester grew quickly in the 2010s, and a lot of those roofs are passing the 10-year mark. That is a good time for an inspection, before small flashing issues become leaks.',
  },
  {
    slug: 'riverton',
    name: 'Riverton',
    county: 'Sangamon County',
    state: 'IL',
    zip: '62561',
    milesFromHQ: 7,
    population: '3,400',
    avgResponseMinutes: 40,
    localFact:
      'Homes near the Sangamon River see more ice damming than most, so we run ice & water shield 6 feet up from the eaves on every Riverton job.',
  },
  {
    slug: 'taylorville',
    name: 'Taylorville',
    county: 'Christian County',
    state: 'IL',
    zip: '62568',
    milesFromHQ: 27,
    population: '10,500',
    avgResponseMinutes: 60,
    localFact:
      'Taylorville sits at the edge of our range, so we book jobs there back to back and keep a crew in town until they are done.',
  },
  {
    slug: 'petersburg',
    name: 'Petersburg',
    county: 'Menard County',
    state: 'IL',
    zip: '62675',
    milesFromHQ: 20,
    population: '2,200',
    avgResponseMinutes: 55,
    localFact:
      'Petersburg has many 19th-century homes with steep pitches and multiple valleys. They take longer to roof well, and we schedule them as two-day jobs.',
  },
]

export function getCity(slug: string): City | undefined {
  return CITIES.find((c) => c.slug === slug)
}
