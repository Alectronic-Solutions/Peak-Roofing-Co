'use client'

import { useEffect, useImperativeHandle, useRef, type Ref } from 'react'
import { framePlayer, type FramePlayer } from '@/lib/frames'
import { asset } from '@/lib/company'

export type SceneHandle = { to: (frame: number, jump?: boolean) => void }

type Props = {
  /** Folder under /public/scenes. It holds d/ (computers) and p/ (phones, every `phoneStep`th frame). */
  dir: string
  count: number
  phoneStep?: number
  /** The frame shown before anything runs. */
  first?: number
  width: number
  height: number
  className?: string
  glide?: number
  handle: Ref<SceneHandle>
}

const two = (n: number) => String(n).padStart(2, '0')

/** A rendered scene that a page moves by hand. The first frame is a plain picture; the rest arrive after the page has loaded. */
export function SceneFrames({ dir, count, phoneStep = 2, first = 0, width, height, className = '', glide, handle }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const player = useRef<FramePlayer | null>(null)
  const last = useRef(first)
  const per = useRef(1)

  useImperativeHandle(handle, () => ({
    to(frame, jump) {
      last.current = frame
      player.current?.to(frame / per.current, jump)
    },
  }), [])

  useEffect(() => {
    const phone = window.matchMedia('(max-width: 767px)')
    const start = () => {
      player.current?.stop()
      if (!canvas.current) return
      per.current = phone.matches ? phoneStep : 1
      const set = phone.matches ? 'p' : 'd'
      player.current = framePlayer(canvas.current, (n) => asset(`/scenes/${dir}/${set}/${two(n)}.avif`), Math.floor((count - 1) / per.current) + 1, glide)
      player.current.to(last.current / per.current, true)
    }
    start()
    phone.addEventListener('change', start)
    return () => { phone.removeEventListener('change', start); player.current?.stop() }
  }, [dir, count, phoneStep, glide])

  return (
    <div className={`scene-frames ${className}`} aria-hidden="true">
      <picture>
        <source media="(max-width: 767px)" srcSet={asset(`/scenes/${dir}/p/${two(Math.round(first / phoneStep))}.avif`)} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(`/scenes/${dir}/d/${two(first)}.avif`)} width={width} height={height} alt="" fetchPriority="high" />
      </picture>
      <canvas ref={canvas} width={width} height={height} />
    </div>
  )
}
