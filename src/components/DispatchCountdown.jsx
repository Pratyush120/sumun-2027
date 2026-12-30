import { useCallback, useEffect, useRef, useState } from 'react'
import { CalendarPlus, Volume2, VolumeX } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { conferenceTiming } from '../data/sumunData'
import { useCountdown } from '../hooks/useCountdown'
import TiltPlate from './TiltPlate'

gsap.registerPlugin(ScrollTrigger)

const PHASE_META = {
  UPCOMING: 'DISPATCH CHRONOMETER · OPENING GAVEL',
  LIVE_DAY_1: 'IN SESSION · DAY I · CLOSING GAVEL',
  LIVE_DAY_2: 'IN SESSION · DAY II · CLOSING GAVEL',
  CONCLUDED: 'ARCHIVE STAMP · CONCLUDED',
}

function downloadSumunIcs() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SUMUN 2027//Silicon Meta Academics Cell//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:sumun-2027-edition-ix@silicon.ac.in',
    'DTSTAMP:20261230T000000Z',
    'DTSTART:20270129T033000Z',
    'DTEND:20270130T123000Z',
    'SUMMARY:SUMUN 2027 — 9th Edition',
    `LOCATION:${conferenceTiming.venue}`,
    'DESCRIPTION:Revolution Through Resolution — Silicon Meta Academics Cell',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'SUMUN-2027.ics'
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/**
 * Physical 3D split-flap single digit leaf.
 * Only animates when `value` actually changes (zero flicker on unchanged digits).
 */
function SplitFlapDigit({ value, accent = false, reduced = false }) {
  const [current, setCurrent] = useState(value)
  const [previous, setPrevious] = useState(value)
  const [flipKey, setFlipKey] = useState(0)
  const [flipping, setFlipping] = useState(false)
  const timerRef = useRef(0)

  useEffect(() => {
    if (value === current) return
    if (reduced) {
      setCurrent(value)
      setPrevious(value)
      setFlipping(false)
      return
    }
    setPrevious(current)
    setCurrent(value)
    setFlipKey((k) => k + 1)
    setFlipping(true)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setFlipping(false), 400)
    return () => window.clearTimeout(timerRef.current)
  }, [value, current, reduced])

  const numeralClass = `flap-numeral font-bodoni font-extrabold leading-none ${
    accent ? 'text-[#DD88FF]' : 'text-[#F5E8FF]'
  }`

  return (
    <div className="split-flap-cell" aria-hidden="true">
      {/* Side hinge pins */}
      <span className="split-flap-pin is-left" />
      <span className="split-flap-pin is-right" />

      {/* Static top half (shows NEW value) */}
      <div className="split-flap-half is-top">
        <span className={numeralClass}>{current}</span>
      </div>

      {/* Static bottom half (shows OLD while flipping, then NEW) */}
      <div className="split-flap-half is-bottom">
        <span className={numeralClass}>{flipping ? previous : current}</span>
      </div>

      {/* Animated falling top leaf (OLD value -> -90deg) */}
      {flipping && (
        <div
          key={`top-${flipKey}`}
          className="split-flap-half is-top is-flipping-top"
        >
          <span className={numeralClass}>{previous}</span>
        </div>
      )}

      {/* Animated slapping bottom leaf (NEW value: 90deg -> 0deg) */}
      {flipping && (
        <div
          key={`bot-${flipKey}`}
          className="split-flap-half is-bottom is-flipping-bottom"
        >
          <span className={numeralClass}>{current}</span>
        </div>
      )}

      {/* Center razor-thin hinge gap */}
      <span className="split-flap-hinge" />
    </div>
  )
}

function DiamondColon() {
  return (
    <div
      aria-hidden="true"
      className="flex shrink-0 flex-col items-center justify-center gap-2 px-0.5 sm:gap-3.5 sm:px-1.5"
    >
      <span className="h-[3px] w-[3px] rotate-45 bg-[#DD88FF] sm:h-[4px] sm:w-[4px]" />
      <span className="h-[3px] w-[3px] rotate-45 bg-[#DD88FF] sm:h-[4px] sm:w-[4px]" />
    </div>
  )
}

export default function DispatchCountdown({ reduced = false }) {
  const { days, hours, minutes, seconds, phase, progressPct } = useCountdown()
  const [soundOn, setSoundOn] = useState(false)
  const [rollOffset, setRollOffset] = useState(0)
  const sectionRef = useRef(null)
  const audioCtxRef = useRef(null)
  const lastSecRef = useRef(seconds)
  const hasRolledRef = useRef(false)

  // Synthesize delicate 18ms mechanical split-flap clack via Web Audio API
  const playClack = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx()
      }
      const ctx = audioCtxRef.current
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {})
      }

      const now = ctx.currentTime
      const length = Math.floor(ctx.sampleRate * 0.018)
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < length; i++) {
        const env = Math.exp(-i / (length * 0.28))
        data[i] = (Math.random() * 2 - 1) * env
      }

      const noise = ctx.createBufferSource()
      noise.buffer = buffer

      const filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.frequency.setValueAtTime(1450, now)
      filter.Q.setValueAtTime(2.2, now)

      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.04, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.018)

      noise.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)
      noise.start(now)
    } catch {
      // Safe silent fallback if audio context is blocked
    }
  }, [])

  // Play clack subtly on second flips when SOUND is ON
  useEffect(() => {
    if (soundOn && seconds !== lastSecRef.current && phase !== 'CONCLUDED') {
      playClack()
    }
    lastSecRef.current = seconds
  }, [seconds, soundOn, phase, playClack])

  // Clean up audio context on unmount
  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {})
      }
    }
  }, [])

  // Scroll-triggered Solari departure-board roll-in (once: true)
  useEffect(() => {
    const el = sectionRef.current
    if (!el || reduced || hasRolledRef.current) return

    let timers = []
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 86%',
      once: true,
      onEnter: () => {
        if (hasRolledRef.current) return
        hasRolledRef.current = true
        setRollOffset(3)
        timers.push(window.setTimeout(() => setRollOffset(2), 140))
        timers.push(window.setTimeout(() => setRollOffset(1), 280))
        timers.push(window.setTimeout(() => setRollOffset(0), 420))
      },
    })

    return () => {
      st.kill()
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [reduced])

  const displayVal = (n, mod, pad) =>
    String(rollOffset > 0 ? (n + rollOffset * 3) % mod : n).padStart(pad, '0')

  const dayStr =
    days >= 100
      ? displayVal(days, 1000, 3)
      : displayVal(days, 100, 2)
  const hourStr = displayVal(hours, 24, 2)
  const minStr = displayVal(minutes, 60, 2)
  const secStr = displayVal(seconds, 60, 2)

  const groups = [
    { label: 'DAYS', digits: dayStr.split(''), accent: false },
    { label: 'HOURS', digits: hourStr.split(''), accent: false },
    { label: 'MIN', desktopLabel: 'MINUTES', digits: minStr.split(''), accent: false },
    { label: 'SEC', desktopLabel: 'SECONDS', digits: secStr.split(''), accent: true },
  ]

  const isLive = phase === 'LIVE_DAY_1' || phase === 'LIVE_DAY_2'

  return (
    <section
      ref={sectionRef}
      id="countdown"
      className="relative z-20 mt-0 overflow-x-clip bg-[#170D21] text-[#F5E8FF]"
      aria-label="SUMUN 2027 Dispatch Chronometer Countdown"
    >
      {/* Top double rule */}
      <div className="border-t-2 border-[#73398B]/60">
        <div className="mt-[3px] border-t border-[#E7ACFF]/40" />
      </div>

      <div
        className="mx-auto max-w-[1680px] py-10 sm:py-12 lg:py-14"
        style={{ paddingInline: 'var(--gutter)' }}
      >
        <TiltPlate maxTilt={2.2} dark>
          <div className="relative border border-[#E7ACFF]/30 bg-[#11091A]/85 p-4 sm:p-7 lg:p-9">
            {/* Concluded angled stamp seal */}
            {phase === 'CONCLUDED' && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 z-20 -rotate-6 border-2 border-[#C952A8] bg-[#170D21]/92 px-3 py-1.5 text-[#C952A8]"
              >
                <span className="font-poppins text-[10px] font-bold uppercase tracking-[0.22em]">
                  IX EDITION &middot; CONCLUDED
                </span>
              </div>
            )}

            {/* Top bar metadata */}
            <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[#E7ACFF]/20 pb-3.5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={`chronometer-lamp h-[6px] w-[6px] shrink-0 ${
                    isLive ? 'bg-[#DD88FF]' : 'bg-[#C952A8]'
                  }`}
                />
                <span className="font-poppins text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5E8FF]/90 sm:text-[11px]">
                  {PHASE_META[phase]}
                </span>
              </div>
              <span className="font-poppins text-[10px] italic tracking-[0.12em] text-[#E7ACFF]/80">
                IST &middot; UTC+05:30 &middot; BHUBANESWAR
              </span>
            </div>

            {/* Split-Flap Chronometer Readout (1 crisp horizontal row on mobile & desktop) */}
            <div
              data-cursor="TIME"
              role="timer"
              aria-live="off"
              aria-label={`${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds remaining`}
              className="flex items-start justify-center gap-1 sm:gap-2.5 lg:gap-4"
            >
              {groups.map((group, idx) => (
                <div key={group.label} className="flex items-start">
                  <div className="flex flex-col items-center">
                    <div className="flex items-center gap-[3px] sm:gap-1.5 lg:gap-2">
                      {group.digits.map((ch, dIdx) => (
                        <SplitFlapDigit
                          key={`${group.label}-${dIdx}`}
                          value={ch}
                          accent={group.accent}
                          reduced={reduced}
                        />
                      ))}
                    </div>
                    <span className="mt-2 font-poppins text-[9px] font-semibold uppercase tracking-[0.16em] text-[#E7ACFF]/72 sm:mt-3 sm:text-[10px] sm:tracking-[0.22em]">
                      <span className="sm:hidden">{group.label}</span>
                      <span className="hidden sm:inline">{group.desktopLabel || group.label}</span>
                    </span>
                  </div>
                  {idx < groups.length - 1 && (
                    <div className="flex h-[50px] items-center sm:h-[78px] lg:h-[92px] xl:h-[112px]">
                      <DiamondColon />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Bottom Control Strip */}
            <div className="mt-7 flex flex-col justify-between gap-4 border-t border-[#E7ACFF]/20 pt-5 lg:flex-row lg:items-center">
              <div className="flex flex-1 flex-col gap-2">
                <div className="h-[5px] w-full max-w-md border border-[#E7ACFF]/30 bg-[#170D21] p-[1px]">
                  <div
                    className="h-full bg-[#DD88FF] transition-all duration-1000"
                    style={{ width: `${progressPct.toFixed(1)}%` }}
                  />
                </div>
                <p className="font-poppins text-[11px] italic text-[#F5E8FF]/78">
                  29&ndash;30 January 2027 &middot; {conferenceTiming.venue}{' '}
                  <span className="not-italic text-[#E7ACFF]/70">
                    &mdash; Revolution Through Resolution
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  data-magnetic=""
                  onClick={() => setSoundOn((v) => !v)}
                  aria-pressed={soundOn}
                  className="btn-press btn-press-dark py-2 px-4 text-[10px]"
                >
                  {soundOn ? (
                    <Volume2 className="h-3.5 w-3.5 text-[#DD88FF]" strokeWidth={1.8} />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5" strokeWidth={1.8} />
                  )}
                  <span>SOUND: {soundOn ? 'ON' : 'OFF'}</span>
                </button>

                <button
                  type="button"
                  data-magnetic=""
                  onClick={downloadSumunIcs}
                  className="btn-press btn-press-dark py-2 px-4 text-[10px]"
                >
                  <CalendarPlus className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>ADD TO CALENDAR (.ICS)</span>
                </button>
              </div>
            </div>
          </div>
        </TiltPlate>
      </div>

      {/* Bottom double rule */}
      <div className="border-b-2 border-[#73398B]/60">
        <div className="mb-[3px] border-b border-[#E7ACFF]/40" />
      </div>
    </section>
  )
}
