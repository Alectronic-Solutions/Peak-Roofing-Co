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
    detail: 'Cracked, curling shingles that let water under the laps. Replaced with Architectural shingle.',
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
  const heightClass = tall ? 'h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[520px]' : 'h-64 lg:h-80'

  return (
    <div className={`relative overflow-hidden rounded-2xl group ${tall ? 'row-span-2' : ''}`}>
      <div className={`relative w-full ${heightClass}`}>
        {/* Absolute so the slider fills the card even when its height comes from min-height (tall card). */}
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

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />

        {/* Before/After labels */}
        <div className="absolute top-4 left-4 pointer-events-none">
          <span className="text-xs font-bold text-white/80 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-md">
            Before
          </span>
        </div>
        <div className="absolute top-4 right-4 pointer-events-none">
          <span className="text-xs font-bold text-gold-400 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-md border border-gold-400/30">
            After
          </span>
        </div>

        {/* Project info */}
        <div className="absolute bottom-0 left-0 right-0 p-5 pointer-events-none">
          <p className="text-white font-display font-semibold text-base leading-tight">{project.label}</p>
          <p className="text-slate-300 text-sm mt-1 leading-relaxed max-w-sm">{project.detail}</p>
        </div>
      </div>
    </div>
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
            <p className="mt-4 text-slate-300 max-w-md text-base leading-relaxed">
              Drag to compare. Every install carries our 10-year workmanship warranty.
            </p>
          </div>
          <Link
            href="/gallery/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-400 hover:text-gold-300 transition-colors group flex-shrink-0"
          >
            See all projects
          </Link>
        </Reveal>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4">
          <Reveal className="md:row-span-2 h-full">
            <SliderCard project={PROJECTS[0]} tall />
          </Reveal>
          <Reveal delay={100} className="lg:col-span-1">
            <SliderCard project={PROJECTS[1]} />
          </Reveal>
          <Reveal delay={200} className="lg:col-span-1">
            <SliderCard project={PROJECTS[2]} />
          </Reveal>

        </div>
      </div>
    </section>
  )
}
