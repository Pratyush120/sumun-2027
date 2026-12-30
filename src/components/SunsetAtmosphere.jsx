import { forwardRef } from 'react'

// Morning Mist (0%) -> Honey Gold (33%) -> Terracotta Sunset Peak (66%) -> Twilight Dusk (100%)
const STOPS = [
  {
    p: 0,
    skyTop: [242, 236, 224, 0.24],
    skyMid: [228, 214, 190, 0.14],
    bloomColor: [255, 246, 226],
    bloomOpacity: 0.28,
    bloomX: 60,
    bloomY: 14,
    bloomScale: 1.0,
    emberOpacity: 0.0,
    tintSide: [18, 16, 12, 0.0],
  },
  {
    p: 1 / 3,
    skyTop: [218, 174, 104, 0.24],
    skyMid: [232, 186, 114, 0.18],
    bloomColor: [255, 214, 138],
    bloomOpacity: 0.36,
    bloomX: 54,
    bloomY: 28,
    bloomScale: 1.12,
    emberOpacity: 0.14,
    tintSide: [44, 30, 14, 0.08],
  },
  {
    p: 2 / 3,
    skyTop: [194, 96, 56, 0.32],
    skyMid: [224, 132, 74, 0.24],
    bloomColor: [255, 164, 102],
    bloomOpacity: 0.4,
    bloomX: 49,
    bloomY: 42,
    bloomScale: 1.24,
    emberOpacity: 0.32,
    tintSide: [52, 24, 14, 0.12],
  },
  {
    p: 1,
    skyTop: [22, 24, 44, 0.52],
    skyMid: [38, 30, 48, 0.32],
    bloomColor: [228, 128, 76],
    bloomOpacity: 0.18,
    bloomX: 50,
    bloomY: 50,
    bloomScale: 0.94,
    emberOpacity: 0.36,
    tintSide: [16, 14, 24, 0.18],
  },
]

const lerp = (a, b, t) => a + (b - a) * t
const smoothstep = (t) => t * t * (3 - 2 * t)
const lerpRgba = (a, b, t) =>
  `rgba(${Math.round(lerp(a[0], b[0], t))}, ${Math.round(lerp(a[1], b[1], t))}, ${Math.round(
    lerp(a[2], b[2], t)
  )}, ${lerp(a[3], b[3], t).toFixed(3)})`
const lerpRgb = (a, b, t) =>
  `${Math.round(lerp(a[0], b[0], t))}, ${Math.round(lerp(a[1], b[1], t))}, ${Math.round(
    lerp(a[2], b[2], t)
  )}`

export function applySunsetProgress(el, rawProgress) {
  if (!el) return
  const p = Math.max(0, Math.min(1, rawProgress))
  let i = 0
  while (i < STOPS.length - 2 && p > STOPS[i + 1].p) i++
  const a = STOPS[i]
  const b = STOPS[i + 1]
  const localT = smoothstep(Math.max(0, Math.min(1, (p - a.p) / (b.p - a.p))))

  el.style.setProperty('--sky-top', lerpRgba(a.skyTop, b.skyTop, localT))
  el.style.setProperty('--sky-mid', lerpRgba(a.skyMid, b.skyMid, localT))
  el.style.setProperty('--bloom-rgb', lerpRgb(a.bloomColor, b.bloomColor, localT))
  el.style.setProperty('--bloom-opacity', lerp(a.bloomOpacity, b.bloomOpacity, localT).toFixed(3))
  el.style.setProperty('--bloom-x', `${lerp(a.bloomX, b.bloomX, localT).toFixed(2)}%`)
  el.style.setProperty('--bloom-y', `${lerp(a.bloomY, b.bloomY, localT).toFixed(2)}%`)
  el.style.setProperty('--bloom-scale', lerp(a.bloomScale, b.bloomScale, localT).toFixed(3))
  el.style.setProperty('--ember-opacity', lerp(a.emberOpacity, b.emberOpacity, localT).toFixed(3))
  el.style.setProperty('--tint-side', lerpRgba(a.tintSide, b.tintSide, localT))
}

const SunsetAtmosphere = forwardRef(function SunsetAtmosphere(_, ref) {
  return (
    <div
      ref={ref}
      className="sunset-atmosphere pointer-events-none absolute inset-0"
      aria-hidden="true"
    >
      <div className="sunset-wash absolute inset-0" />
      <div className="sunset-sun-orb absolute" />
      <div className="sunset-ember absolute inset-x-0" />
    </div>
  )
})

export default SunsetAtmosphere
