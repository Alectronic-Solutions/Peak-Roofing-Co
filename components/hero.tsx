import { RoofCutaway } from '@/components/roof-cutaway'
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/company'

export function HeroSection() {
  return (
    <section className="bg-sky-pale pb-12 pt-[92px] text-forest-950 lg:pb-16 lg:pt-[136px]" aria-labelledby="hero-heading">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-10">
        <div className="lg:col-span-5">
          <h1 id="hero-heading" className="font-display text-[clamp(2.6rem,10.5vw,3.6rem)] leading-[0.98] lg:text-[clamp(3.25rem,5vw,4.75rem)]">
            See what you’re paying for, layer by layer.
          </h1>
          <p className="mt-5 max-w-[40ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
            We fly a drone over your roof, show you what we find, and put one fixed price in writing. The inspection is free.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="#contact"
              className="inline-flex min-h-[54px] items-center rounded-md bg-forest-900 px-6 text-[17px] font-bold text-white transition-colors hover:bg-forest-700"
            >
              Book a free inspection
            </a>
            <a href={PHONE_HREF} className="inline-flex min-h-[54px] items-center text-[17px] font-bold underline decoration-gold-600 decoration-[3px] underline-offset-[6px]">
              Call {PHONE_DISPLAY}
            </a>
          </div>
          <p className="mt-6 text-[15px]">Peak is a fictional roofer in Springfield, Illinois. This is a demo site.</p>
        </div>
        <div className="lg:col-span-7">
          <RoofCutaway />
        </div>
      </div>
    </section>
  )
}
