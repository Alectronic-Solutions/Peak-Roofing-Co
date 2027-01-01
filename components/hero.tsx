import { OpeningVideo } from '@/components/opening-video'
import { RoofOpening } from '@/components/roof-cutaway'
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/company'

export function HeroSection() {
  return (
    <>
      <section className="opening" aria-labelledby="hero-heading">
        <OpeningVideo />
        <div className="opening-words text-forest-950">
          <h1 id="hero-heading" className="font-display text-[clamp(2.35rem,10vw,3.4rem)] leading-[1.08] lg:text-[3.75rem]">
            We fly your roof before we price it.
          </h1>
          <p className="mt-4 max-w-[40ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
            You see the drone photos, then one fixed price in writing. The inspection is free anywhere near Quarry Flat.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="#contact"
              className="inline-flex min-h-[54px] items-center rounded-md bg-forest-900 px-6 text-[17px] font-bold text-white transition-colors hover:bg-forest-700"
            >
              Book a free inspection
            </a>
            <a href={PHONE_HREF} className="inline-flex min-h-[54px] items-center text-[17px] font-bold underline decoration-forest-900 decoration-[3px] underline-offset-[6px]">
              Call {PHONE_DISPLAY}
            </a>
          </div>
          <p className="mt-3 text-[15px]">Peak is a fictional roofer in Quarry Flat, a made-up town in the Sierra foothills. This is a demo site.</p>
        </div>
      </section>
      <section className="follow bg-[#F7B733] pb-12 pt-12 text-forest-950 lg:pb-0 lg:pt-0" aria-labelledby="layers-heading">
        <RoofOpening>
          <h2 id="layers-heading" className="font-display text-[clamp(2.3rem,9vw,3.2rem)] leading-[1.12] lg:text-[clamp(3rem,4.6vw,4.4rem)]">
            See what you’re paying for, layer by layer.
          </h2>
          <p className="mt-5 max-w-[40ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
            A roof is five things stacked in order. Your estimate lists each one, so you can tell what was left out of a cheaper bid.
          </p>
        </RoofOpening>
      </section>
    </>
  )
}
