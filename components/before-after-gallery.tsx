'use client'

import Link from 'next/link'
import { Reveal } from '@/components/ui/reveal'
import { BeforeAfterSlider } from '@/components/ui/before-after-slider'
import { asset } from '@/lib/company'

/** Each pair shows the kind of roof we tear off next to what we install in its place. */
const PROJECTS = [
  {
    id: 1,
    label: 'Shingle replacement',
    type: 'Curled 3-tab to architectural shingles',
    detail: 'Cracked, curling shingles that let water under the laps. Replaced with architectural shingles.',
    before: asset('/images/ba-shingle-before.webp'),
    after: asset('/images/ba-shingle-after.webp'),
    beforeAlt: 'Old brown asphalt shingles, curled and cracked along the edges',
    afterAlt: 'Close-up of new dark architectural asphalt shingles',
  },
  {
    id: 2,
    label: 'Flat roof replacement',
    type: 'Split membrane to new membrane',
    detail: 'A cracked, patched flat roof with an open hole, replaced with a new fully adhered membrane.',
    before: asset('/images/ba-flat-before.webp'),
    after: asset('/images/ba-flat-after.webp'),
    beforeAlt: 'Cracked flat roof membrane with a hole worn through',
    afterAlt: 'Roofer unrolling a new membrane across a flat roof',
  },
  {
    id: 3,
    label: 'Re-roof after moss damage',
    type: 'Moss-worn shingles to fresh install',
    detail: 'Moss holds moisture against the shingles and lifts the edges. Tear-off, new underlayment, new roof.',
    before: asset('/images/ba-moss-before.webp'),
    after: asset('/images/ba-moss-after.webp'),
    beforeAlt: 'Moss growing across an old asphalt shingle roof',
    afterAlt: 'Roofer nailing new shingles over synthetic underlayment',
  },
]

function SliderCard({
  project,
  tall = false,
}: {
  project: (typeof PROJECTS)[0]
  tall?: boolean
}) {
  return (
    <figure className="flex h-full flex-col">
      <div className={`relative overflow-hidden rounded-md ${tall ? 'min-h-[340px] flex-1 sm:min-h-[460px]' : 'h-64 lg:h-72'}`}>
        <div className="absolute inset-0">
          <BeforeAfterSlider
            beforeSrc={project.before}
            afterSrc={project.after}
            beforeAlt={project.beforeAlt}
            afterAlt={project.afterAlt}
            ariaLabel={`Compare: ${project.type}`}
            initialPosition={55}
          />
        </div>
        <span className="pointer-events-none absolute bottom-3 left-3 rounded-sm bg-forest-950 px-2 py-0.5 text-sm font-bold text-white">Before</span>
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-sm bg-gold-500 px-2 py-0.5 text-sm font-bold text-forest-950">After</span>
      </div>
      <figcaption className="mt-4">
        <span className="font-display text-2xl leading-tight text-white">{project.label}</span>
        <span className="mt-1 block max-w-[52ch] leading-relaxed text-slate-200">{project.detail}</span>
      </figcaption>
    </figure>
  )
}

export function BeforeAfterGallery() {
  return (
    <section id="gallery" className="py-16 sm:py-20 lg:py-28 bg-forest-900">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 lg:mb-14">
          <div>
            <h2 className="font-display text-4xl lg:text-[3.25rem] font-bold text-white leading-[1.12] tracking-tight">
              What we find, what we leave
            </h2>
            <p className="mt-4 text-slate-200 max-w-md text-lg leading-relaxed">
              Drag to compare. Every install carries our 10-year workmanship warranty.
            </p>
          </div>
          <Link
            href="/gallery/"
            className="inline-flex items-center gap-2 font-bold text-white underline decoration-gold-500 decoration-[3px] underline-offset-[6px] flex-shrink-0"
          >
            See all projects
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-[1.5fr_1fr]">
          <Reveal className="h-full lg:row-span-2">
            <SliderCard project={PROJECTS[0]} tall />
          </Reveal>
          <Reveal>
            <SliderCard project={PROJECTS[1]} />
          </Reveal>
          <Reveal>
            <SliderCard project={PROJECTS[2]} />
          </Reveal>

        </div>
      </div>
    </section>
  )
}
