import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(CustomEase, ScrollTrigger, useGSAP)

const linenLift = CustomEase.create('linenLift', '0.76,0,0.24,1')
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX']

export default function Preloader({ videoRef, onFinish }) {
  const panelRef = useRef(null)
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

  useEffect(() => {
    const hardStop = window.setTimeout(() => {
      if (finishedRef.current) return
      setExiting(true)
      if (panelRef.current) {
        gsap.to(panelRef.current, {
          yPercent: -100,
          duration: 0.65,
          ease: linenLift,
          onComplete: complete,
        })
      } else {
        complete()
      }
    }, 2400)

    return () => clearTimeout(hardStop)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useGSAP(
    () => {
      const media = videoRef?.current
      const count = { value: 1 }
      let startedExit = false

      const exitTl = gsap.timeline({
        paused: true,
        onStart: () => setExiting(true),
        onComplete: complete,
      })

      exitTl
        .to('.curtain-counter', { autoAlpha: 0, duration: 0.14, ease: 'power1.out' })
        .fromTo(
          '.curtain-stamp',
          { autoAlpha: 0, scale: 1.15, rotate: -8 },
          { autoAlpha: 0.9, scale: 1, rotate: -4, duration: 0.22, ease: 'power2.out' }
        )
        .to(panelRef.current, { yPercent: -100, duration: 0.78, ease: linenLift }, '+=0.26')

      let counted = false
      let mediaReady = !media || media.readyState >= 2 || Boolean(media.error)

      const triggerExit = () => {
        if (startedExit || finishedRef.current) return
        startedExit = true
        exitTl.play()
      }

      const markReady = () => {
        mediaReady = true
        if (counted) triggerExit()
      }

      media?.addEventListener('loadeddata', markReady)
      media?.addEventListener('canplay', markReady)
      media?.addEventListener('error', markReady)

      const mediaTimeout = window.setTimeout(markReady, 1450)

      gsap
        .timeline({
          onComplete: () => {
            counted = true
            if (mediaReady) triggerExit()
          },
        })
        .from('.curtain-school', { opacity: 0, y: 5, duration: 0.45, ease: 'power2.out' }, 0.05)
        .to(
          count,
          {
            value: 100,
            duration: 1.05,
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

      return () => {
        clearTimeout(mediaTimeout)
        media?.removeEventListener('loadeddata', markReady)
        media?.removeEventListener('canplay', markReady)
        media?.removeEventListener('error', markReady)
      }
    },
    { scope: panelRef }
  )

  return (
    <div
      ref={panelRef}
      className={`curtain-overlay paper-patina flex items-center justify-center p-3 sm:p-5 ${
        exiting ? 'is-exiting pointer-events-none' : ''
      }`}
      role="status"
      aria-label="Loading SUMUN 2027"
    >
      {/* Inset engraved frontispiece border around entire viewport */}
      <div className="frame-engraved flex size-full flex-col items-center justify-center p-6 text-center">
        <div className="curtain-school eyebrow-label mb-8 text-[0.66rem] text-[#1E1326]">
          SILICON UNIVERSITY
        </div>

        {/* Circular SVG seal enclosing the Bodoni Moda Roman counter */}
        <div className="relative grid h-44 w-44 place-items-center sm:h-48 sm:w-48">
          <svg
            viewBox="0 0 160 160"
            className="absolute inset-0 size-full text-[#1E1326]"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="80" cy="80" r="76" stroke="currentColor" strokeWidth="1.25" />
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="currentColor"
              strokeWidth="0.75"
              strokeDasharray="2 3"
              opacity="0.65"
            />
          </svg>

          <div className="curtain-counter flex flex-col items-center justify-center">
            <span
              ref={romanRef}
              className="font-bodoni text-6xl font-bold italic leading-none text-[#1E1326]"
            >
              I
            </span>
            <span
              ref={pctRef}
              className="font-poppins mt-2 text-[0.65rem] font-semibold tracking-[0.2em] text-[#73398B]"
            >
              01%
            </span>
          </div>

          {/* Oxblood rubber-stamp seal on reaching IX */}
          <div className="curtain-stamp invisible absolute inset-0 grid place-items-center">
            <div className="border-2 border-[#6B1F5A] bg-[#FAEFFF]/95 px-3.5 py-2 text-[#6B1F5A]">
              <span className="font-poppins block text-[0.62rem] font-bold tracking-[0.22em]">
                9TH EDITION &bull; 2027
              </span>
            </div>
          </div>
        </div>

        <p className="font-playfair mt-8 text-sm italic tracking-[0.04em] text-[#4F3B5C]">
          Revolution Through Resolution
        </p>
      </div>
    </div>
  )
}
