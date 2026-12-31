'use client'

import { useEffect, useRef } from 'react'
import css from './roof-slab.module.css'
import { SceneFrames, type SceneHandle } from './SceneFrames'

/*
  The roof beside an inside page's title, doing what that page is about.
  Pictures are rendered in Blender (public/scenes). "layers" borrows the first half of the home page's set.
*/
export type RoofScene = 'layers' | 'storm' | 'drone' | 'claim' | 'flat' | 'renew'

const LAST = 15
const LAYERS_LAST = 14

export function RoofPicture({ kind }: { kind: RoofScene }) {
  const box = useRef<HTMLDivElement>(null)
  const scene = useRef<SceneHandle>(null)
  const layers = kind === 'layers'
  const last = layers ? LAYERS_LAST : LAST
  useEffect(() => {
    const el = box.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return scene.current?.to(Math.round(last * (kind === 'renew' ? 0.5 : 0.85)), true)
    let frame = 0
    const update = () => {
      frame = 0
      const top = el.getBoundingClientRect().top + window.scrollY
      scene.current?.to(last * Math.min(1, 0.2 + window.scrollY / Math.max(260, top + el.offsetHeight * 0.55)))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame) }
  }, [kind, last])
  return (
    <div ref={box} className={css.small}>
      {layers
        ? <SceneFrames handle={scene} dir="roof" count={35} range={[0, LAYERS_LAST]} first={4} width={1280} height={1024} />
        : <SceneFrames handle={scene} dir={kind} count={LAST + 1} first={3} phoneStep={1} width={960} height={800} />}
    </div>
  )
}
