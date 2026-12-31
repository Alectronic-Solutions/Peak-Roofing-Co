import { PHONE_DISPLAY, PHONE_HREF, asset } from '@/lib/company'

const STEPS = [
  { title: 'We tarp it', desc: 'If water is getting in, a crew covers the hole first. Everything else can wait.' },
  { title: 'We photograph it', desc: 'A drone finds the hail bruises and lifted shingles you cannot see from the yard.' },
  { title: 'You file the claim', desc: 'We give you the photos and an itemized estimate, then meet the adjuster on the roof.' },
  { title: 'We fix it', desc: 'If the claim is approved, you usually pay your deductible and your insurer pays the rest.' },
]

export function StormCallout() {
  return (
    <section id="storm" className="bg-forest-950 text-white" aria-labelledby="storm-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-28">
        <div>
          <h2 id="storm-title" className="font-display text-4xl leading-[1.05] lg:text-[3.25rem]">
            Water coming in right now?
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed">
            Put a bucket under it, stay off the roof, and call. The storm line is answered day and night.
          </p>
          <a
            href={PHONE_HREF}
            className="mt-7 inline-flex min-h-[3.5rem] items-center rounded-md bg-gold-500 px-6 font-display text-xl text-forest-950 hover:bg-gold-400"
          >
            Call {PHONE_DISPLAY}
          </a>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset('/images/storm-callout.webp')}
            alt="Storm clouds over a neighborhood of shingle roofs"
            loading="lazy"
            decoding="async"
            className="mt-10 aspect-[16/9] w-full rounded-md object-cover"
          />
        </div>
        <div className="lg:pt-2">
          <ol className="divide-y divide-white/25 border-y border-white/25">
            {STEPS.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.5rem_1fr] py-6">
                <span className="font-display text-xl text-gold-400" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="font-display text-xl">{s.title}</h3>
                  <p className="mt-1.5 leading-relaxed">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 leading-relaxed">
            Most Illinois policies give you one to two years from the storm to file. Your policy sets the exact deadline.
          </p>
        </div>
      </div>
    </section>
  )
}
