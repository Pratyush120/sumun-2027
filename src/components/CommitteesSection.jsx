import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { committees } from '../data/sumunData'
import TiltPlate from './TiltPlate'

export default function CommitteesSection({ expandedId, onToggle, onOpenRegister }) {
  const [localExpanded, setLocalExpanded] = useState('ipc')
  const activeId = expandedId !== undefined ? expandedId : localExpanded

  const toggle = (id) => {
    const next = activeId === id ? null : id
    if (onToggle) onToggle(next)
    else setLocalExpanded(next)
  }

  return (
    <section
      id="committees"
      className="paper-patina relative overflow-x-clip border-y border-[#1E1813]/25 bg-[#DED0B4] text-[#1E1813]"
      aria-labelledby="committees-heading"
    >
      <span aria-hidden="true" className="folio-rail absolute top-28 right-4 hidden lg:flex">
        FOLIO V &mdash; CHAMBERS
      </span>

      <div
        className="relative z-10 py-16 sm:py-24 lg:py-28"
        style={{ paddingInline: 'var(--gutter)' }}
      >
        <span
          data-parallax="-26"
          aria-hidden="true"
          className="section-numeral absolute top-10 left-[var(--gutter)] text-[7rem] text-[#1E1813]/[0.05] sm:text-[11rem] lg:text-[13rem]"
        >
          V
        </span>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3.5" data-reveal="fade">
              <span className="h-px w-10 bg-[#8F6C3A]" aria-hidden="true" />
              <span className="eyebrow-label text-[#8F6C3A]">Table of Chambers &bull; Dossier Index</span>
            </div>
            <h2
              id="committees-heading"
              data-reveal="heading"
              className="font-playfair letterpress-heading mt-3 text-[clamp(2.2rem,4.8vw,4.1rem)] font-bold leading-[1.02]"
            >
              THE <span className="italic font-semibold">Committees</span>
            </h2>
          </div>

          <p data-reveal="fade" className="font-poppins max-w-md text-xs italic leading-relaxed text-[#5A4B3C]">
            Select any chamber row below to unfold its official diplomatic dossier.
          </p>
        </div>

        {/* Full-Width Stacked Table-of-Chambers Dossier Ledger */}
        <div className="rule-double-top rule-double-bottom mt-10 divide-y divide-[#1E1813]/25 bg-[#EAE0CC]">
          {committees.map((committee) => {
            const isOpen = activeId === committee.id

            return (
              <article key={committee.id} className="transition-colors hover:bg-[#F1E8D4]/75">
                <button
                  type="button"
                  data-cursor="OPEN"
                  onClick={() => toggle(committee.id)}
                  aria-expanded={isOpen}
                  aria-controls={`dossier-${committee.id}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-8 sm:py-6"
                >
                  <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                    <span className="font-bodoni w-8 text-2xl font-bold italic text-[#64222A]">
                      {committee.roman}
                    </span>
                    <span className="font-bodoni text-2xl font-bold tracking-[-0.02em] text-[#1E1813] sm:text-3xl">
                      {committee.abbr}
                    </span>
                    <span className="hidden text-[#7C6B57] sm:inline">&mdash;</span>
                    <span className="font-playfair text-base font-semibold text-[#5A4B3C] sm:text-xl">
                      {committee.name}
                    </span>
                  </div>

                  <span className="font-bodoni shrink-0 border border-[#1E1813]/40 px-2.5 py-0.5 text-lg font-bold text-[#1E1813]">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                <div id={`dossier-${committee.id}`} className="accordion-panel" data-open={isOpen}>
                  <div className="accordion-inner">
                    <div className="border-t border-[#1E1813]/18 bg-[#F1E8D4] px-5 py-7 sm:px-10 sm:py-9">
                      <div className="grid gap-8 lg:grid-cols-12">
                        {/* Embossed Committee Acronym Seal wrapped in 3D TiltPlate */}
                        <div className="flex items-start gap-4 lg:col-span-3">
                          <TiltPlate maxTilt={7}>
                            <div
                              data-depth-frame=""
                              className="frame-engraved grid h-24 w-24 shrink-0 place-items-center bg-[#EAE0CC] text-center"
                            >
                              <div data-depth-front="">
                                <span className="font-bodoni block text-lg font-bold italic text-[#64222A]">
                                  {committee.roman}
                                </span>
                                <span className="font-poppins block text-[0.58rem] font-bold uppercase tracking-[0.16em] text-[#1E1813]">
                                  {committee.abbr}
                                </span>
                              </div>
                            </div>
                          </TiltPlate>
                        </div>

                        <div className="lg:col-span-9">
                          <p className="font-playfair text-lg font-semibold italic text-[#64222A]">
                            {committee.tagline}
                          </p>
                          <p className="font-poppins mt-3 text-[0.92rem] leading-[1.82] text-[#1E1813]/90">
                            {committee.description}
                          </p>

                          {/* Sharp Stamped Tags & Action */}
                          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#1E1813]/18 pt-5">
                            {committee.agendaUrl ? (
                              <a
                                href={committee.agendaUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-press py-2 px-4 text-[0.62rem]"
                              >
                                Agenda
                              </a>
                            ) : (
                              <span className="border border-[#64222A]/45 px-3 py-1.5 font-poppins text-[0.62rem] font-bold uppercase tracking-[0.18em] text-[#64222A]">
                                AGENDA &middot; PENDING
                              </span>
                            )}

                            {committee.studyGuideUrl ? (
                              <a
                                href={committee.studyGuideUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-press py-2 px-4 text-[0.62rem]"
                              >
                                Study Guide
                              </a>
                            ) : (
                              <span className="border border-[#5A4B3C]/45 px-3 py-1.5 font-poppins text-[0.62rem] font-bold uppercase tracking-[0.18em] text-[#5A4B3C]">
                                STUDY GUIDE &middot; PENDING
                              </span>
                            )}

                            <button
                              type="button"
                              data-magnetic=""
                              onClick={onOpenRegister}
                              className="btn-press btn-press-oxblood ml-auto py-2 px-4 text-[0.62rem]"
                            >
                              Apply for {committee.abbr}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
