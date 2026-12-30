import { useEffect, useState } from 'react'
import { conferenceTiming } from '../data/sumunData'

const START_MS = Date.parse(conferenceTiming.startISO)
const DAY_TWO_MS = Date.parse(conferenceTiming.dayTwoStartISO)
const END_MS = Date.parse(conferenceTiming.endISO)
// 120-day editorial countdown window leading into Opening Ceremony for progress bar
const WINDOW_START_MS = START_MS - 120 * 24 * 60 * 60 * 1000

function computeCountdown(nowMs) {
  let phase = 'UPCOMING'
  let targetMs = START_MS
  let progressPct = 0

  if (nowMs >= END_MS) {
    phase = 'CONCLUDED'
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      phase,
      progressPct: 100,
    }
  }

  if (nowMs >= DAY_TWO_MS) {
    phase = 'LIVE_DAY_2'
    targetMs = END_MS
    progressPct = Math.min(100, Math.max(0, ((nowMs - START_MS) / (END_MS - START_MS)) * 100))
  } else if (nowMs >= START_MS) {
    phase = 'LIVE_DAY_1'
    targetMs = END_MS
    progressPct = Math.min(100, Math.max(0, ((nowMs - START_MS) / (END_MS - START_MS)) * 100))
  } else {
    phase = 'UPCOMING'
    targetMs = START_MS
    progressPct = Math.min(
      100,
      Math.max(0, ((nowMs - WINDOW_START_MS) / (START_MS - WINDOW_START_MS)) * 100)
    )
  }

  const diffSec = Math.max(0, Math.floor((targetMs - nowMs) / 1000))
  const days = Math.floor(diffSec / 86400)
  const hours = Math.floor((diffSec % 86400) / 3600)
  const minutes = Math.floor((diffSec % 3600) / 60)
  const seconds = diffSec % 60

  return {
    days,
    hours,
    minutes,
    seconds,
    phase,
    progressPct,
  }
}

/**
 * Timezone-safe IST (+05:30) countdown hook aligned to whole second boundaries
 * via setTimeout chaining (avoids setInterval drift and double ticks).
 */
export function useCountdown() {
  const [state, setState] = useState(() => {
    if (typeof window === 'undefined') {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, phase: 'UPCOMING', progressPct: 0 }
    }
    return computeCountdown(Date.now())
  })

  useEffect(() => {
    let timerId = 0
    let active = true

    const scheduleTick = () => {
      if (!active) return
      const now = Date.now()
      const next = computeCountdown(now)
      setState(next)

      if (next.phase === 'CONCLUDED') return
      const delay = Math.max(120, 1000 - (now % 1000) + 12)
      timerId = window.setTimeout(scheduleTick, delay)
    }

    scheduleTick()

    return () => {
      active = false
      window.clearTimeout(timerId)
    }
  }, [])

  return state
}
