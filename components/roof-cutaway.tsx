'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { RoofLayers } from './roof-slab'
import css from './roof-slab.module.css'

const LAYERS = [
  { name: 'Decking', text: 'The plywood everything is nailed to. We photograph it bare, and any soft sheet is swapped at a price you agreed before we started.' },
  { name: 'Ice barrier', text: 'A sticky membrane along the gutters. When snow melts and refreezes there, this is what keeps the water out of your ceiling.' },
  { name: 'Underlayment', text: 'A second skin over the whole roof. If a storm takes shingles off, this holds until our crew gets there.' },
  { name: 'Shingles', text: 'The part you see. Class 4 shingles are made to take hail, and some insurers charge less for a house that has them.' },
  { name: 'Ridge vent', text: 'A gap along the peak that lets hot attic air out, so the shingles don’t cook from below in July.' },
]

/** The opening: a finished square of roof that comes apart as you scroll, then shows each layer in turn. */
export function RoofOpening({ children }: { children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(-1)
  const picked = useRef(false)

  useEffect(() => {
    const el = track.current
    const art = box.current
    if (!el || !art) return
    const set = (p: number, open: number) => {
      art.style.setProperty('--p', p.toFixed(3))
      art.style.setProperty('--open', open.toFixed(3))
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActive(3)
      return set(0.6, 1)
    }
    const wide = window.matchMedia('(min-width: 1024px)')
    let frame = 0
    const update = () => {
      frame = 0
      if (wide.matches) {
        const r = el.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)))
        set(p, Math.min(1, 0.12 + p / 0.28))
        setActive(p < 0.2 ? -1 : Math.min(4, Math.floor((p - 0.2) / 0.16)))
      } else {
        const p = Math.min(1, window.scrollY / 420)
        set(p, 0.12 + p * 0.88)
        if (!picked.current) setActive(p < 0.35 ? -1 : 1)
      }
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  function choose(i: number) {
    picked.current = true
    setActive(i)
    const el = track.current
    if (!el || el.offsetHeight <= window.innerHeight * 1.5 || !window.matchMedia('(min-width: 1024px)').matches) return
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (0.28 + i * 0.16) * (el.offsetHeight - window.innerHeight), behavior: 'smooth' })
  }

  return (
    <div ref={track} className={css.track}>
      <div className={css.pin}>
        <div className="mx-auto grid w-full max-w-7xl gap-4 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-10 lg:pt-[92px]">
          <div className="lg:col-span-5">{children}</div>
          <div className="lg:col-span-7">
            <div ref={box} aria-hidden="true" className={`${css.box} h-[330px] [--fit:0.62] sm:h-[430px] sm:[--fit:0.9] lg:h-[min(560px,58svh)] lg:[--fit:0.8] xl:[--fit:0.92]`} style={{ '--open': 0.12, '--at': '43%' } as CSSProperties}>
              <RoofLayers active={active} />
            </div>
            <div role="group" aria-label="Layers of a roof, from the bottom up" className="relative mt-2 flex flex-wrap gap-1.5 sm:gap-2">
              {LAYERS.map((l, i) => (
                <button
                  key={l.name}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => choose(i)}
                  className={`min-h-11 rounded-md px-3 text-[15px] font-semibold transition-colors ${
                    i === active ? 'bg-forest-900 text-white' : 'bg-white text-forest-950 hover:bg-forest-900/10'
                  }`}
                >
                  {i + 1}. {l.name}
                </button>
              ))}
            </div>
            <p className="mt-3 min-h-[7rem] max-w-[56ch] text-[17px] leading-relaxed text-forest-950 sm:min-h-[5rem]">
              {active < 0 ? 'This is a finished roof. Scroll to take it apart, or pick a layer.' : LAYERS[active].text}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
