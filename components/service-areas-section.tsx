import Link from 'next/link'
import { CITIES } from '@/lib/cities'
import css from './alive.module.css'

/** Bearing in degrees (0 = east, -90 = north) for placing each town on the coverage diagram. */
const BEARING: Record<string, number> = {
  'quarry-flat': 0,
  'miller-grade': 110,
  'bell-meadow': -88,
  'sawmill-bend': 170,
  'cedar-bench': 30,
  'fern-crossing': -20,
  'dutch-hollow': 60,
  'lantern-hill': -140,
}

const MAX_MILES = 35
const R = 175
/** Offset scale keeps close-in towns from crowding the HQ marker. */
const radius = (miles: number) => 45 + (miles / MAX_MILES) * (R - 45)

function position(slug: string, miles: number) {
  const r = radius(miles)
  const a = (BEARING[slug] * Math.PI) / 180
  return { x: 200 + r * Math.cos(a), y: 200 + r * Math.sin(a) }
}

const TOWNS = [...CITIES].sort((a, b) => a.milesFromHQ - b.milesFromHQ)

export function ServiceAreasSection() {
  return (
    <section id="service-areas" className="bg-white py-16 text-forest-950 sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <div>
          <h2 className="font-display text-4xl leading-[1.12] lg:text-[3.25rem]">Every crew leaves from one yard</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">
            It’s on Industrial Boulevard in Quarry Flat. This is how long it usually takes us to reach you after a storm.
          </p>
          <ul className="mt-8 border-t-2 border-forest-950">
            {TOWNS.map((city) => (
              <li key={city.slug} className="border-b border-forest-950/25">
                <Link href={`/service-areas/${city.slug}/`} className="group flex items-baseline justify-between gap-6 py-3">
                  <span className="font-display text-xl decoration-gold-600 decoration-[3px] underline-offset-[5px] group-hover:underline">{city.name}</span>
                  <span>{city.avgResponseMinutes} minutes</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/service-areas/" className="mt-6 inline-block font-bold underline decoration-gold-600 decoration-[3px] underline-offset-[6px]">
            Check your town or county
          </Link>
        </div>

        <svg viewBox="0 0 400 400" className={`${css.map} mx-auto w-full max-w-[560px]`} role="img" aria-label="Diagram of the seven towns around Quarry Flat, each within 35 miles">
          {[10, 20, 35].map((mi) => (
            <g key={mi}>
              <circle cx="200" cy="200" r={radius(mi)} className={css.ring} />
              <text x={200 - radius(mi) * Math.SQRT1_2 - 4} y={200 + radius(mi) * Math.SQRT1_2 + 12} textAnchor="end" className="fill-forest-950 text-[11px]">{mi} miles</text>
            </g>
          ))}
          {TOWNS.slice(1).map((city, i) => {
            const { x, y } = position(city.slug, city.milesFromHQ)
            return <line key={city.slug} x1="200" y1="200" x2={x} y2={y} pathLength={1} className={css.road} style={{ '--i': i } as React.CSSProperties} />
          })}
          {TOWNS.slice(1).map((city, i) => {
            const { x, y } = position(city.slug, city.milesFromHQ)
            const right = x > 330
            return (
              <g key={city.slug}>
                <circle cx={x} cy={y} r="6" className={css.pin} style={{ '--i': i } as React.CSSProperties} />
                <text x={right ? x + 4 : x} y={y + (y > 200 ? 21 : -13)} textAnchor={right ? 'end' : 'middle'} className="fill-forest-950 text-[14px] font-bold" stroke="#fff" strokeWidth="5" paintOrder="stroke">{city.name}</text>
              </g>
            )
          })}
          <path d="M184 206v-13l16-14 16 14v13Z" fill="#04140e" stroke="#fff" strokeWidth="3" />
          <text x="200" y="224" textAnchor="middle" className="fill-forest-950 text-[14px] font-bold" stroke="#fff" strokeWidth="5" paintOrder="stroke">Quarry Flat</text>
        </svg>
      </div>
    </section>
  )
}
