const STEPS: { when: string; title: string; body: string }[] = [
  { when: 'Day 1', title: 'You call or write', body: 'A person calls back within 2 business hours to book a time.' },
  { when: 'Day 2', title: 'We fly the drone', body: 'It takes about 30 minutes and nobody walks on your shingles.' },
  { when: 'Day 3', title: 'You get one fixed price', body: 'Marked-up photos and a line for every item. We bring shingle samples to the door.' },
  { when: 'Install day', title: 'We start at 7 AM', body: 'Most homes are torn off, repaired and roofed the same day.' },
  { when: 'That evening', title: 'We walk it with you', body: 'We sweep the yard for nails and hand over your warranty.' },
]

export function ProcessSection() {
  return (
    <section id="process" className="bg-sky-pale text-forest-950 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2 className="font-display text-4xl leading-[1.05] lg:text-[3.25rem]">Two weeks, start to finish</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed">
          Most of that is waiting for materials and a dry day. This is what happens on your side of it.
        </p>
        <ol className="mt-10 grid lg:mt-14 lg:grid-cols-5">
          {STEPS.map(({ when, title, body }) => (
            <li key={title} className="border-l-4 border-forest-950 pb-8 pl-5 last:pb-0 lg:border-l-0 lg:border-t-4 lg:pb-0 lg:pl-0 lg:pr-6 lg:pt-5">
              <p className="font-semibold">{when}</p>
              <h3 className="mt-1 font-display text-xl leading-tight">{title}</h3>
              <p className="mt-2 leading-relaxed">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
