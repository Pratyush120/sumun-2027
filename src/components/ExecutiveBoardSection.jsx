import { useState } from 'react'
import { ebFilterTabs, executiveBoard } from '../data/sumunData'
import ArchivalPortrait from './ArchivalPortrait'
import TiltPlate from './TiltPlate'

export default function ExecutiveBoardSection() {
  const [selected, setSelected] = useState('All')

  const filtered =
    selected === 'All'
      ? executiveBoard
      : executiveBoard.filter((member) => member.committee === selected)

  return (
    <section
      id="executive-board"
      className="paper-patina relative overflow-x-clip bg-[#EAE0CC] text-[#1E1813]"
      aria-labelledby="eb-heading"
    >
      <span aria-hidden="true" className="folio-rail absolute top-28 left-4 hidden lg:flex">
        FOLIO VI &mdash; DAIS PLATES
      </span>

      <div
        className="relative z-10 py-16 sm:py-24 lg:py-28"
        style={{ paddingInline: 'var(--gutter)' }}
      >
        <span
          data-parallax="-22"
          aria-hidden="true"
          className="section-numeral absolute top-10 right-[var(--gutter)] text-[7rem] text-[#1E1813]/[0.05] sm:text-[11rem] lg:text-[13rem]"
        >
          VI
        </span>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3.5" data-reveal="fade">
              <span className="h-px w-10 bg-[#8F6C3A]" aria-hidden="true" />
              <span className="eyebrow-label text-[#8F6C3A]">Cabinet-Card Portrait Plates</span>
            </div>
            <h2
              id="eb-heading"
              data-reveal="heading"
              className="font-playfair letterpress-heading mt-3 text-[clamp(2.1rem,4.5vw,3.8rem)] font-bold leading-[1.03]"
            >
              EXECUTIVE <span className="italic font-semibold">Board</span>
            </h2>
          </div>

          <p data-reveal="fade" className="font-poppins max-w-md text-xs italic leading-relaxed text-[#5A4B3C]">
            Official Chairperson, Vice-Chairperson, Rapporteur, and Editor-in-Chief plates will be
            unveiled prior to allotments.
          </p>
        </div>

        {/* Underline-ruled Filter Ledger Tabs */}
        <div
          className="mt-10 flex items-center gap-5 overflow-x-auto border-b border-[#1E1813]/25 pb-px sm:gap-8"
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
                className={`relative shrink-0 pb-3 font-poppins text-[0.68rem] font-bold uppercase tracking-[0.18em] transition-colors ${
                  active ? 'text-[#64222A]' : 'text-[#5A4B3C] hover:text-[#1E1813]'
                }`}
              >
                {tab}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#64222A] transition-transform duration-300 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            )
          })}
        </div>

        {/* Compact 19th-Century Cabinet-Card Plates (max 175px wide) */}
        <div
          key={selected}
          className="mt-10 grid grid-cols-2 justify-items-center gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5"
        >
          {filtered.map((member, idx) => (
            <TiltPlate key={member.id} maxTilt={5} className="w-full max-w-[175px]">
              <article className="group flex flex-col">
                <div data-depth-bg="">
                  <ArchivalPortrait
                    src={member.photo}
                    name={member.committee}
                    alt={`${member.role} — ${member.committee}`}
                    label={member.isPlaceholder ? 'FORTHCOMING' : member.role}
                    aspectClass="aspect-[4/5]"
                  />
                </div>

                <div data-depth-frame="" className="mt-2.5 border-t border-[#1E1813]/25 pt-2">
                  <div className="flex flex-col items-start gap-0.5">
                    <span className="font-poppins text-[9px] font-bold uppercase tracking-[0.14em] text-[#64222A]">
                      FIG. {String(idx + 1).padStart(2, '0')} &bull; {member.committee}
                    </span>
                    <span className="font-poppins text-[10px] italic text-[#8F6C3A]">
                      {member.role}
                    </span>
                  </div>

                  <h3 className="font-playfair mt-1 text-sm font-bold leading-snug text-[#1E1813]">
                    {member.isPlaceholder ? 'Announcement Forthcoming' : member.name}
                  </h3>
                </div>
              </article>
            </TiltPlate>
          ))}
        </div>
      </div>
    </section>
  )
}
