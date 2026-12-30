import { forwardRef } from 'react'

/**
 * Crystal-clear, sky-only 35mm Kodachrome Sunset Atmosphere.
 * ZERO blur blobs, ZERO screen-blend fog over the center sedan/road.
 * Color sits strictly in the upper sky band (0% -> 46%) and outer side margins,
 * fading smoothly to transparent before reaching the car.
 */
const STOPS = [
  {
    p: 0,
    // 0% Morning: pale pearl-lilac mist
    skyTop: [245, 232, 255, 0.16],
    skyMid: [241, 208, 255, 0.08],
    rimColor: [231, 172, 255, 0.22],
    edgeColor: [17, 9, 26, 0.06],
  },
  {
    p: 1 / 3,
    // 33% Midday -> Afternoon: soft orchid gold
    skyTop: [231, 172, 255, 0.24],
    skyMid: [221, 136, 255, 0.11],
    rimColor: [221, 136, 255, 0.42],
    edgeColor: [23, 13, 33, 0.14],
  },
  {
    p: 2 / 3,
    // 66% Peak Sunset: rich mulberry-violet crown ONLY along upper horizon
    skyTop: [201, 82, 168, 0.34],
    skyMid: [107, 31, 90, 0.22],
    rimColor: [201, 82, 168, 0.56],
    edgeColor: [23, 13, 33, 0.26],
  },
  {
    p: 1,
    // 100% Twilight: deep velvet plum edges, keeping center car lights crisp
    skyTop: [23, 13, 33, 0.56],
    skyMid: [71, 17, 59, 0.28],
    rimColor: [170, 72, 154, 0.38],
    edgeColor: [23, 13, 33, 0.56],
  },
]

const lerp = (a, b, t) => a + (b - a) * t
const smoothstep = (t) => t * t * (3 - 2 * t)
const lerpRgba = (a, b, t) =>
  `rgba(${Math.round(lerp(a[0], b[0], t))}, ${Math.round(lerp(a[1], b[1], t))}, ${Math.round(
    lerp(a[2], b[2], t)
  )}, ${lerp(a[3], b[3], t).toFixed(3)})`

export function applySunsetProgress(el, rawProgress) {
  if (!el) return
  const p = Math.max(0, Math.min(1, rawProgress))
  let i = 0
  while (i < STOPS.length - 2 && p > STOPS[i + 1].p) i++
  const a = STOPS[i]
  const b = STOPS[i + 1]
  const t = smoothstep(Math.max(0, Math.min(1, (p - a.p) / (b.p - a.p))))

  el.style.setProperty('--sky-top', lerpRgba(a.skyTop, b.skyTop, t))
  el.style.setProperty('--sky-mid', lerpRgba(a.skyMid, b.skyMid, t))
  el.style.setProperty('--rim-color', lerpRgba(a.rimColor, b.rimColor, t))
  el.style.setProperty('--edge-color', lerpRgba(a.edgeColor, b.edgeColor, t))
}

const SunsetAtmosphere = forwardRef(function SunsetAtmosphere(_, ref) {
  return (
    <div
      ref={ref}
      className="sunset-atmosphere pointer-events-none absolute inset-0"
      aria-hidden="true"
    >
      {/* Upper sky band only (top: 0 -> 46%), crystal-clear transparent below */}
      <div className="sunset-sky-band absolute inset-x-0 top-0 h-[46%]" />
      {/* Razor-thin horizon sun rim glow (no massive blurry screen blob) */}
      <div className="sunset-horizon-rim absolute inset-x-0 top-0 h-[28%]" />
      {/* Outer side-margin twilight vignette (leaves center 40-65% wide open) */}
      <div className="sunset-edge-vignette absolute inset-0" />
    </div>
  )
})

export default SunsetAtmosphere
