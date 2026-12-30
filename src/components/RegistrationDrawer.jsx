import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, CalendarPlus, X } from 'lucide-react'
import { conference } from '../data/sumunData'

export default function RegistrationDrawer({ open, onClose }) {
  const dialogRef = useRef(null)

  useLayoutEffect(() => {
    const el = dialogRef.current
    if (!el) return
    if (open && !el.open) {
      el.showModal()
    } else if (!open && el.open) {
      el.close()
    }
  }, [open])

  if (!open) return null

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="register-drawer-title"
      className="editorial-sheet paper-patina bg-[#FAEFFF] text-[#1E1326]"
      data-lenis-prevent=""
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="relative z-10 flex min-h-full flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="rule-double-bottom flex items-center justify-between pb-4">
            <span className="eyebrow-label text-[0.62rem] text-[#6B1F5A]">
              {conference.edition} &mdash;{' '}
              <span className="font-bodoni text-sm font-bold italic text-[#1E1326]">
                {conference.year}
              </span>
            </span>
            <button
              type="button"
              onClick={onClose}
              className="grid h-9 w-9 place-items-center border border-[#1E1326] text-[#1E1326] transition-colors hover:bg-[#1E1326] hover:text-[#FAEFFF]"
              aria-label="Close registration drawer"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>

          <h2
            id="register-drawer-title"
            className="font-playfair letterpress-heading mt-8 text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl"
          >
            Take Your <span className="italic">Seat</span>
          </h2>
          <p className="font-poppins mt-4 text-sm leading-relaxed text-[#4F3B5C]">
            {conference.fees.note} Select your affiliation below to proceed to the official delegate
            registration form.
          </p>

          {/* Fee Summary Ledger */}
          <div className="frame-engraved mt-7 grid grid-cols-2 bg-[#FEFEFE] p-4">
            <div className="pr-4">
              <span className="eyebrow-label block text-[0.58rem] text-[#73398B]">
                Single Delegation
              </span>
              <span className="font-bodoni mt-1 block text-3xl font-bold italic text-[#1E1326]">
                {conference.fees.single}
              </span>
            </div>
            <div className="border-l border-[#1E1326]/25 pl-4">
              <span className="eyebrow-label block text-[0.58rem] text-[#73398B]">
                Double Delegation
              </span>
              <span className="font-bodoni mt-1 block text-3xl font-bold italic text-[#1E1326]">
                {conference.fees.double}
              </span>
            </div>
          </div>

          {/* Registration Form Links */}
          <div className="mt-7 space-y-3">
            {conference.registrationForms.map(({ label, sublabel, url }) => {
              const valid = /^https?:\/\//i.test(url)
              return valid ? (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-[#1E1326] bg-[#FEFEFE] px-5 py-4 transition-colors hover:bg-[#1E1326] hover:text-[#FAEFFF]"
                >
                  <div>
                    <div className="font-playfair text-lg font-bold">{label}</div>
                    <div className="font-poppins text-xs opacity-75">{sublabel}</div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <div
                  key={label}
                  className="flex items-center justify-between border border-dashed border-[#1E1326]/45 bg-[#F1D0FF]/55 px-5 py-4"
                >
                  <div>
                    <div className="font-playfair text-lg font-bold text-[#1E1326]">{label}</div>
                    <div className="font-poppins text-xs text-[#4F3B5C]">{sublabel}</div>
                  </div>
                  <span className="font-poppins text-[0.65rem] italic text-[#6B1F5A]">
                    Link releasing soon
                  </span>
                </div>
              )
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={conference.fallbackRegisterUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic=""
              className="btn-press btn-press-oxblood"
            >
              Visit sumun.live
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href={conference.calendarUrl} download data-magnetic="" className="btn-press">
              <CalendarPlus className="h-3.5 w-3.5" strokeWidth={1.6} />
              Save Dates (.ics)
            </a>
          </div>
        </div>

        <div className="rule-double-top mt-10 pt-4 text-xs text-[#4F3B5C]">
          <p className="font-poppins font-semibold uppercase tracking-[0.14em] text-[#1E1326]">
            {conference.dates}
          </p>
          <p className="font-poppins mt-0.5 italic">{conference.venue}</p>
        </div>
      </div>
    </dialog>
  )
}
