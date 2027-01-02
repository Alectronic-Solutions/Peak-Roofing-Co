'use client'

import { useState } from 'react'
import { asset } from '@/lib/company'

// Sizes are the ones storm spotters use. One inch is the size the National Weather Service calls severe.
const SIZES = [
  { id: 'pea', name: 'Pea', inches: 0.25, head: 'Your roof is most likely fine', text: 'Small hail rarely hurts sound shingles. Clear the gutters and keep an eye on any roof past 15 years old.' },
  { id: 'dime', name: 'Dime', inches: 0.7, head: 'Look at the soft metal', text: 'Check gutters, vents and the AC fins for dings. Old or brittle shingles can lose granules at this size.' },
  { id: 'quarter', name: 'Quarter', inches: 1, head: 'Worth an inspection', text: 'This is where the weather service starts calling a storm severe. Bruises on shingles are hard to see from the ground.' },
  { id: 'golf', name: 'Golf ball', inches: 1.75, head: 'Get it looked at this week', text: 'Expect dents in metal and bruised or cracked shingles on the side the wind came from. Photograph the hail and the date.' },
  { id: 'baseball', name: 'Baseball', inches: 2.75, head: 'Call today', text: 'Hail this big can crack decking and skylights. Check the attic for daylight and drips, and stay off the roof.' },
]
const IN = 62 // one inch in drawing units

export default function HailSize() {
  const [on, setOn] = useState(2)
  const s = SIZES[on]
  const r = (s.inches * IN) / 2
  return (
    <section aria-labelledby="hail-size" className="bg-forest-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">
        <div>
          <h2 id="hail-size" className="font-display text-4xl leading-[1.05] sm:text-5xl">How big was the hail?</h2>
          <fieldset className="mt-7">
            <legend className="text-lg">Pick the closest match.</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {SIZES.map((x, i) => (
                <label key={x.id} className={`flex min-h-12 cursor-pointer items-center border-2 px-5 text-lg font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-4 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-white ${i === on ? 'border-gold-400 bg-gold-400 text-forest-950' : 'border-white/50 hover:border-white'}`}>
                  <input type="radio" name="hail" value={x.id} checked={i === on} onChange={() => setOn(i)} className="sr-only" />
                  {x.name}
                </label>
              ))}
            </div>
          </fieldset>
          <div role="status" className="mt-8 min-h-[10rem]">
            <p className="font-display text-3xl leading-tight text-gold-400">{s.head}</p>
            <p className="mt-3 max-w-[52ch] text-lg leading-relaxed">{s.text}</p>
          </div>
          <p className="mt-4 text-white/80">A rough guide. Wind, roof age and pitch matter as much as size.</p>
        </div>
        <svg aria-hidden="true" viewBox="0 0 480 330" className="w-full self-end overflow-hidden">
          <defs>
            <radialGradient id="ice" cx=".36" cy=".3" r=".78">
              <stop offset="0" stopColor="#fff" /><stop offset=".45" stopColor="#dcebf0" /><stop offset=".8" stopColor="#9dbcc8" /><stop offset="1" stopColor="#6f93a2" />
            </radialGradient>
            <radialGradient id="ring" cx=".5" cy=".5" r=".5">
              <stop offset=".3" stopColor="#fff" stopOpacity=".55" /><stop offset=".55" stopColor="#fff" stopOpacity="0" /><stop offset=".72" stopColor="#fff" stopOpacity=".4" /><stop offset=".9" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <image href={asset('/images/shingle-strip.webp')} x="-20" y="228" width="520" height="102" preserveAspectRatio="xMidYMin slice" />
          <g key={s.id} className="hail-drop">
            <ellipse cx="240" cy="232" rx={r * 0.9} ry={Math.max(2, r * 0.14)} fill="#000" fillOpacity=".5" />
            <circle cx="240" cy={231 - r} r={r} fill="url(#ice)" />
            <circle cx={240 + r * 0.08} cy={231 - r * 0.96} r={r * 0.8} fill="url(#ring)" />
          </g>
          <g stroke="#FBBF24" strokeWidth="2.5" fill="#fff" fontSize="20" fontWeight="600">
            <path d={`M${240 - r} 40V22M${240 + r} 40V22M${240 - r} 31H${240 + r}`} fill="none" />
            <text x={240 + r + 14} y="38" stroke="none">{s.inches} in</text>
          </g>
        </svg>
      </div>
    </section>
  )
}
