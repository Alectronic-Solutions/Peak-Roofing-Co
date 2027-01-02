export interface City {
  slug: string
  name: string
  county: string
  state: string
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
    slug: 'quarry-flat',
    name: 'Quarry Flat',
    county: 'Tamarack County',
    state: 'CA',
    milesFromHQ: 0,
    population: '12,400',
    avgResponseMinutes: 35,
    localFact:
      'Most Quarry Flat homes we re-roof were built between 1950 and 1990, so we budget for a decking check on every older roof before we quote.',
  },
  {
    slug: 'miller-grade',
    name: 'Miller Grade',
    county: 'Tamarack County',
    state: 'CA',
    milesFromHQ: 10,
    population: '3,100',
    avgResponseMinutes: 45,
    localFact:
      'Many Miller Grade subdivisions went up in the 2000s with builder-grade shingles that are now reaching the end of their life at the same time.',
  },
  {
    slug: 'bell-meadow',
    name: 'Bell Meadow',
    county: 'Tamarack County',
    state: 'CA',
    milesFromHQ: 9,
    population: '1,200',
    avgResponseMinutes: 45,
    localFact:
      'A lot of Bell Meadow properties have detached garages and pole barns, so we inspect and quote every structure on the same visit.',
  },
  {
    slug: 'sawmill-bend',
    name: 'Sawmill Bend',
    county: 'Tamarack County',
    state: 'CA',
    milesFromHQ: 18,
    population: '1,500',
    avgResponseMinutes: 55,
    localFact:
      'Sawmill Bend has a good number of older homes with original cedar shake under later layers, which changes how a tear-off has to be done.',
  },
  {
    slug: 'cedar-bench',
    name: 'Cedar Bench',
    county: 'Tamarack County',
    state: 'CA',
    milesFromHQ: 8,
    population: '1,700',
    avgResponseMinutes: 40,
    localFact:
      'Cedar Bench grew quickly in the 2010s, and a lot of those roofs are passing the 10-year mark. That is a good time for an inspection, before small flashing issues become leaks.',
  },
  {
    slug: 'fern-crossing',
    name: 'Fern Crossing',
    county: 'Tamarack County',
    state: 'CA',
    milesFromHQ: 7,
    population: '900',
    avgResponseMinutes: 40,
    localFact:
      'Homes near the Fern River see more ice damming than most, so we run ice & water shield 6 feet up from the eaves on every Fern Crossing job.',
  },
  {
    slug: 'dutch-hollow',
    name: 'Dutch Hollow',
    county: 'Silver Fork County',
    state: 'CA',
    milesFromHQ: 27,
    population: '2,300',
    avgResponseMinutes: 60,
    localFact:
      'Dutch Hollow sits at the edge of our range, so we book jobs there back to back and keep a crew in town until they are done.',
  },
  {
    slug: 'lantern-hill',
    name: 'Lantern Hill',
    county: 'Ridgeway County',
    state: 'CA',
    milesFromHQ: 20,
    population: '780',
    avgResponseMinutes: 55,
    localFact:
      'Lantern Hill has many 19th-century homes with steep pitches and multiple valleys. They take longer to roof well, and we schedule them as two-day jobs.',
  },
]

export function getCity(slug: string): City | undefined {
  return CITIES.find((c) => c.slug === slug)
}
