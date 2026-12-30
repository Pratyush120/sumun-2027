import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { committees, executiveBoard } from '../data/sumunData'
import TiltPlate from './TiltPlate'

export default function CommitteesSection({
  expandedId,
  onToggle,
  onOpenRegister,
  onViewEbCommittee,
}) {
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
              <span className="eyebrow-label text-[#8F6C3A]">
                Table of Chambers &bull; Official Agendas Released
              </span>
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
            Select any chamber row below to unfold its full dossier, official agenda, and confirmed
            Executive Board.
          </p>
        </div>

        {/* Full-Width Stacked Table-of-Chambers Dossier Ledger */}
        <div className="rule-double-top rule-double-bottom mt-10 divide-y divide-[#1E1813]/25 bg-[#EAE0CC]">
          {committees.map((committee) => {
            const isOpen = activeId === committee.id
            const boardMembers = executiveBoard.filter((m) => m.committee === committee.abbr)
            const hasAgenda = Boolean(committee.agenda)

            return (
              <article key={committee.id} className="transition-colors hover:bg-[#F1E8D4]/75">
                <button
                  type="button"
                  data-cursor="OPEN"
                  onClick={() => toggle(committee.id)}
                  aria-expanded={isOpen}
                  aria-controls={`dossier-${committee.id}`}
                  className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left sm:px-8 sm:py-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="font-bodoni w-7 shrink-0 text-2xl font-bold italic text-[#64222A]">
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

                    {/* Collapsed inline agenda preview line */}
                    {!isOpen && (
                      <div className="mt-2 flex flex-wrap items-center gap-2.5 sm:pl-11">
                        {hasAgenda ? (
                          <>
                            <span className="shrink-0 border border-[#64222A]/60 bg-[#64222A]/[0.06] px-2 py-0.5 font-poppins text-[9px] font-bold uppercase tracking-[0.16em] text-[#64222A]">
                              AGENDA RELEASED
                            </span>
                            <span className="hidden max-w-2xl truncate font-poppins text-xs italic text-[#5A4B3C] md:inline">
                              {committee.agenda}
                            </span>
                          </>
                        ) : (
                          <span className="shrink-0 border border-[#5A4B3C]/45 px-2 py-0.5 font-poppins text-[9px] font-bold uppercase tracking-[0.16em] text-[#5A4B3C]">
                            PRESS BODY
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <span className="font-bodoni mt-1 shrink-0 border border-[#1E1813]/40 px-2.5 py-0.5 text-lg font-bold text-[#1E1813]">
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
                          {/* Framed Official Agenda Diplomatic Dispatch Block */}
                          {hasAgenda ? (
                            <div className="mb-6 border border-[#1E1813]/20 border-l-2 border-l-[#64222A] bg-[#EAE0CC]/55 px-5 py-4">
                              <span className="mb-1.5 inline-block border border-[#64222A]/50 px-2 py-0.5 font-poppins text-[9px] font-bold uppercase tracking-[0.18em] text-[#64222A]">
                                OFFICIAL AGENDA
                              </span>
                              <p className="font-playfair text-[1.05rem] font-semibold italic leading-relaxed text-[#1E1813] sm:text-lg">
                                {committee.agenda}
                              </p>
                            </div>
                          ) : (
                            <div className="mb-6 border border-dashed border-[#5A4B3C]/45 bg-[#EAE0CC]/45 px-5 py-3.5">
                              <span className="eyebrow-label block text-[9px] text-[#5A4B3C]">
                                Press Mandate &amp; Coverage Brief &mdash; Forthcoming
                              </span>
                            </div>
                          )}

                          <p className="font-playfair text-base font-semibold italic text-[#64222A]">
                            {committee.tagline}
                          </p>
                          <p className="font-poppins mt-2.5 text-[0.92rem] leading-[1.82] text-[#1E1813]/90">
                            {committee.description}
                          </p>

                          {/* Inline Executive Board Row (jumps smoothly to #executive-board filtered!) */}
                          {boardMembers.length > 0 && (
                            <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-2 border-t border-[#1E1813]/15 pt-4">
                              <span className="eyebrow-label shrink-0 text-[9.5px] text-[#8F6C3A]">
                                Executive Board:
                              </span>
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                                {boardMembers.map((m) => (
                                  <button
                                    key={m.id}
                                    type="button"
                                    onClick={() => onViewEbCommittee?.(committee.abbr)}
                                    className="group/eb inline-flex items-baseline gap-1.5 font-poppins text-xs text-[#1E1813] transition-colors hover:text-[#64222A]"
                                  >
                                    <span className="font-playfair font-bold underline decoration-[#8F6C3A]/50 underline-offset-2 group-hover/eb:decoration-[#64222A]">
                                      {m.name}
                                    </span>
                                    <span className="text-[10px] italic text-[#5A4B3C]">
                                      ({m.role})
                                    </span>
                                  </button>
                                ))}
                              </div>
                              <button
                                type="button"
                                onClick={() => onViewEbCommittee?.(committee.abbr)}
                                className="ml-auto inline-flex items-center gap-1 font-poppins text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64222A] hover:underline"
                              >
                                <span>View Dais</span>
                                <ArrowRight className="h-3 w-3" />
                              </button>
                            </div>
                          )}

                          {/* Action Bar */}
                          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#1E1813]/18 pt-5">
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
                                STUDY GUIDE &middot; FORTHCOMING
                              </span>
                            )}

                            <button
                              type="button"
                              data-magnetic=""
                              data-cursor="REGISTER"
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
