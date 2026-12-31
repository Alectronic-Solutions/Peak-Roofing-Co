'use client'

import { useEffect, useRef, useState } from 'react'
import { SceneFrames, type SceneHandle } from './scene-frames'
import css from './roof-slab.module.css'

const LAYERS = [
  { name: 'Decking', text: 'The plywood everything is nailed to. We photograph it bare, and any soft sheet is swapped at a price you agreed before we started.' },
  { name: 'Ice barrier', text: 'A sticky membrane along the gutters. When snow melts and refreezes there, this is what keeps the water out of your ceiling.' },
  { name: 'Underlayment', text: 'A second skin over the whole roof. If a storm takes shingles off, this holds until our crew gets there.' },
  { name: 'Shingles', text: 'The part you see. Class 4 shingles are made to take hail, and some insurers charge less for a house that has them.' },
  { name: 'Ridge vent', text: 'A gap along the peak that lets hot attic air out, so the shingles don’t cook from below in July.' },
]

/*
  The scene has 35 frames. 0 to 14 lift the roof apart. After that each layer slides out in turn, four frames each,
  and layer i is fully out on frame 18 + 4i.
*/
const OPEN = 14
const frameFor = (active: number, open: number) => (active < 0 ? OPEN * open : OPEN + 4 + active * 4)

/** The opening: a finished square of roof that comes apart as you scroll, then shows each layer in turn. */
export function RoofOpening({ children }: { children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null)
  const scene = useRef<SceneHandle>(null)
  const [active, setActive] = useState(-1)
  const picked = useRef(false)

  useEffect(() => {
    const el = track.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActive(3)
      scene.current?.to(frameFor(3, 1), true)
      return
    }
    const wide = window.matchMedia('(min-width: 1024px)')
    let frame = 0
    const update = () => {
      frame = 0
      if (wide.matches) {
        const r = el.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)))
        const layer = p < 0.2 ? -1 : Math.min(4, Math.floor((p - 0.2) / 0.16))
        setActive(layer)
        scene.current?.to(frameFor(layer, Math.min(1, p / 0.18)))
      } else {
        if (picked.current) return
        const p = Math.min(1, window.scrollY / 420)
        const layer = p < 0.85 ? -1 : 1
        setActive(layer)
        scene.current?.to(frameFor(layer, Math.min(1, p / 0.8)))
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
    scene.current?.to(frameFor(i, 1))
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
            <div className={css.art}>
              <SceneFrames dir="roof" count={35} width={1280} height={1024} handle={scene} />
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
