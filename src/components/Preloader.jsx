import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import OfficialStamp from './OfficialStamp'

gsap.registerPlugin(CustomEase, ScrollTrigger, useGSAP)

const linenLift = CustomEase.create('linenLift', '0.76,0,0.24,1')
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX']

export default function Preloader({ videoRef, reduced = false, onFinish }) {
  const panelRef = useRef(null)
  const frameRef = useRef(null)
  const romanRef = useRef(null)
  const pctRef = useRef(null)
  const [exiting, setExiting] = useState(false)
  const finishedRef = useRef(false)

  const complete = () => {
    if (finishedRef.current) return
    finishedRef.current = true
    document.body.style.overflow = ''
    document.documentElement.style.overflow = ''
    ScrollTrigger.refresh()
    onFinish()
  }

  // Hard timeout fallback: guaranteed lift automatically by 3.0s max even if video stalls
  useEffect(() => {
    const hardStop = window.setTimeout(() => {
      if (finishedRef.current) return
      setExiting(true)
      if (panelRef.current) {
        gsap.to(panelRef.current, {
          yPercent: -100,
          duration: 0.6,
          ease: linenLift,
          onComplete: complete,
        })
      } else {
        complete()
      }
    }, reduced ? 700 : 3000)

    return () => clearTimeout(hardStop)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  useGSAP(
    () => {
      if (reduced) {
        gsap.set('.curtain-counter, .curtain-trace-ring', { autoAlpha: 0 })
        gsap.set('.curtain-stamp-wrap', { autoAlpha: 0.9, scale: 1, rotate: -7 })
        gsap.set('.curtain-cleared', { autoAlpha: 1, y: 0 })
        gsap.to(panelRef.current, {
          autoAlpha: 0,
          duration: 0.45,
          delay: 0.25,
          ease: 'power2.out',
          onStart: () => setExiting(true),
          onComplete: complete,
        })
        return
      }

      const count = { value: 1 }
      const master = gsap.timeline({ onComplete: complete })

      // BEAT 1 — Frontispiece Draw & I -> IX Counter (0.00s - 1.05s)
      master
        .from('.curtain-school, .curtain-motto', {
          opacity: 0,
          y: 6,
          duration: 0.4,
          ease: 'power2.out',
        }, 0)
        .fromTo(
          '.curtain-rule-draw',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.72, ease: 'power2.inOut', transformOrigin: 'center center' },
          0
        )
        .fromTo(
          '.curtain-trace-arc',
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.98, ease: 'power2.inOut' },
          0.04
        )
        .to(
          count,
          {
            value: 100,
            duration: 1.02,
            ease: 'power1.inOut',
            onUpdate() {
              const n = Math.max(1, Math.min(100, Math.round(count.value)))
              if (romanRef.current) {
                romanRef.current.textContent = ROMAN[Math.min(8, Math.floor(((n - 1) * 9) / 100))]
              }
              if (pctRef.current) {
                pctRef.current.textContent = String(n).padStart(2, '0') + '%'
              }
            },
          },
          0
        )

      // BEAT 2 — Weighted Rubber-Stamp Strike (1.05s - 1.38s)
      master
        .to('.curtain-counter, .curtain-trace-ring', { autoAlpha: 0, duration: 0.14, ease: 'power1.out' }, 1.05)
        .fromTo(
          '.curtain-stamp-wrap',
          { autoAlpha: 0, scale: 2.05, rotate: -16 },
          { autoAlpha: 0.94, scale: 0.94, rotate: -7, duration: 0.22, ease: 'power4.in' },
          1.05
        )
        .to(
          '.curtain-stamp-wrap',
          { scale: 1, rotate: -7, duration: 0.11, ease: 'back.out(2.2)' },
          1.27
        )
        // Exact impact frame (1.27s): 2.5px vertical desk-thump recoil + ink-bleed halo + 4 crosshair sparks
        .to(frameRef.current, { y: 2.5, duration: 0.06, ease: 'power3.out' }, 1.27)
        .to(frameRef.current, { y: 0, duration: 0.08, ease: 'power2.out' }, 1.33)
        .fromTo(
          '.curtain-ink-halo',
          { autoAlpha: 0.35, scale: 0.96 },
          { autoAlpha: 0, scale: 1.18, duration: 0.38, ease: 'power2.out' },
          1.27
        )
        .fromTo(
          '.curtain-spark',
          { autoAlpha: 0.85, scale: 0.5 },
          { autoAlpha: 0, scale: 1.45, duration: 0.26, ease: 'power2.out' },
          1.27
        )

      // BEAT 3 — Wet-Ink Settle & Dry (1.38s - 1.85s)
      master
        .fromTo(
          '.curtain-ink-shimmer',
          { xPercent: -110, autoAlpha: 0.18 },
          { xPercent: 110, autoAlpha: 0, duration: 0.28, ease: 'power2.out' },
          1.38
        )
        .to('.curtain-stamp-wrap', { opacity: 0.86, duration: 0.32, ease: 'power1.out' }, 1.44)
        .fromTo(
          '.curtain-cleared',
          { autoAlpha: 0, y: 6 },
          { autoAlpha: 1, y: 0, duration: 0.26, ease: 'power2.out' },
          1.42
        )

      // BEAT 4 — Heavy Archival Curtain Lift (1.85s - 2.45s)
      master
        .call(() => setExiting(true), null, 1.85)
        .to(panelRef.current, { yPercent: -100, duration: 0.6, ease: linenLift }, 1.85)

      return () => {
        master.kill()
      }
    },
    { scope: panelRef, dependencies: [reduced] }
  )

  return (
    <div
      ref={panelRef}
      className={`curtain-overlay preloader-surface flex items-center justify-center p-3 sm:p-5 ${
        exiting ? 'is-exiting pointer-events-none' : ''
      }`}
      role="status"
      aria-label="Loading SUMUN 2027"
    >
      {/* Tactile laid-paper wire/chain lines + static fiber grain + folded letter creases */}
      <div aria-hidden="true" className="preloader-laid-paper pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="preloader-fiber-grain pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="preloader-crease-h pointer-events-none" />
      <div aria-hidden="true" className="preloader-crease-v pointer-events-none" />

      {/* Inset engraved folio frame with L-shaped corner flourishes */}
      <div
        ref={frameRef}
        className="preloader-folio-frame relative flex size-full flex-col items-center justify-center p-6 text-center"
      >
        <span aria-hidden="true" className="pointer-events-none absolute -top-px -left-px h-4 w-4 border-t-2 border-l-2 border-[#6B1F5A]" />
        <span aria-hidden="true" className="pointer-events-none absolute -top-px -right-px h-4 w-4 border-t-2 border-r-2 border-[#6B1F5A]" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-[#6B1F5A]" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-[#6B1F5A]" />

        {/* Subtle Corner Ledger Micro-Marks */}
        <span aria-hidden="true" className="pointer-events-none absolute top-3.5 left-4 font-poppins text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#4F3B5C]/80 sm:top-4 sm:left-6 sm:text-[10px]">
          ARCHIVE NO. IX
        </span>
        <span aria-hidden="true" className="pointer-events-none absolute top-3.5 right-4 font-poppins text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#4F3B5C]/80 sm:top-4 sm:right-6 sm:text-[10px]">
          EST. SITMUN
        </span>
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3.5 left-4 font-poppins text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#4F3B5C]/80 sm:bottom-4 sm:left-6 sm:text-[10px]">
          BHUBANESWAR &middot; ODISHA
        </span>
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3.5 right-4 font-poppins text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#4F3B5C]/80 sm:bottom-4 sm:right-6 sm:text-[10px]">
          29&ndash;30 JAN 2027
        </span>

        {/* Subtle Guilloché / Compass-Ring Watermark behind the stamp */}
        <svg
          viewBox="0 0 440 440"
          aria-hidden="true"
          fill="none"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 opacity-[0.11] sm:h-[440px] sm:w-[440px]"
        >
          <circle cx="220" cy="220" r="196" stroke="#73398B" strokeWidth="1" />
          <circle cx="220" cy="220" r="176" stroke="#6B1F5A" strokeWidth="0.9" strokeDasharray="1.5 6.5" />
          <circle cx="220" cy="220" r="152" stroke="#73398B" strokeWidth="0.8" />
          <line x1="220" y1="6" x2="220" y2="54" stroke="#6B1F5A" strokeWidth="0.9" />
          <line x1="220" y1="386" x2="220" y2="434" stroke="#6B1F5A" strokeWidth="0.9" />
          <line x1="6" y1="220" x2="54" y2="220" stroke="#6B1F5A" strokeWidth="0.9" />
          <line x1="386" y1="220" x2="434" y2="220" stroke="#6B1F5A" strokeWidth="0.9" />
        </svg>

        <div className="curtain-school eyebrow-label relative z-10 mb-2 text-[0.68rem] text-[#1E1326]">
          SILICON UNIVERSITY
        </div>
        <div className="curtain-rule-draw relative z-10 mb-7 h-px w-28 bg-[#73398B]/65" aria-hidden="true" />

        {/* Central Seal Stage */}
        <div className="relative grid h-[196px] w-[196px] place-items-center sm:h-[236px] sm:w-[236px]">
          {/* Beat 1 tracing base ring */}
          <svg
            viewBox="0 0 220 220"
            className="curtain-trace-ring absolute inset-0 size-full -rotate-90"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="110" cy="110" r="100" stroke="#73398B" opacity="0.22" strokeWidth="1" />
            <circle
              className="curtain-trace-arc"
              cx="110"
              cy="110"
              r="100"
              stroke="#6B1F5A"
              strokeWidth="1.4"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset="1"
            />
          </svg>

          {/* Beat 1 I -> IX Roman Counter (overlaid cleanly in same cell, zero clipping) */}
          <div className="curtain-counter col-start-1 row-start-1 flex flex-col items-center justify-center">
            <span
              ref={romanRef}
              className="font-bodoni text-6xl font-bold italic leading-none text-[#1E1326]"
              style={{ fontVariantNumeric: 'lining-nums tabular-nums' }}
            >
              I
            </span>
            <span
              ref={pctRef}
              className="font-poppins mt-2 text-[0.65rem] font-semibold tracking-[0.2em] text-[#73398B]"
              style={{ fontVariantNumeric: 'lining-nums tabular-nums' }}
            >
              01%
            </span>
          </div>

          {/* Beat 2 expanding ink-bleed halo ring */}
          <div
            aria-hidden="true"
            className="curtain-ink-halo invisible pointer-events-none absolute inset-1 rounded-full border border-[#6B1F5A]/70"
          />

          {/* Beat 2 four tiny diagonal crosshair impact sparks */}
          <span aria-hidden="true" className="curtain-spark invisible pointer-events-none absolute top-3 left-3 h-2.5 w-px rotate-45 bg-[#6B1F5A]" />
          <span aria-hidden="true" className="curtain-spark invisible pointer-events-none absolute top-3 right-3 h-2.5 w-px -rotate-45 bg-[#6B1F5A]" />
          <span aria-hidden="true" className="curtain-spark invisible pointer-events-none absolute bottom-3 left-3 h-2.5 w-px -rotate-45 bg-[#6B1F5A]" />
          <span aria-hidden="true" className="curtain-spark invisible pointer-events-none absolute bottom-3 right-3 h-2.5 w-px rotate-45 bg-[#6B1F5A]" />

          {/* Beat 2 & 3 Distressed Rubber Diplomatic Seal (same centered grid cell) */}
          <div className="curtain-stamp-wrap invisible col-start-1 row-start-1 grid size-full place-items-center">
            <OfficialStamp knockoutFill="#FAEFFF" />
            <div
              aria-hidden="true"
              className="curtain-ink-shimmer pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-[#F5E8FF] to-transparent opacity-0"
            />
          </div>
        </div>

        {/* Beat 3 Cleared caption */}
        <p className="curtain-cleared invisible mt-8 font-poppins text-[10px] font-bold uppercase tracking-[0.24em] text-[#6B1F5A]">
          CLEARED FOR DISPATCH &middot; BHUBANESWAR
        </p>

        <p className="curtain-motto font-playfair mt-2 text-sm italic tracking-[0.04em] text-[#4F3B5C]">
          Revolution Through Resolution
        </p>
      </div>
    </div>
  )
}
