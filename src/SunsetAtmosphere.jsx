import { forwardRef } from 'react'

// Interpolates color stops cleanly between 0% Morning Mist → 33% Honey Gold → 66% Terracotta Sunset Peak → 100% Twilight Dusk.
const stops = [
  {
    p: 0,
    skyTop: [242, 236, 224, 0.24],     // soft morning mist
    skyMid: [228, 214, 190, 0.14],
    bloomColor: [255, 246, 226],
    bloomOpacity: 0.22,
    bloomX: 60,
    bloomY: 14,
    bloomScale: 1.0,
    emberOpacity: 0.0,
    tintSide: [18, 16, 12, 0.0],
  },
  {
    p: 1 / 3,
    skyTop: [218, 174, 104, 0.22],     // honey gold
    skyMid: [232, 186, 114, 0.18],
    bloomColor: [255, 214, 138],
    bloomOpacity: 0.30,
    bloomX: 54,
    bloomY: 27,
    bloomScale: 1.12,
    emberOpacity: 0.10,
    tintSide: [44, 30, 14, 0.06],
  },
  {
    p: 2 / 3,
    skyTop: [194, 96, 56, 0.28],       // terracotta sunset peak
    skyMid: [224, 132, 74, 0.22],
    bloomColor: [255, 164, 102],
    bloomOpacity: 0.34,
    bloomX: 49,
    bloomY: 42,
    bloomScale: 1.24,
    emberOpacity: 0.28,
    tintSide: [52, 24, 14, 0.10],
  },
  {
    p: 1,
    skyTop: [26, 30, 52, 0.42],        // twilight dusk
    skyMid: [42, 36, 54, 0.26],
    bloomColor: [228, 128, 76],
    bloomOpacity: 0.16,
    bloomX: 50,
    bloomY: 50,
    bloomScale: 0.94,
    emberOpacity: 0.32,
    tintSide: [18, 18, 28, 0.14],
  },
]

const lerp = (a, b, t) => a + (b - a) * t
const smoothstep = t => t * t * (3 - 2 * t)
const lerpRgba = (a, b, t) =>
  `rgba(${Math.round(lerp(a[0], b[0], t))}, ${Math.round(lerp(a[1], b[1], t))}, ${Math.round(lerp(a[2], b[2], t))}, ${lerp(a[3], b[3], t).toFixed(3)})`
const lerpRgb = (a, b, t) =>
  `${Math.round(lerp(a[0], b[0], t))}, ${Math.round(lerp(a[1], b[1], t))}, ${Math.round(lerp(a[2], b[2], t))}`

export function applySunsetProgress(el, rawProgress) {
  if (!el) return
  const p = Math.max(0, Math.min(1, rawProgress))
  let i = 0
  while (i < stops.length - 2 && p > stops[i + 1].p) i++
  const a = stops[i]
  const b = stops[i + 1]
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
    <div ref={ref} className="sunset-atmosphere pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="sunset-wash absolute inset-0" />
      <div className="sunset-bloom absolute" />
      <div className="sunset-ember absolute inset-x-0" />
    </div>
  )
})

export default SunsetAtmosphere
