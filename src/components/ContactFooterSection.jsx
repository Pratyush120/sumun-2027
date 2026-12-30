import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Instagram, MapPin } from 'lucide-react'
import { conference, coreSecretariat, sectionIndex } from '../data/sumunData'
import { useCountdown } from '../hooks/useCountdown'
import TiltPlate from './TiltPlate'

export default function ContactFooterSection({ onScrollTo, onOpenRegister }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null)
  const footerRef = useRef(null)
  const lampRef = useRef(null)
  const { days, hours, minutes, seconds, phase } = useCountdown()
  const tickerText =
    phase === 'CONCLUDED'
      ? 'CONCLUDED · 00D 00H 00M 00S'
      : `${phase === 'UPCOMING' ? 'DEPARTING IN' : 'CLOSING IN'} · ${String(days).padStart(
          2,
          '0'
        )}D ${String(hours).padStart(2, '0')}H ${String(minutes).padStart(2, '0')}M ${String(
          seconds
        ).padStart(2, '0')}S`

  // Banker's Lamp Spotlight (desktop fine-pointer only; pure radial gradient, zero filter: blur)
  useEffect(() => {
    const footer = footerRef.current
    const lamp = lampRef.current
    if (!footer || !lamp) return

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!pointerQuery.matches || motionQuery.matches) return

    const onMove = (e) => {
      const rect = footer.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      lamp.style.background = `radial-gradient(420px circle at ${x.toFixed(0)}px ${y.toFixed(
        0
      )}px, rgba(221, 136, 255, 0.11) 0%, rgba(221, 136, 255, 0.04) 42%, transparent 72%)`
      lamp.style.opacity = '1'
    }

    const onLeave = () => {
      lamp.style.opacity = '0'
    }

    footer.addEventListener('pointermove', onMove, { passive: true })
    footer.addEventListener('pointerleave', onLeave)
    return () => {
      footer.removeEventListener('pointermove', onMove)
      footer.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' })
      return
    }

    if (conference.contactEmail) {
      const mailto = `mailto:${conference.contactEmail}?subject=${encodeURIComponent(
        form.subject.trim() || `SUMUN 2027 Inquiry — ${form.name.trim()}`
      )}&body=${encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
      )}`
      window.location.href = mailto
      setStatus({ type: 'ok', text: 'Opening your email client to dispatch the message.' })
    } else {
      setStatus({
        type: 'ok',
        text: 'Message validated. Please contact the Secretariat directly by telephone or Instagram (@sumunbbsr) while email routing is being finalised.',
      })
    }
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative overflow-x-clip bg-[#170D21] text-[#FAEFFF]"
      aria-labelledby="contact-heading"
    >
      {/* Banker's Lamp Spotlight Layer */}
      <div ref={lampRef} aria-hidden="true" className="bankers-lamp-glow" />

      {/* Tarnished Brass Double Top Rule */}
      <div className="relative z-10 border-t-2 border-[#E7ACFF]/75">
        <div className="mt-[3px] border-t border-[#E7ACFF]/40" />
      </div>

      <div
        className="relative z-10 pt-16 pb-12 sm:pt-24 lg:pt-28"
        style={{ paddingInline: 'var(--gutter)' }}
      >
        <span
          aria-hidden="true"
          className="section-numeral absolute top-10 right-[var(--gutter)] text-[7rem] text-[#FAEFFF]/[0.04] sm:text-[11rem] lg:text-[13rem]"
        >
          XI
        </span>

        {/* Heading */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3.5" data-reveal="fade">
            <span className="h-px w-10 bg-[#E7ACFF]" aria-hidden="true" />
            <span className="eyebrow-label text-[#E7ACFF]">Telegram Dispatch &amp; Colophon</span>
          </div>
          <h2
            id="contact-heading"
            data-reveal="heading"
            className="font-playfair mt-3 text-[clamp(2.2rem,5vw,4.3rem)] font-bold leading-[1.02]"
          >
            CONTACT THE <span className="italic font-semibold text-[#E7ACFF]">Secretariat</span>
          </h2>
        </div>

        {/* Vintage Dashed-Perforation Registration Ticket Stub wrapped in 3D TiltPlate */}
        <TiltPlate maxTilt={4} dark className="mt-10">
          <div className="border-2 border-dashed border-[#E7ACFF]/65 bg-[#1F1915] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div data-depth-frame="">
                <span className="eyebrow-label block text-[0.58rem] text-[#E7ACFF]">
                  ADMIT ONE / TWO DELEGATES &bull; {conference.datesShort}
                </span>
                <div className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                  <span className="font-playfair text-xl font-bold text-[#FEFEFE]">
                    SINGLE DELEGATION &middot;{' '}
                    <em className="font-bodoni italic text-[#E7ACFF]">{conference.fees.single}</em>
                  </span>
                  <span className="hidden text-[#E7ACFF]/50 sm:inline">|</span>
                  <span className="font-playfair text-xl font-bold text-[#FEFEFE]">
                    DOUBLE DELEGATION &middot;{' '}
                    <em className="font-bodoni italic text-[#E7ACFF]">{conference.fees.double}</em>
                  </span>
                </div>
                <p className="font-poppins mt-1.5 text-xs uppercase tracking-[0.16em] text-[#FAEFFF]/70">
                  OPEN TO ALL &bull; {conference.venue}
                </p>
              </div>

              <div data-depth-front="" className="flex shrink-0 flex-col items-start gap-2 lg:items-end">
                <span
                  className="font-poppins text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DD88FF]"
                  style={{ fontVariantNumeric: 'lining-nums tabular-nums' }}
                >
                  {tickerText}
                </span>
                <button
                  type="button"
                  data-magnetic=""
                  data-cursor="REGISTER"
                  onClick={onOpenRegister}
                  className="btn-press btn-press-dark"
                >
                  REGISTER AS A DELEGATE
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>
            </div>
          </div>
        </TiltPlate>

        {/* Printed Cable/Telegram Ledger for Secretariat Contacts + Inquiry Form */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-8 lg:col-span-5">
            <div>
              <span className="eyebrow-label block text-[0.6rem] text-[#E7ACFF]">
                Printed Cable &amp; Telephone Ledger
              </span>
              <ul className="mt-5 space-y-5">
                {coreSecretariat.map((person) => (
                  <li key={person.id} className="border-b border-[#E7ACFF]/20 pb-3.5">
                    <div className="flex flex-wrap items-baseline">
                      <span className="font-playfair text-lg font-bold text-[#FEFEFE]">
                        {person.name}
                      </span>
                      <span className="mx-2 font-poppins text-[0.62rem] uppercase tracking-[0.14em] text-[#E7ACFF]">
                        ({person.role})
                      </span>
                      <span
                        className="hidden flex-1 border-b border-dotted border-[#E7ACFF]/40 sm:block"
                        aria-hidden="true"
                      />
                      <a
                        href={person.tel}
                        data-cursor="CALL"
                        className="mt-1 whitespace-nowrap font-poppins text-sm font-medium tracking-[0.06em] text-[#FAEFFF] transition-colors hover:text-[#E7ACFF] sm:mt-0 sm:ml-2"
                      >
                        {person.phone}
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 border-t border-[#E7ACFF]/25 pt-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#E7ACFF]" strokeWidth={1.6} />
                <div>
                  <p className="font-playfair text-lg font-bold text-[#FEFEFE]">
                    {conference.venue}
                  </p>
                  <p className="font-poppins text-xs italic text-[#FAEFFF]/70">
                    Organised by {conference.organiser}
                  </p>
                </div>
              </div>

              <a
                href={conference.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic=""
                className="btn-press btn-press-dark mt-2 py-2 px-4 text-[0.64rem]"
              >
                <Instagram className="h-3.5 w-3.5" strokeWidth={1.7} />
                {conference.instagramHandle}
              </a>
            </div>
          </div>

          {/* Bottom-Border-Only Ledger Writing Lines Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="frame-engraved-brass bg-[#1F1915] p-6 sm:p-8 lg:col-span-7"
          >
            <span className="eyebrow-label text-[0.6rem] text-[#E7ACFF]">
              Official Correspondence
            </span>
            <h3 className="font-playfair mt-1.5 text-2xl font-bold text-[#FEFEFE]">
              Send a <span className="italic font-semibold">Dispatch</span>
            </h3>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="font-poppins block text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[#E7ACFF]">
                  Full Name *
                </span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="mt-1 w-full rounded-none border-0 border-b border-[#E7ACFF]/45 bg-transparent py-2 font-poppins text-sm text-[#FAEFFF] placeholder-[#FAEFFF]/35 outline-none transition-colors focus:border-[#FAEFFF]"
                />
              </label>

              <label className="block">
                <span className="font-poppins block text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[#E7ACFF]">
                  Email Address *
                </span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@domain.com"
                  className="mt-1 w-full rounded-none border-0 border-b border-[#E7ACFF]/45 bg-transparent py-2 font-poppins text-sm text-[#FAEFFF] placeholder-[#FAEFFF]/35 outline-none transition-colors focus:border-[#FAEFFF]"
                />
              </label>
            </div>

            <label className="mt-5 block">
              <span className="font-poppins block text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[#E7ACFF]">
                Subject
              </span>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Delegation, sponsorship, press, or accommodation"
                className="mt-1 w-full rounded-none border-0 border-b border-[#E7ACFF]/45 bg-transparent py-2 font-poppins text-sm text-[#FAEFFF] placeholder-[#FAEFFF]/35 outline-none transition-colors focus:border-[#FAEFFF]"
              />
            </label>

            <label className="mt-5 block">
              <span className="font-poppins block text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[#E7ACFF]">
                Message *
              </span>
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your correspondence for the Secretariat..."
                className="mt-1 w-full resize-none rounded-none border-0 border-b border-[#E7ACFF]/45 bg-transparent py-2 font-poppins text-sm text-[#FAEFFF] placeholder-[#FAEFFF]/35 outline-none transition-colors focus:border-[#FAEFFF]"
              />
            </label>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button type="submit" data-magnetic="" data-cursor="SIGN" className="btn-press btn-press-dark">
                DISPATCH MESSAGE
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>

              {status && (
                <p
                  role="status"
                  className={`flex items-center gap-2 font-poppins text-xs ${
                    status.type === 'error' ? 'text-[#E3A69D]' : 'text-[#E7ACFF]'
                  }`}
                >
                  {status.type === 'ok' && <Check className="h-3.5 w-3.5 shrink-0" />}
                  <span>{status.text}</span>
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Oversized Bodoni Moda Masthead Colophon & Double-Ruled Bottom Footer */}
        <div className="mt-20 border-t border-[#E7ACFF]/35 pt-10">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-between">
            {sectionIndex.slice(1, 10).map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => onScrollTo(`#${id}`)}
                className="font-poppins text-[0.62rem] uppercase tracking-[0.16em] text-[#FAEFFF]/60 transition-colors hover:text-[#E7ACFF]"
              >
                {label}
              </button>
            ))}
          </div>

          <div
            data-watermark=""
            aria-hidden="true"
            className="font-bodoni mt-10 select-none overflow-hidden text-center text-[clamp(3.2rem,14.5vw,13.5rem)] font-bold italic leading-[0.82] tracking-[-0.04em] text-[#FAEFFF]/[0.06]"
          >
            SUMUN 2027
          </div>

          <div className="mt-8 border-t-2 border-[#E7ACFF]/65 pt-1">
            <div className="flex flex-col items-center justify-between gap-2 border-t border-[#E7ACFF]/35 pt-4 text-center font-poppins text-[0.68rem] text-[#FAEFFF]/70 sm:flex-row sm:text-left">
              <p>
                <strong className="font-semibold text-[#FEFEFE]">SUMUN 2027</strong> |{' '}
                <span className="italic">{conference.motto}</span>
              </p>
              <p>{conference.dates} &bull; Silicon University, Odisha</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
