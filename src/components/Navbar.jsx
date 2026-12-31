import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { conference, desktopNavLinks, sectionIndex } from '../data/sumunData'

export default function Navbar({ activeSection, navTheme, onNavigate, onOpenRegister }) {
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    if (!drawerOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drawerOpen])

  const isLightNav = navTheme === 'paper'

  const handleLinkClick = (id) => {
    setDrawerOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header
        className="site-nav fixed inset-x-0 top-0 z-30 h-[56px] lg:h-[64px] px-4 sm:px-6 lg:px-10"
        data-theme={navTheme}
      >
        <div className="mx-auto flex h-full max-w-[1680px] items-center justify-between gap-3 whitespace-nowrap">
        {/* Left Masthead */}
        <button
          type="button"
          onClick={() => handleLinkClick('hero')}
          className="flex shrink-0 items-center gap-2 text-left transition-opacity hover:opacity-80"
          aria-label="SUMUN 2027 home"
        >
          <img
            src="/emblem.svg"
            alt=""
            className="nav-emblem h-6 w-6 transition-all duration-200 sm:h-7 sm:w-7"
          />
          <span className="font-bodoni flex items-baseline gap-0.5 text-[1.12rem] leading-none tracking-[-0.02em] sm:text-[1.45rem]">
            <span className="font-black">SUMUN &rsquo;27</span>
            <sup
              className={`ml-0.5 text-[0.58em] font-bold italic ${
                isLightNav ? 'text-[#45263F]' : 'text-[#B49A68]'
              }`}
            >
              IX
            </sup>
          </span>
        </button>

        {/* Center Broadsheet Running Links separated by dots */}
        <nav
          className="hidden items-center gap-3.5 lg:flex xl:gap-4"
          aria-label="Primary navigation"
        >
          {desktopNavLinks.map(({ id, label }, idx) => {
            const isActive = activeSection === id
            return (
              <div key={id} className="flex items-center gap-3.5 xl:gap-4">
                <button
                  type="button"
                  onClick={() => handleLinkClick(id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`nav-item-link ${
                    isActive
                      ? 'opacity-100'
                      : isLightNav
                      ? 'text-[#45263F] hover:text-[#1E1326]'
                      : 'text-[#F7F3EB]/78 hover:text-[#F7F3EB]'
                  }`}
                >
                  {label}
                </button>
                {idx < desktopNavLinks.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`text-[0.65rem] ${
                      isLightNav ? 'text-[#6B5A70]' : 'text-[#B49A68]/65'
                    }`}
                  >
                    &middot;
                  </span>
                )}
              </div>
            )
          })}
        </nav>

        {/* Right Actions: Sharp Rectangular Engraved Press Button */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            data-magnetic=""
            data-cursor="REGISTER"
            onClick={onOpenRegister}
            className={`btn-press py-2 px-3 text-[0.64rem] sm:py-2.5 sm:px-4 sm:text-[0.68rem] ${
              isLightNav ? '' : 'btn-press-dark'
            }`}
          >
            <span>Register</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className={`grid h-9 w-9 place-items-center border transition-colors lg:hidden ${
              isLightNav
                ? 'border-[#1E1326]/45 text-[#1E1326] hover:bg-[#1E1326] hover:text-[#F7F3EB]'
                : 'border-[#B49A68]/55 text-[#F7F3EB] hover:bg-[#F7F3EB] hover:text-[#1E1326]'
            }`}
            aria-label="Open archival table of contents"
            aria-expanded={drawerOpen}
          >
            <Menu className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>
        </div>
      </header>

      {/* Full-screen Archival Table of Contents Drawer (Mobile — all 11 sections with dotted leaders) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#F7F3EB] text-[#1E1326] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Table of Contents"
          data-lenis-prevent=""
        >
          <div className="rule-double-bottom flex items-center justify-between px-5 py-4">
            <span className="eyebrow-label text-[0.62rem] text-[#45263F]">
              Table of Contents &mdash; {conference.edition}
            </span>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="grid h-9 w-9 place-items-center border border-[#1E1326] text-[#1E1326]"
              aria-label="Close table of contents"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-5" aria-label="All 11 sections">
            <ul className="space-y-1">
              {sectionIndex.map(({ id, numeral, label }) => {
                const isActive = activeSection === id
                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(id)}
                      className={`flex w-full items-baseline py-2.5 text-left transition-colors ${
                        isActive ? 'text-[#45263F]' : 'text-[#1E1326] hover:text-[#45263F]'
                      }`}
                    >
                      <span className="font-bodoni w-8 shrink-0 text-base font-bold italic text-[#743B62]">
                        {numeral}
                      </span>
                      <span className="font-playfair shrink-0 text-lg font-semibold">{label}</span>
                      <span className="ledger-dots" aria-hidden="true" />
                      <span className="font-poppins shrink-0 text-[0.62rem] uppercase tracking-[0.16em] text-[#6B5A70]">
                        Folio
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="rule-double-top px-6 py-5">
            <div className="mb-3 flex items-center justify-between text-[0.68rem] text-[#45263F]">
              <span className="font-poppins uppercase tracking-[0.16em]">{conference.dates}</span>
              <span className="font-poppins italic">{conference.venueShort}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false)
                onOpenRegister()
              }}
              className="btn-press btn-press-oxblood w-full"
            >
              Register Now
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
