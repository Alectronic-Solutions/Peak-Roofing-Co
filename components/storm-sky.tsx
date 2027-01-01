import { asset } from '@/lib/company'
import css from './alive.module.css'

/** A tile of raindrops, each a thin streak that fades in from the top. Seeded, so it is the same on every build. */
function drops(count: number, w: number, h: number, long: number, alpha: number, seed: number) {
  let s = seed
  const next = () => (s = (s * 16807) % 2147483647) / 2147483647
  const lines = Array.from({ length: count }, () => {
    const x = (next() * w).toFixed(1)
    const len = long * (0.5 + next() * 0.7)
    const y = (next() * (h - len)).toFixed(1)
    return `<rect x='${x}' y='${y}' width='${(0.8 + next() * 0.7).toFixed(2)}' height='${len.toFixed(0)}' fill='url(#g)' opacity='${(alpha * (0.5 + next() * 0.5)).toFixed(2)}'/>`
  }).join('')
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'><defs><linearGradient id='g' x2='0' y2='1'><stop stop-color='#dcebf2' stop-opacity='0'/><stop offset='1' stop-color='#dcebf2'/></linearGradient></defs>${lines}</svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27')}")`
}

const NEAR = drops(34, 420, 560, 70, 0.62, 41)
const FAR = drops(60, 360, 480, 34, 0.38, 97)

/** Storm clouds and rain behind a dark section. Both move with the scroll. */
export function StormSky() {
  return (
    <div aria-hidden="true">
      <picture className={css.sky}>
        <source media="(max-width: 767px)" srcSet={asset('/photos/storm-p.avif')} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset('/photos/storm.avif')} alt="" width={1920} height={1347} loading="lazy" decoding="async" />
      </picture>
      <div className={css.rain} style={{ '--near': NEAR, '--far': FAR } as React.CSSProperties}><i /><i /></div>
    </div>
  )
}
