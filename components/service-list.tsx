import Link from 'next/link'
import { SERVICES } from '@/lib/services'

/** Every service on one line with its price, so they can be compared. */
export function ServiceList({ descriptions = true }: { descriptions?: boolean }) {
  return (
    <ul className="border-t-2 border-forest-950">
      {SERVICES.map((s) => (
        <li key={s.slug} className="border-b border-forest-950/25">
          <Link href={`/services/${s.slug}/`} className="group grid gap-x-12 gap-y-2 py-6 lg:grid-cols-[1fr_1.5fr_11rem] lg:items-baseline lg:py-8">
            <span className="font-display text-2xl leading-tight decoration-gold-600 decoration-[3px] underline-offset-[6px] group-hover:underline lg:text-[1.75rem]">{s.title}</span>
            <span className="max-w-[60ch] leading-relaxed">{descriptions ? s.description : s.tagline}</span>
            <span className="text-lg font-bold lg:text-right">{s.price}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
