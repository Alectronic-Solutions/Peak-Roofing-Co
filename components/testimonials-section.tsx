import { REVIEWS } from '@/lib/reviews'

const FEATURED = ['Margaret T.', 'David P.', 'Susan M.']
const [lead, ...rest] = FEATURED.map((name) => REVIEWS.find((r) => r.name === name)!)

function By({ name, town, serviceLabel }: { name: string; town: string; serviceLabel: string }) {
  return (
    <figcaption className="mt-5 text-[15px]">
      <span className="block font-bold">{name}, {town}</span>
      Sample quote. {serviceLabel}
    </figcaption>
  )
}

/** Sample quotes, labelled one by one. One reads large; two sit beside it. */
export function TestimonialsSection() {
  return (
    <section id="reviews" className="bg-[#F7B733] py-16 text-forest-950 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2 className="font-display text-4xl leading-[1.12] lg:text-[3.25rem]">What a good job sounds like</h2>
        <p className="mt-4 max-w-[60ch] text-lg">
          These quotes were written for this demo. Peak is a fictional company and these are not real customers.
        </p>
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-16">
          <figure className="lg:col-span-7">
            <blockquote className="font-display text-2xl leading-snug lg:text-[2rem]">“{lead.body}”</blockquote>
            <By {...lead} />
          </figure>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {rest.map((r) => (
              <figure key={r.name} className="border-t-2 border-forest-950 pt-5">
                <blockquote className="text-[17px] leading-relaxed">“{r.body}”</blockquote>
                <By {...r} />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
