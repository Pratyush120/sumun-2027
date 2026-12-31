import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

/**
 * Reusable CSS 3D tilt plate with layered depth slots:
 *   - data-depth-bg    -> translateZ(0px)
 *   - data-depth-frame -> translateZ(18px)
 *   - data-depth-front -> translateZ(32px)
 *
 * Strictly active on fine-pointer desktop devices with motion enabled.
 * Zero rounded corners; uses grounded warm offset paper shadow + subtle parchment sheen.
 */
export default function TiltPlate({
  children,
  className = '',
  innerClassName = '',
  maxTilt = 6,
  dark = false,
  ...rest
}) {
  const outerRef = useRef(null)
  const innerRef = useRef(null)
  const shadowRef = useRef(null)
  const sheenRef = useRef(null)

  useEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    const shadow = shadowRef.current
    const sheen = sheenRef.current
    if (!outer || !inner) return

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!pointerQuery.matches || motionQuery.matches) return

    const rotX = gsap.quickTo(inner, 'rotationX', { duration: 0.45, ease: 'power3.out' })
    const rotY = gsap.quickTo(inner, 'rotationY', { duration: 0.45, ease: 'power3.out' })
    const shX = shadow ? gsap.quickTo(shadow, 'x', { duration: 0.45, ease: 'power3.out' }) : null
    const shY = shadow ? gsap.quickTo(shadow, 'y', { duration: 0.45, ease: 'power3.out' }) : null
    const shOp = shadow ? gsap.quickTo(shadow, 'opacity', { duration: 0.35, ease: 'power2.out' }) : null
    const sheenOp = sheen ? gsap.quickTo(sheen, 'opacity', { duration: 0.3, ease: 'power2.out' }) : null

    const onMove = (e) => {
      const rect = outer.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const px = (e.clientX - rect.left) / rect.width // 0..1
      const py = (e.clientY - rect.top) / rect.height // 0..1
      const nx = px - 0.5 // -0.5..0.5
      const ny = py - 0.5

      rotY(nx * maxTilt * 2)
      rotX(-ny * maxTilt * 2)

      if (shX && shY && shOp) {
        shX(-nx * 14)
        shY(-ny * 14 + 8)
        shOp(dark ? 0.55 : 0.38)
      }

      if (sheen && sheenOp) {
        sheen.style.background = `radial-gradient(280px circle at ${(px * 100).toFixed(1)}% ${(
          py * 100
        ).toFixed(1)}%, rgba(247, 243, 235, ${dark ? 0.12 : 0.18}) 0%, transparent 72%)`
        sheenOp(1)
      }
    }

    const onLeave = () => {
      rotX(0)
      rotY(0)
      if (shX && shY && shOp) {
        shX(0)
        shY(0)
        shOp(0)
      }
      if (sheenOp) sheenOp(0)
    }

    outer.addEventListener('pointermove', onMove, { passive: true })
    outer.addEventListener('pointerleave', onLeave)
    return () => {
      outer.removeEventListener('pointermove', onMove)
      outer.removeEventListener('pointerleave', onLeave)
      gsap.set(inner, { clearProps: 'transform' })
      if (shadow) gsap.set(shadow, { clearProps: 'transform,opacity' })
      if (sheen) gsap.set(sheen, { clearProps: 'opacity,background' })
    }
  }, [maxTilt, dark])

  return (
    <div ref={outerRef} className={`tilt-plate-root ${className}`} {...rest}>
      <div
        ref={shadowRef}
        aria-hidden="true"
        className={`tilt-plate-shadow ${dark ? 'is-dark' : ''}`}
      />
      <div ref={innerRef} className={`tilt-plate-inner ${innerClassName}`}>
        {children}
        <div ref={sheenRef} aria-hidden="true" className="tilt-plate-sheen" />
      </div>
    </div>
  )
}
