import { useRef } from 'react'
import { gsap } from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(CustomEase, useGSAP)
const lift = CustomEase.create('linen', '0.76,0,0.24,1')
const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX']

export default function Curtain({ video, onFinish }) {
  const panel = useRef(null)
  const roman = useRef(null)
  const percent = useRef(null)

  useGSAP(() => {
    const media = video.current
    const count = { value: 1 }
    const exit = gsap.timeline({ paused: true, onComplete: onFinish })
      .to('.number', { autoAlpha: 0, duration: 0.12 })
      .fromTo('.lockup', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.16 })
      .to(panel.current, { yPercent: -100, duration: 0.88, ease: lift }, '+=0.28')
    let counted = false
    let ready = !media || media.readyState >= 2 || Boolean(media.error)
    const reveal = () => {
      ready = true
      if (counted) exit.play()
    }
    media?.addEventListener('loadeddata', reveal)
    media?.addEventListener('error', reveal)
    // The poster can stand in for slow or data-saving connections.
    const fallback = window.setTimeout(reveal, 2400)
    gsap.timeline({ onComplete: () => { counted = true; if (ready) exit.play() } })
      .from('.rule', { scaleX: 0, transformOrigin: 'left', ease: 'power2.inOut', duration: 1.05 })
      .from('.school', { opacity: 0, y: 5, duration: 0.5 }, 0.05)
      .to(count, {
        value: 100, duration: 1.12, ease: 'power1.inOut',
        onUpdate() {
          const n = Math.round(count.value)
          roman.current.textContent = numerals[Math.floor((n - 1) * 9 / 100)]
          percent.current.textContent = String(n).padStart(2, '0') + '%'
        },
      }, 0)
    return () => {
      clearTimeout(fallback)
      media?.removeEventListener('loadeddata', reveal)
      media?.removeEventListener('error', reveal)
    }
  }, { scope: panel })

  return (
    <div ref={panel} className="curtain grain fixed inset-0 z-50 bg-paper text-ink" role="status" aria-label="Loading SUMUN 2027">
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 w-[min(76%,34rem)] -translate-x-1/2 text-center">
        <div className="school font-poppins absolute bottom-6 w-full text-xs font-semibold tracking-[.26em]">SILICON UNIVERSITY</div>
        <div className="rule hairline" />
        <div className="number absolute top-0 w-full flex items-baseline justify-center gap-4 pt-4">
          <span ref={roman} className="font-bodoni font-bold italic text-6xl leading-none">I</span>
          <span ref={percent} className="font-poppins font-medium text-xs tracking-[.14em]">01%</span>
        </div>
        <div className="lockup invisible absolute top-7 w-full font-poppins text-sm tracking-[.16em]">
          9TH EDITION &mdash; <span className="font-bodoni font-bold italic text-base tracking-normal">2027</span>
        </div>
      </div>
    </div>
  )
}
