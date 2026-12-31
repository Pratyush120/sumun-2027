import { useEffect, useState } from 'react'
import { committees, ebFilterTabs, executiveBoard, executiveBoardStats } from '../data/sumunData'
import ArchivalPortrait from './ArchivalPortrait'
import TiltPlate from './TiltPlate'

export default function ExecutiveBoardSection({ selectedTab, onSelectTab }) {
  const [localTab, setLocalTab] = useState('All')
  const [inspected, setInspected] = useState(null)

  const selected = selectedTab !== undefined ? selectedTab : localTab
  const setSelected = onSelectTab || setLocalTab

  useEffect(() => {
    if (!inspected) return
    const onKey = (e) => {
      if (e.key === 'Escape') setInspected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [inspected])

  const filtered =
    selected === 'All'
      ? executiveBoard
      : executiveBoard.filter((member) => member.committee === selected)

  const countFor = (tab) =>
    tab === 'All'
      ? executiveBoard.length
      : executiveBoard.filter((m) => m.committee === tab).length

  const handleInspect = (member) => {
    const comm = committees.find((c) => c.abbr === member.committee)
    setInspected({
      ...member,
      committeeFullName: comm?.name || member.committee,
      agenda: comm?.agenda || null,
    })
  }

  const isFiltered = selected !== 'All'

  return (
    <section
      id="executive-board"
      className="relative overflow-x-clip border-y border-[#B49A68]/35 bg-[#45263F] text-[#F7F3EB]"
      aria-labelledby="eb-heading"
    >
      <span
        aria-hidden="true"
        className="folio-rail absolute top-28 left-4 hidden text-[#B49A68]/75 lg:flex"
      >
        FOLIO VI &mdash; DAIS EXHIBITION
      </span>

      <div
        className="relative z-10 py-16 sm:py-24 lg:py-28"
        style={{ paddingInline: 'var(--gutter)' }}
      >
        <span
          data-parallax="-22"
          aria-hidden="true"
          className="section-numeral absolute top-10 right-[var(--gutter)] text-[7rem] text-[#F7F3EB]/[0.06] sm:text-[11rem] lg:text-[13rem]"
        >
          VI
        </span>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3.5" data-reveal="fade">
              <span className="h-px w-10 bg-[#B49A68]" aria-hidden="true" />
              <span className="eyebrow-label text-[#B49A68]">
                {executiveBoardStats.confirmedMembers} Confirmed Officers &bull;{' '}
                {executiveBoardStats.committeesCovered} Committees
              </span>
            </div>
            <h2
              id="eb-heading"
              data-reveal="heading"
              className="font-playfair mt-3 text-[clamp(2.1rem,4.5vw,3.8rem)] font-bold leading-[1.03]"
            >
              EXECUTIVE <span className="italic font-semibold text-[#B49A68]">Board</span>
            </h2>
          </div>

          <p data-reveal="fade" className="font-poppins max-w-md text-xs italic leading-relaxed text-[#F7F3EB]/78">
            Click any cabinet card to view the officer&rsquo;s full dais details and committee
            agenda.
          </p>
        </div>

        {/* Underline-ruled Filter Ledger Tabs */}
        <div
          className="mt-10 flex items-center gap-5 overflow-x-auto border-b border-[#F7F3EB]/20 pb-px sm:gap-7"
          role="tablist"
          aria-label="Filter Executive Board by committee"
        >
          {ebFilterTabs.map((tab) => {
            const active = selected === tab
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(tab)}
                className={`relative shrink-0 pb-3 font-poppins text-[0.66rem] font-bold uppercase tracking-[0.16em] transition-colors ${
                  active ? 'text-[#B49A68]' : 'text-[#F7F3EB]/72 hover:text-[#F7F3EB]'
                }`}
              >
                {tab} ({countFor(tab)})
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#B49A68] transition-transform duration-300 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            )
          })}
        </div>

        {/* Compact Centered Cabinet-Card Plates on Plum Exhibition Wall */}
        <div
          key={selected}
          className={
            isFiltered
              ? 'mt-10 flex flex-wrap justify-center gap-5 lg:gap-7'
              : 'mt-10 grid grid-cols-2 justify-items-center gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5'
          }
        >
          {filtered.map((member, idx) => (
            <TiltPlate
              key={member.id}
              maxTilt={5}
              dark
              className="w-full max-w-[175px]"
            >
              <button
                type="button"
                data-cursor="VIEW"
                onClick={() => handleInspect(member)}
                className="group flex w-full flex-col text-left"
              >
                <div
                  data-depth-bg=""
                  className="relative border border-[#B49A68]/65 bg-[#1E1326] p-[3px]"
                >
                  {/* Sharp L-shaped brass corner brackets */}
                  <span aria-hidden="true" className="pointer-events-none absolute -top-px -left-px h-2.5 w-2.5 border-t border-l border-[#B49A68]" />
                  <span aria-hidden="true" className="pointer-events-none absolute -top-px -right-px h-2.5 w-2.5 border-t border-r border-[#B49A68]" />
                  <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-b border-l border-[#B49A68]" />
                  <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b border-r border-[#B49A68]" />

                  <ArchivalPortrait
                    src={member.photo}
                    name={member.name}
                    alt={`${member.name} — ${member.role}, ${member.committee}`}
                    aspectClass="aspect-[4/5]"
                    compact
                    dark
                  />
                </div>

                <div data-depth-frame="" className="mt-2.5 border-t border-[#F7F3EB]/20 pt-2">
                  <span className="font-poppins block text-[9px] font-bold uppercase tracking-[0.14em] text-[#B49A68]">
                    FIG. {String(idx + 1).padStart(2, '0')} &bull;{' '}
                    <em className="normal-case italic text-[#F7F3EB]/75">{member.committee}</em>
                  </span>
                  <h3 className="font-playfair mt-0.5 text-[15px] font-bold leading-snug text-[#F7F3EB] transition-colors group-hover:text-[#B49A68]">
                    {member.name}
                  </h3>
                  <span className="mt-0.5 block font-poppins text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#F7F3EB]/70">
                    {member.role}
                  </span>
                </div>
              </button>
            </TiltPlate>
          ))}
        </div>

        {/* Clean Muted Colophon Note */}
        <p className="mt-12 border-t border-[#F7F3EB]/18 pt-5 text-center font-poppins text-xs italic text-[#F7F3EB]/70">
          Further Executive Board announcements, if any, will be updated here.
        </p>
      </div>

      {/* Click-to-Enlarge Vintage Inspection Card Modal */}
      {inspected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1326]/90 p-5"
          role="dialog"
          aria-modal="true"
          aria-label={`Executive Board — ${inspected.name}`}
          data-lenis-prevent=""
          onClick={(e) => {
            if (e.target === e.currentTarget) setInspected(null)
          }}
        >
          <div className="frame-engraved-brass relative w-full max-w-[420px] bg-[#1E1326] p-6 text-center text-[#F7F3EB]">
            <div className="mb-4 flex items-center justify-between border-b border-[#B49A68]/30 pb-3">
              <span className="eyebrow-label text-[9.5px] text-[#B49A68]">
                EXECUTIVE BOARD &bull; {inspected.committee}
              </span>
              <button
                type="button"
                onClick={() => setInspected(null)}
                className="btn-press btn-press-dark py-1 px-3 text-[9.5px]"
              >
                CLOSE &times;
              </button>
            </div>

            <div className="mx-auto w-full max-w-[260px] border border-[#B49A68]/55 bg-[#271931] p-1.5">
              <ArchivalPortrait
                src={inspected.photo}
                name={inspected.name}
                alt={inspected.name}
                aspectClass="aspect-[4/5]"
                dark
              />
            </div>

            <h3 className="font-playfair mt-5 text-2xl font-bold text-[#F7F3EB]">
              {inspected.name}
            </h3>
            <p className="mt-1 font-poppins text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B49A68]">
              {inspected.role}
            </p>
            <p className="mt-0.5 font-poppins text-xs italic text-[#F7F3EB]/72">
              {inspected.committeeFullName}
            </p>

            {inspected.agenda && (
              <div className="mt-5 border-t border-[#B49A68]/25 pt-4 text-left">
                <span className="eyebrow-label block text-[8.5px] text-[#B49A68]">
                  Official Agenda
                </span>
                <p className="mt-1.5 font-playfair text-sm italic leading-relaxed text-[#F7F3EB]/90">
                  {inspected.agenda}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
