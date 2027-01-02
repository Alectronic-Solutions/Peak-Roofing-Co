'use client'

import { useEffect, useRef } from 'react'
import type { Path } from '@/lib/photo-gl'
import { PhotoScene, type PhotoHandle } from './PhotoScene'
import css from './roof-slab.module.css'

/* The photo beside an inside page's title. The camera moves in a little as you scroll. */
export type RoofScene = 'layers' | 'storm' | 'drone' | 'claim' | 'flat' | 'renew'

/** Which photo in public/photos/layers each page shows. */
const PHOTO: Record<RoofScene, number> = { drone: 0, claim: 1, layers: 3, renew: 5, storm: 6, flat: 7 }
const drift: Path = (_, p) => ({ z: 0.3 * p, zoom: 1.02 + 0.08 * p })

export function RoofPicture({ kind }: { kind: RoofScene }) {
  const scene = useRef<PhotoHandle>(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => { frame = 0; scene.current?.to(0, Math.min(1, window.scrollY / 700)) }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame) }
  }, [])
  return <PhotoScene handle={scene} dir="layers" from={PHOTO[kind]} width={1300} height={1200} path={drift} phone="(max-width: 767px)" className={css.small} />
}
