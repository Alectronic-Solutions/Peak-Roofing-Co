'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PHONE_HREF } from '@/lib/company'

/**
 * Sticky call / estimate bar for phones. Appears after the first screen and hides
 * while any `[data-hide-action-bar]` element (the contact form) is on screen.
 */
export function MobileActionBar() {
  const [pastHero, setPastHero] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const targets = document.querySelectorAll('[data-hide-action-bar]')
    const inView = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)))
      setBlocked(inView.size > 0)
    })
    targets.forEach((t) => observer.observe(t))

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
      setBlocked(false)
    }
  }, [pathname])

  const visible = pastHero && !blocked

  return (
    <div
      role="region" aria-label="Quick contact" data-action-bar className={`safe-area-bottom fixed inset-x-0 bottom-0 z-40 border-t border-forest-950/20 bg-white px-3 pt-3 text-forest-950 transition-transform duration-300 ease-out lg:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-hidden={!visible}
    >
      <div className="mx-auto grid max-w-lg grid-cols-[auto_1fr] gap-2.5">
        <a
          href={PHONE_HREF}
          tabIndex={visible ? 0 : -1}
          className="flex min-h-[50px] items-center justify-center rounded-md border-2 border-forest-950 px-5 font-bold"
        >
          Call now
        </a>
        <Link
          href="/#contact"
          tabIndex={visible ? 0 : -1}
          className="flex min-h-[50px] items-center justify-center rounded-md bg-gold-500 font-bold"
        >
          Get an estimate
        </Link>
      </div>
    </div>
  )
}
