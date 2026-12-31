'use client'

import Link from 'next/link'
import { useState } from 'react'

const FINANCING_TIERS = [
  {
    name: '5-year plan',
    apr: 12.9,
    aprDisplay: '12.9%',
    term: '60 mo.',
    termFull: '60 months / 5 years',
    minCredit: '580+',
    badge: null,
    highlight: false,
  },
  {
    name: '10-year plan',
    apr: 9.9,
    aprDisplay: '9.9%',
    term: '120 mo.',
    termFull: '120 months / 10 years',
    minCredit: '640+',
    badge: 'Most Popular',
    highlight: true,
  },
  {
    name: '15-year plan',
    apr: 6.9,
    aprDisplay: '6.9%',
    term: '180 mo.',
    termFull: '180 months / 15 years',
    minCredit: '720+',
    badge: 'Best Rate',
    highlight: false,
  },
]

const COST_PER_SQFT = 4.5

function calcMonthlyPayment(principal: number, annualRate: number, months: number): number {
  if (annualRate === 0) return principal / months
  const r = annualRate / 100 / 12
  return (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)
}

export function FinancingHub() {
  const [sqft, setSqft] = useState(1800)
  const [selectedTier, setSelectedTier] = useState(1)

  const principal = sqft * COST_PER_SQFT
  const tier = FINANCING_TIERS[selectedTier]
  const monthly = calcMonthlyPayment(principal, tier.apr, parseInt(tier.term))

  return (
    <section id="financing" className="bg-white py-16 text-forest-950 sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:px-10">
        <div>
          <h2 className="font-display text-4xl leading-[1.12] lg:text-[3.25rem]" aria-live="polite">
            A new roof for about ${Math.round(monthly)} a month
          </h2>

          <div className="mt-10 flex items-baseline justify-between gap-4">
            <label htmlFor="roof-size" className="text-lg font-semibold">Roof size</label>
            <output htmlFor="roof-size" className="font-display text-2xl">{sqft.toLocaleString()} sq ft</output>
          </div>
          <input
            id="roof-size"
            type="range"
            min={500}
            max={5000}
            step={100}
            value={sqft}
            onChange={(e) => setSqft(Number(e.target.value))}
            aria-valuetext={`${sqft.toLocaleString()} square feet`}
            className="mt-3 h-11 w-full cursor-pointer accent-forest-950"
          />

          <fieldset className="mt-6">
            <legend className="text-lg font-semibold">Pay it off over</legend>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {FINANCING_TIERS.map((t, i) => (
                <label key={t.name} className="cursor-pointer">
                  <input
                    type="radio"
                    name="term"
                    className="peer sr-only"
                    checked={i === selectedTier}
                    onChange={() => setSelectedTier(i)}
                  />
                  <span className="block rounded-md border-2 border-forest-950/25 px-3 py-3 peer-checked:border-forest-950 peer-checked:bg-forest-950 peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-forest-950">
                    <span className="block font-display text-lg leading-tight">{t.name.replace('-year plan', ' years')}</span>
                    <span className="block text-sm">{t.aprDisplay} APR</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="lg:pt-2">
          <dl className="divide-y divide-forest-950/20 border-y-2 border-forest-950">
            {[
              ['Roof price', `$${principal.toLocaleString('en-US', { maximumFractionDigits: 0 })}`],
              ['Rate', `${tier.aprDisplay} APR`],
              ['Credit score', tier.minCredit],
              ['First payment', '30 days after we finish'],
              ['Fee to pay it off early', 'None'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-6 py-4">
                <dt>{k}</dt>
                <dd className="text-right font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <Link
            href="/#contact"
            className="mt-7 inline-flex min-h-[3.25rem] items-center rounded-md bg-forest-950 px-6 font-semibold text-white hover:bg-forest-800"
          >
            Ask about financing
          </Link>
          <p className="mt-5 text-sm leading-relaxed">
            Example figures at $4.50 a square foot. Loans come from third-party lenders and depend on credit approval.
            Checking your rate does not affect your score.
          </p>
        </div>
      </div>
    </section>
  )
}
