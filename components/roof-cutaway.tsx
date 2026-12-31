'use client'

import { useState } from 'react'

/*
  A roof with its layers peeled back, bottom to top. Every shape is worked out from one tilted
  plane: u runs along the ridge, v runs from the gutter up to the ridge.
*/
const at = (u: number, v: number, lift = 0) =>
  `${(52 + u * 560 + v * 128).toFixed(1)} ${(452 - v * 318 - lift).toFixed(1)}`
const plane = (u0: number, v0: number, u1: number, v1: number, lift = 0) =>
  `M${at(u0, v0, lift)}L${at(u1, v0, lift)}L${at(u1, v1, lift)}L${at(u0, v1, lift)}Z`

const COURSES = 11
const TONES = ['#3A4B45', '#2F3F3A', '#465952', '#35463F', '#50635B']
const FROM = 0.6 // where the shingles start

type Tab = { d: string; fill: string }
const tabs: Tab[] = []
for (let row = 0; row < COURSES; row++) {
  const v0 = row / COURSES
  const v1 = (row + 1) / COURSES
  const start = FROM + (row % 3) * 0.018
  let u = start
  let i = 0
  while (u < 1) {
    const w = 0.045 + ((row * 7 + i * 5) % 4) * 0.011
    tabs.push({
      d: plane(u, v0, Math.min(1, u + w - 0.003), v1 + 0.004, 9),
      fill: TONES[(row * 3 + i * 2) % TONES.length],
    })
    u += w
    i++
  }
}

const LAYERS = [
  { name: 'Decking', text: 'The plywood everything is nailed to. We photograph it bare, and any soft sheet is swapped at a price you agreed before we started.' },
  { name: 'Ice barrier', text: 'A sticky membrane along the gutters. When snow melts and refreezes there, this is what keeps the water out of your ceiling.' },
  { name: 'Underlayment', text: 'A second skin over the whole roof. If a storm takes shingles off, this holds until our crew gets there.' },
  { name: 'Shingles', text: 'The part you see. Class 4 shingles are made to take hail, and some insurers charge less for a house that has them.' },
  { name: 'Ridge vent', text: 'A gap along the peak that lets hot attic air out, so the shingles don’t cook from below in July.' },
]

export function RoofCutaway() {
  const [active, setActive] = useState(1)
  const dim = (i: number) => ({ opacity: active === i ? 1 : 0.86 })

  return (
    <div>
      <svg viewBox="40 84 720 466" className="block w-full" aria-hidden="true">
        {/* House under the roof */}
        <path d="M96 470H672V550H96Z" fill="#F4F1E8" />
        {[486, 502, 518, 534].map((y) => (
          <path key={y} d={`M96 ${y}H672`} stroke="#D5D0C0" strokeWidth="1.5" />
        ))}
        <path d="M96 470H672V480H96Z" fill="#07261B" opacity=".18" />

        <g className="roof-layer" style={{ animationDelay: '0ms' }} onClick={() => setActive(0)}>
          <path d={plane(0, 0, 1, 1)} fill="#D8A868" />
          <path d={`M${at(0, 0)}L${at(1, 0)}l0 16L52 468Z`} fill="#A87637" />
          {[0.25, 0.5, 0.75].map((v) => (
            <path key={v} d={`M${at(0, v)}L${at(1, v)}`} stroke="#9A6A2E" strokeWidth="2" />
          ))}
          {[0.1, 0.34, 0.58].map((u, i) => (
            <path key={u} d={`M${at(u, i % 2 ? 0.25 : 0)}L${at(u, i % 2 ? 0.5 : 0.25)}M${at(u, i % 2 ? 0.75 : 0.5)}L${at(u, i % 2 ? 1 : 0.75)}`} stroke="#9A6A2E" strokeWidth="2" />
          ))}
        </g>
        <g className="roof-layer" style={{ animationDelay: '160ms', ...dim(1) }} onClick={() => setActive(1)}>
          <path d={plane(0.14, 0, 1, 0.34, 3)} fill="#1F6F8B" />
          <path d={`M${at(0.14, 0.17, 3)}L${at(1, 0.17, 3)}`} stroke="#8CC3D4" strokeWidth="2" strokeDasharray="14 10" />
        </g>
        <g className="roof-layer" style={{ animationDelay: '320ms', ...dim(2) }} onClick={() => setActive(2)}>
          <path d={plane(0.36, 0.2, 1, 1, 6)} fill="#E9EDE6" />
          {[0.36, 0.52, 0.68, 0.84].map((v) => (
            <path key={v} d={`M${at(0.36, v, 6)}L${at(1, v, 6)}`} stroke="#A9B5AC" strokeWidth="1.5" />
          ))}
        </g>
        <g className="roof-layer" style={{ animationDelay: '480ms', ...dim(3) }} onClick={() => setActive(3)}>
          <path d={plane(FROM + 0.01, 0, 1, 1, 7)} fill="#1B2824" />
          {tabs.map((t) => (
            <path key={t.d} d={t.d} fill={t.fill} />
          ))}
        </g>
        <g className="roof-layer" style={{ animationDelay: '640ms' }} onClick={() => setActive(4)}>
          <path d={plane(0.7, 0.965, 1, 1.035, 14)} fill="#1B2824" />
          <path d={`M${at(0.7, 0.965, 14)}L${at(1, 0.965, 14)}`} stroke="#F59E0B" strokeWidth="4" />
        </g>
        {/* Gutter */}
        <path d="M46 462H618V478H46Z" fill="#FBFAF6" stroke="#B9B6A8" />

        {/* Numbered markers, matched to the buttons below. */}
        {[[0.07, 0.62], [0.25, 0.1], [0.48, 0.62], [0.8, 0.45], [0.85, 1]].map(([u, v], i) => {
          const [x, y] = at(u, v, i > 2 ? 12 : 4).split(' ').map(Number)
          const on = i === active
          return (
            <g key={i} onClick={() => setActive(i)} className="cursor-pointer">
              <circle cx={x} cy={y} r={on ? 23 : 18} fill={on ? '#F59E0B' : '#FFFFFF'} stroke="#04140E" strokeWidth="2.5" />
              <text x={x} y={y + 7} textAnchor="middle" fontSize="20" fontWeight="700" fill="#04140E">{i + 1}</text>
            </g>
          )
        })}
      </svg>

      <div role="group" aria-label="Layers of a roof, from the bottom up" className="mt-2 flex flex-wrap gap-1.5 sm:gap-2">
        {LAYERS.map((l, i) => (
          <button
            key={l.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`min-h-11 rounded-md px-3 text-[15px] font-semibold transition-colors ${
              i === active ? 'bg-forest-900 text-white' : 'bg-white text-forest-950 hover:bg-forest-900/10'
            }`}
          >
            {i + 1}. {l.name}
          </button>
        ))}
      </div>
      <p className="mt-3 min-h-[5.5rem] max-w-[56ch] text-[17px] leading-relaxed text-forest-950 sm:min-h-[3.75rem]" aria-live="polite">
        {LAYERS[active].text}
      </p>
    </div>
  )
}
