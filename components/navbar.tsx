'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown } from 'lucide-react'
import { NAV_MENUS, type NavMenu } from '@/lib/navigation'
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/company'
import { useInertBehind } from '@/components/useInertBehind'

const CLOSE_DELAY_MS = 140

const MENU_INTRO: Record<string, { title: string; body: string; cta: string }> = {
  Services: {
    title: 'Every roofing service, one crew.',
    body: 'From a single leak to a full commercial re-roof, with a named foreman on every job.',
    cta: 'All services',
  },
  'Our Work': {
    title: 'See the work before you hire us.',
    body: 'Recent jobs across Tamarack County and the towns around it, from emergency tarps to full re-roofs.',
    cta: 'Browse the gallery',
  },
  'Service Areas': {
    title: 'Local crews within 35 miles of Quarry Flat.',
    body: 'Average response is under an hour anywhere in our area, and faster inside Quarry Flat.',
    cta: 'All service areas',
  },
  Company: {
    title: 'Family owned. Still answering our own phone.',
    body: 'Founded by James Harlow in 1987 and still run out of the same Quarry Flat yard.',
    cta: 'Our story',
  },
}

function Logo() {
  return (
    <Link href="/" className="group flex shrink-0 items-center gap-3 text-forest-950">
      <svg viewBox="0 0 44 30" className="h-[26px] w-[38px] shrink-0" aria-hidden="true">
        <path d="M1 24 22 3l21 21" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinejoin="miter" />
        <path d="M9 30 22 17l13 13Z" fill="currentColor" />
      </svg>
      <span className="font-display text-[22px] leading-none">Peak Roofing Co</span>
    </Link>
  )
}

/** One sheet under the bar: what the section is, then plain links. */
function MenuSheet({ menu, isActive }: { menu: NavMenu; isActive: (href: string) => boolean }) {
  const intro = MENU_INTRO[menu.label]
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-[19rem_1fr] gap-16 px-10 py-10">
      <div>
        <p className="font-display text-[1.75rem] leading-tight">{intro.title}</p>
        <p className="mt-3 leading-relaxed">{intro.body}</p>
        <Link href={menu.href} className="mt-5 inline-block font-bold underline decoration-gold-500 decoration-[3px] underline-offset-[6px]">
          {intro.cta}
        </Link>
      </div>
      <ul className={`grid content-start gap-x-12 ${menu.items.length > 3 ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {menu.items.map((item) => (
          <li key={item.href} className="border-t border-forest-950/20">
            <Link href={item.href} aria-current={isActive(item.href) ? 'page' : undefined} className="group/item block py-3.5">
              <span className="font-bold decoration-gold-500 decoration-[3px] underline-offset-[5px] group-hover/item:underline">{item.label}</span>
              {item.description && <span className="block text-[15px]">{item.description}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Accordion({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div
      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
        open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
      }`}
    >
      <div className={`min-h-0 overflow-hidden ${open ? '' : 'invisible'}`}>{children}</div>
    </div>
  )
}

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState<string | null>('Services')
  const [openedOnce, setOpenedOnce] = useState<Record<string, boolean>>({})

  const closeTimer = useRef<number | undefined>(undefined)
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const drawerCloseRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpenMenu(null)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (openMenu) setOpenedOnce((prev) => (prev[openMenu] ? prev : { ...prev, [openMenu]: true }))
  }, [openMenu])

  // Escape closes whichever menu is open and returns focus to its trigger.
  useEffect(() => {
    if (!openMenu && !mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (openMenu) {
        triggerRefs.current[openMenu]?.focus()
        setOpenMenu(null)
      }
      if (mobileOpen) setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openMenu, mobileOpen])

  useInertBehind(mobileOpen, () => [drawerCloseRef.current?.closest('[role="dialog"]')])

  // Lock page scroll behind the mobile drawer and move focus into it.
  useEffect(() => {
    if (!mobileOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    drawerCloseRef.current?.focus()
    return () => {
      document.body.style.overflow = previous
      menuButtonRef.current?.focus({ preventScroll: true })
    }
  }, [mobileOpen])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  const openNow = (label: string) => {
    window.clearTimeout(closeTimer.current)
    setOpenMenu(label)
  }
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), CLOSE_DELAY_MS)
  }

  const isActive = (href: string) => {
    if (href.includes('#')) return false
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href.replace(/\/$/, ''))
  }
  const menuActive = (menu: NavMenu) => isActive(menu.href) || menu.items.some((item) => isActive(item.href))

  return (
    <>
      {/* Page dim behind an open mega menu */}
      <div
        aria-hidden="true"
        onClick={() => setOpenMenu(null)}
        className={`fixed inset-0 z-40 hidden bg-forest-950/50 transition-opacity duration-300 lg:block ${
          openMenu ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <div className="sticky top-0 z-50 h-0">
      <header className="absolute inset-x-0 top-0 border-b border-forest-950/15 bg-white text-forest-950">
        {/* Utility bar (desktop) */}
        <div className={`hidden overflow-hidden bg-forest-950 text-white transition-[max-height] duration-300 lg:block ${scrolled ? 'max-h-0' : 'max-h-10'}`}>
          <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-10 text-sm">
            <a href={PHONE_HREF} tabIndex={scrolled ? -1 : 0} className="font-bold hover:underline">Storm line, day and night: {PHONE_DISPLAY}</a>
            <p>Office open Monday to Friday 7am to 6pm, Saturday 8am to 2pm</p>
          </div>
        </div>

        {/* Main bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <div className="flex h-[68px] items-center justify-between gap-4 lg:h-[76px]">
            <Logo />

            {/* Desktop nav */}
            <nav
              className="hidden lg:flex items-center gap-0.5"
              aria-label="Main"
              onPointerLeave={(e) => e.pointerType === 'mouse' && closeSoon()}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenMenu(null)
              }}
            >
              {NAV_MENUS.map((menu) => {
                const open = openMenu === menu.label
                const panelId = `mega-${menu.label.toLowerCase().replace(/\s+/g, '-')}`
                return (
                  <div key={menu.label}>
                    <button
                      ref={(el) => {
                        triggerRefs.current[menu.label] = el
                      }}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && openNow(menu.label)}
                      onClick={() => setOpenMenu(open ? null : menu.label)}
                      className="relative flex min-h-[44px] items-center gap-1.5 px-3.5 font-semibold xl:px-4"
                    >
                      {menu.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                      <span
                        className={`absolute inset-x-3.5 bottom-0.5 h-[3px] bg-gold-500 transition-transform duration-300 origin-left ${
                          open || menuActive(menu) ? 'scale-x-100' : 'scale-x-0'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Panel is positioned against the header, but sits right after its trigger in DOM order for keyboard users. */}
                    <div
                      id={panelId}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && openNow(menu.label)}
                      className={`absolute inset-x-0 top-full border-t border-forest-950/15 bg-white shadow-[0_24px_40px_-20px_rgba(4,20,14,0.45)] transition-[opacity,visibility] duration-150 ${
                        open ? 'visible opacity-100' : 'invisible opacity-0 pointer-events-none'
                      }`}
                    >
                      {openedOnce[menu.label] && <MenuSheet menu={menu} isActive={isActive} />}
                    </div>
                  </div>
                )
              })}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <a href={PHONE_HREF} className="hidden min-h-[44px] items-center px-2 font-bold hover:underline xl:flex">{PHONE_DISPLAY}</a>

              <Link href="/#contact" className="hidden min-h-[44px] items-center rounded-md bg-gold-500 px-5 font-bold hover:bg-gold-400 sm:inline-flex">
                Get an estimate
              </Link>

              <a href={PHONE_HREF} className="flex min-h-[44px] items-center px-2 font-bold sm:hidden" aria-label={`Call ${PHONE_DISPLAY}`}>
                Call
              </a>

              <button
                ref={menuButtonRef}
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-md bg-forest-950 text-white lg:hidden"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>
      </div>

      {/* Mobile drawer.  */}
      <div
        className={`lg:hidden fixed inset-0 overflow-hidden z-[60] transition-[visibility] duration-300 ${mobileOpen ? 'visible' : 'invisible'}`}
      >
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-forest-950/70 transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white text-forest-950 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-[68px] flex-shrink-0 items-center justify-between border-b border-forest-950/15 px-4 sm:px-6">
            <Logo />
            <button
              ref={drawerCloseRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-md bg-forest-950 text-white"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6">
            <ul>
              {NAV_MENUS.map((menu) => {
                const open = mobileSection === menu.label
                const sectionId = `m-${menu.label.toLowerCase().replace(/\s+/g, '-')}`
                return (
                  <li
                    key={menu.label}
                    className="border-b border-forest-950/20"
                  >
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={sectionId}
                      onClick={() => setMobileSection(open ? null : menu.label)}
                      className="flex min-h-[60px] w-full items-center justify-between text-left font-display text-2xl"
                    >
                      <span>{menu.label}</span>
                      <ChevronDown
                        className={`h-5 w-5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    <div id={sectionId}>
                      <Accordion open={open}>
                        <ul
                          className={`grid gap-x-4 pb-4 ${
                            menu.layout === 'areas' ? 'grid-cols-2' : 'grid-cols-1'
                          }`}
                        >
                          {menu.items.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                aria-current={isActive(item.href) ? 'page' : undefined}
                                className="flex min-h-[48px] items-center gap-3 py-2"
                              >
                                                                <span className="min-w-0">
                                  <span
                                    className="block font-bold leading-tight"
                                  >
                                    {item.label}
                                  </span>
                                  {item.description && (
                                    <span className="mt-0.5 block text-[15px] leading-snug">
                                      {item.description}
                                    </span>
                                  )}
                                </span>
                              </Link>
                            </li>
                          ))}
                          <li className={menu.layout === 'areas' ? 'col-span-2' : ''}>
                            <Link
                              href={menu.href}
                              onClick={() => setMobileOpen(false)}
                              className="flex min-h-[44px] items-center font-bold underline decoration-gold-500 decoration-[3px] underline-offset-[6px]"
                            >
                              {MENU_INTRO[menu.label].cta}
                            </Link>
                          </li>
                        </ul>
                      </Accordion>
                    </div>
                  </li>
                )
              })}
            </ul>

            <p className="mt-6 leading-relaxed">Office open Monday to Friday 7am to 6pm, Saturday 8am to 2pm. The storm line is answered day and night.</p>
          </nav>

          <div className="safe-area-bottom grid flex-shrink-0 grid-cols-2 gap-3 border-t border-forest-950/15 px-4 pt-3 sm:px-6">
            <a
              href={PHONE_HREF}
              className="flex min-h-[52px] items-center justify-center rounded-md border-2 border-forest-950 font-bold"
            >
              Call now
            </a>
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[52px] items-center justify-center rounded-md bg-gold-500 font-bold"
            >
              Get an estimate
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
