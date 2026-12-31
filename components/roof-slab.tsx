'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import css from './roof-slab.module.css'

/*
  A square of roof built from real sheets in CSS 3D: decking, ice barrier, underlayment, shingles, ridge vent.
  The home page opens it up layer by layer. Inside pages show what that service does to it.
*/
const W = 440
const H = 340
const NEW = ['#3A4B45', '#2F3F3A', '#465952', '#35463F', '#50635B']
const OLD = ['#6d6a60', '#5c5a52', '#7b776a', '#66635a', '#847f71']

function Shingles({ tones = NEW, missing = [] as number[] }) {
  const tabs: ReactNode[] = []
  const rows = 10
  let n = 0
  for (let r = 0; r < rows; r++) {
    let x = -((r * 17) % 40)
    let i = 0
    while (x < W) {
      const w = 34 + ((r * 7 + i * 5) % 4) * 7
      const y = (r * H) / rows
      if (!missing.includes(n)) tabs.push(<rect key={n} x={x} y={y} width={w - 1.6} height={H / rows - 1.4} fill={tones[(r * 3 + i * 2) % 5]} />)
      n++
      i++
      x += w
    }
  }
  return (
    <svg className={css.face} viewBox={`0 0 ${W} ${H}`}>
      <rect width={W} height={H} fill={missing.length ? '#c79b61' : '#1B2824'} />
      {missing.length > 0 && <path d={`M0 0H${W}V${H}H0Z`} fill="#1B2824" opacity=".25" />}
      {tabs}
      {Array.from({ length: rows }, (_, r) => <rect key={`s${r}`} y={((r + 1) * H) / rows - 6} width={W} height="5" fill="#000" opacity=".2" />)}
    </svg>
  )
}

const Deck = () => (
  <svg className={css.face} viewBox={`0 0 ${W} ${H}`}>
    <rect width={W} height={H} fill="#D8A868" />
    <path d="M0 85H440M0 170H440M0 255H440M150 0V85M330 0V85M70 85V170M250 85V170M150 170V255M330 170V255M70 255V340M250 255V340" stroke="#9A6A2E" strokeWidth="3" />
    <path d="M20 30q60 14 110 0M180 50q70-14 130 4M20 130q20 8 40 0M100 120q70 16 130 0M280 140q70-16 140 0M20 215q60 14 110 0M180 205q60 16 130 0M20 300q20 10 40 0M100 290q70 16 130 0M280 310q70-16 140 0" fill="none" stroke="#c08f4f" strokeWidth="2.5" />
  </svg>
)
const Ice = () => (
  <svg className={css.face} viewBox={`0 0 ${W} ${H}`}>
    <path d="M0 215H440V340H0Z" fill="#1F6F8B" />
    <path d="M0 278H440" stroke="#8CC3D4" strokeWidth="3" strokeDasharray="16 11" />
    <path d="M0 215H440" stroke="#8CC3D4" strokeWidth="3" />
  </svg>
)
const Under = () => (
  <svg className={css.face} viewBox={`0 0 ${W} ${H}`}>
    <rect width={W} height={H} fill="#E9EDE6" />
    <path d="M0 68H440M0 136H440M0 204H440M0 272H440" stroke="#A9B5AC" strokeWidth="2.5" />
    <path d="M30 40h70M190 40h70M350 40h70M30 108h70M190 108h70M350 108h70M30 176h70M190 176h70M350 176h70M30 244h70M190 244h70M350 244h70M30 312h70M190 312h70M350 312h70" stroke="#c4cec5" strokeWidth="7" />
  </svg>
)
const Ridge = () => (
  <div className={css.ridge}>
    <svg className={css.face} viewBox="0 0 452 36" preserveAspectRatio="none">
      <rect width="452" height="36" rx="3" fill="#1B2824" />
      <path d="M0 6H452M0 30H452" stroke="#F59E0B" strokeWidth="3" />
      <path d="M56 0V36M113 0V36M169 0V36M226 0V36M282 0V36M339 0V36M395 0V36" stroke="#50635B" strokeWidth="2" />
    </svg>
  </div>
)

function Sheet({ z, gap, edge, on, half, children }: { z: number; gap: number; edge: string; on?: boolean; half?: boolean; children: ReactNode }) {
  const side: CSSProperties = { background: edge, ...(half ? { top: '63.3%' } : null) }
  return (
    <div className={css.lift} style={{ '--z': `${z}px`, '--gap': `${gap}px` } as CSSProperties}>
      <div className={css.sheet} data-on={on}>
        <div className={css.edge} style={side} />
        <div className={`${css.edge} ${css.edge2}`} style={side} />
        {children}
      </div>
    </div>
  )
}

/** All five layers. `active` slides one of them out so you can see it. */
export function RoofLayers({ active = -1, step = 74 }: { active?: number; step?: number }) {
  return (
    <div className={css.slab}>
      <div className={css.shade} />
      <Sheet z={0} gap={step * -2} edge="#A87637" on={active === 0}><Deck /><div className={css.gutter} /></Sheet>
      <Sheet z={8} gap={step * -1} edge="#17566c" on={active === 1} half><Ice /></Sheet>
      <Sheet z={16} gap={0} edge="#b9c2ba" on={active === 2}><Under /></Sheet>
      <Sheet z={24} gap={step} edge="#121d19" on={active === 3}><Shingles /></Sheet>
      <Sheet z={34} gap={step * 1.75} edge="transparent" on={active === 4}><Ridge /></Sheet>
    </div>
  )
}

export type RoofScene = 'layers' | 'storm' | 'drone' | 'claim' | 'flat' | 'renew'

const HITS = [[70, 60], [150, 118], [250, 70], [330, 150], [110, 210], [210, 190], [380, 250], [280, 275]]

function Scene({ kind }: { kind: RoofScene }) {
  if (kind === 'layers') return <RoofLayers step={52} />
  if (kind === 'flat')
    return (
      <div className={css.slab}>
        <div className={css.shade} />
        <div className={css.edge} style={{ background: '#8f8a7b', transform: 'translateZ(-40px)' }} />
        {[-32, -24, -16, -8].map((z) => <div key={z} className={css.face} style={{ background: '#b7b1a1', transform: `translateZ(${z}px)`, position: 'absolute', inset: 0 }} />)}
        <svg className={css.face} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute' }}>
          <rect width={W} height={H} fill="#f3f2ec" />
          <path d="M0 85H440M0 170H440M0 255H440" stroke="#c9c7bc" strokeWidth="3" />
          <circle cx="360" cy="290" r="13" fill="#5b615c" /><circle cx="360" cy="290" r="6" fill="#1b2824" />
        </svg>
        {/* The last roll of membrane unrolling across the roof */}
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 85, overflow: 'hidden', transform: 'translateZ(1px)' }}>
          <div style={{ position: 'absolute', inset: 0, background: '#c79b61', transform: 'translateX(calc(var(--p) * 100%))' }} />
        </div>
        {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ position: 'absolute', bottom: 0, left: 0, height: 85, width: 26, borderRadius: 4, background: i % 2 ? '#e6e4da' : '#cfccc0', transform: `translateX(calc(var(--p) * ${W}px - 13px)) translateZ(${2 + i * 5}px)` }} />)}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} style={{ position: 'absolute', left: 64, top: 48, width: 110, height: 82, background: i === 6 ? '#dfe5e2' : '#94a39c', boxShadow: i === 6 ? 'inset 0 0 0 9px #b7c3bd, inset 0 0 0 26px #5f706a' : undefined, transform: `translateZ(${i * 9}px)` }} />)}
      </div>
    )
  return (
    <div className={css.slab}>
      <div className={css.shade} />
      <div className={css.edge} style={{ background: '#A87637', transform: 'translateZ(-18px)' }} />
      <div className={css.edge} style={{ background: '#D8A868', transform: 'translateZ(-10px)' }} />
      <Sheet z={8} gap={0} edge="#121d19">
        <Shingles missing={kind === 'storm' ? [40, 41, 51, 52, 53, 62, 63, 64, 74] : []} />
      </Sheet>
      <div className={css.gutter} />
      <div className={css.lift} style={{ '--z': '18px', '--gap': '0px' } as CSSProperties}><Ridge /></div>
      {kind === 'renew' && <div className={css.wipe}><div><Shingles tones={OLD} /></div></div>}
      {kind === 'storm' && (
        <svg className={css.tarp} viewBox="0 0 255 197">
          <path d="M0 4Q64-4 128 4T255 2V193Q190 201 128 193T0 195Z" fill="#2A7FC0" />
          <path d="M42 0V196M86 0V196M170 0V196M213 0V196" stroke="#175a90" strokeWidth="3" />
          <path d="M10 14h1M244 14h1M10 183h1M244 183h1M128 14h1M128 183h1" stroke="#04140E" strokeWidth="11" strokeLinecap="round" />
        </svg>
      )}
      {(kind === 'drone' || kind === 'claim') && (
        <svg className={css.marks} viewBox={`0 0 ${W} ${H}`}>
          {HITS.map(([x, y], i) => (
            <g key={i} className={kind === 'claim' ? css.mark : undefined} data-mark={(i + 0.5) / HITS.length}>
              <circle cx={x} cy={y} r="6" fill="#0c1613" />
              {kind === 'claim' && <circle cx={x} cy={y} r="17" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="60 6" />}
            </g>
          ))}
        </svg>
      )}
      {kind === 'drone' && (
        <>
          <div className={css.beam} />
          <div className={css.drone}>
            <svg className={css.face} viewBox="0 0 170 170" style={{ position: 'absolute' }}>
              <path d="M37 37L133 133M133 37L37 133" stroke="#07261B" strokeWidth="10" />
              <rect x="58" y="52" width="54" height="66" rx="14" fill="#F4F1E8" stroke="#07261B" strokeWidth="5" />
              <circle cx="85" cy="100" r="9" fill="#07261B" />
            </svg>
            {[[0, 0], [96, 0], [0, 96], [96, 96]].map(([left, top]) => <span key={`${left}${top}`} className={css.rotor} style={{ left, top, transform: 'translateZ(9px)' }} />)}
          </div>
        </>
      )}
    </div>
  )
}

/** The roof beside an inside page's title. It works as the page scrolls. */
export function RoofPicture({ kind }: { kind: RoofScene }) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const show = (p: number) => {
      el.style.setProperty('--p', p.toFixed(3))
      el.style.setProperty('--open', p.toFixed(3))
      el.querySelectorAll<SVGGElement>('[data-mark]').forEach((m) => { m.style.opacity = Number(m.dataset.mark) <= p + 0.2 ? '1' : '0' })
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return show(kind === 'renew' ? 0.5 : 0.85)
    let frame = 0
    const update = () => {
      frame = 0
      const top = el.getBoundingClientRect().top + window.scrollY
      show(Math.min(1, 0.22 + window.scrollY / Math.max(260, top + el.offsetHeight * 0.55)))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame) }
  }, [kind])
  return (
    <div ref={box} aria-hidden="true" className={`${css.box} h-[270px] [--fit:0.62] sm:h-[340px] sm:[--fit:0.8] lg:h-[430px] lg:[--fit:1]`} style={{ '--p': 0.22, '--open': 0.22 } as CSSProperties}>
      <Scene kind={kind} />
    </div>
  )
}
