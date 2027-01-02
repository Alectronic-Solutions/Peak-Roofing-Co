'use client'

import { useState } from 'react'
import Image from 'next/image'
import PageHero from '@/components/page-hero'
import { Footer } from '@/components/footer'
import { PROJECTS, type Project } from '@/lib/projects'

type FilterType = 'all' | Project['type']

const FILTERS: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All projects' },
  { value: 'replacement', label: 'Roof replacement' },
  { value: 'storm', label: 'Storm repair' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'insurance', label: 'Insurance claims' },
]

function ProjectCard({ project, lead }: { project: Project; lead: boolean }) {
  return (
    <article className={`grid gap-5 border-t-2 border-forest-950 pt-5 ${lead ? 'sm:col-span-2 lg:grid-cols-[1.6fr_1fr] lg:gap-12' : 'content-start'}`}>
      <div className={`relative overflow-hidden rounded-md ${lead ? 'aspect-[16/10]' : 'aspect-[3/2]'}`}>
        <Image src={project.image} alt={project.imageAlt} fill sizes={lead ? '(min-width: 1024px) 760px, 100vw' : '(min-width: 640px) 50vw, 100vw'} className="object-cover" />
      </div>
      <div>
        <h2 className={`font-display leading-tight ${lead ? 'text-3xl lg:text-4xl' : 'text-2xl'}`}>{project.title}</h2>
        <p className="mt-2 font-bold">{project.location}, {project.sqft.toLocaleString()} sq ft, {project.duration}</p>
        <p className="mt-3 max-w-[56ch] text-[17px] leading-relaxed">{project.description}</p>
        <p className="mt-3">{project.material}</p>
      </div>
    </article>
  )
}

export default function GalleryPageClient() {
  const [filter, setFilter] = useState<FilterType>('all')

  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.type === filter)

  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Recent projects"
        subtitle="A sample of jobs from the last few years across Quarry Flat and the surrounding towns, from storm tarps to full commercial re-roofs."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Our Work', href: '/gallery/' }]}
        roof="renew"
        ctaLabel="Get my free estimate"
        ctaHref="/#contact"
      />

      {/* Filter Bar */}
      <section className="bg-white py-4 sticky top-[68px] lg:top-[76px] z-40 border-b border-forest-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0"
            role="group"
            aria-label="Filter projects"
          >
            {FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                aria-pressed={filter === f.value}
                className={`min-h-11 shrink-0 rounded-md px-4 text-[17px] font-semibold transition-colors ${
                  filter === f.value
                    ? 'bg-forest-900 text-white'
                    : 'bg-sky-pale text-forest-950 hover:bg-forest-900/20'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 text-forest-950 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="mb-8">Sample projects written for this demo, with stock photos.</p>
          <div className="grid gap-x-12 gap-y-14 sm:grid-cols-2">
            {filtered.map((project, i) => <ProjectCard key={project.id} project={project} lead={i % 5 === 0} />)}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
