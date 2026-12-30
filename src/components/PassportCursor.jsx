import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const SECTION_STAMPS = {
  hero: 'ARRIVAL · IX',
  about: 'CHRONICLE · 27',
  message: 'DISPATCH · SG',
  testimonials: 'PRESS · 09',
  committees: 'CHAMBER · OK',
  'executive-board': 'BOARD · IX',
  secretariat: 'OFFICE · IX',
  sponsors: 'PATRON · 27',
  gallery: 'PLATE · ARCH',
  faq: 'CHARTER · OK',
  contact: 'CLEARED · 2027',
}

const DARK_SECTIONS = new Set(['hero', 'contact'])
const TRAIL_POOL_SIZE = 14
const STAMP_POOL_SIZE = 4

function detectSection(target) {
  if (target instanceof Element) {
    const sec = target.closest('section[id], footer[id]')
    if (sec && SECTION_STAMPS[sec.id]) return sec.id
  }
  const probeY = window.innerHeight * 0.4
  for (const id of Object.keys(SECTION_STAMPS)) {
    const el = document.getElementById(id)
    if (!el) continue
    const r = el.getBoundingClientRect()
    if (r.top <= probeY && r.bottom >= probeY) return id
  }
  return 'hero'
}

function resolveActionLabel(el) {
  if (!el) return ''
  const custom = el.getAttribute('data-cursor')
  if (custom) return custom.toUpperCase()
  if (el.tagName === 'A' && el.getAttribute('href')?.startsWith('tel:')) return 'CALL'
  if (el.getAttribute('type') === 'submit') return 'SIGN'
  return 'GO'
}

/**
 * Vintage Diplomatic Passport (Laissez-Passer) Cursor
 * - Strictly mounts on fine-pointer desktops (min-width: 1024px) with motion enabled
 * - Pinpoint 7px diamond nib at exact (x, y) coordinates
 * - Lagged 30x42px oxblood leather booklet with velocity 3D banking & foil sheen
 * - Fixed 14-node ring-buffer dotted atlas flight-route trail
 * - 3D cover-flip opening to aged cotton visa page on interactive hover
 * - Section-aware SVG rubber visa stamps dropped on click (max 4 pooled)
 * - Magnetic pull on [data-magnetic] controls (±6px)
 */
export default function PassportCursor() {
  const [enabled, setEnabled] = useState(false)
  const nibRef = useRef(null)
  const bookletWrapRef = useRef(null)
  const bookletInnerRef = useRef(null)
  const coverRef = useRef(null)
  const sheenRef = useRef(null)
  const stampLabelRef = useRef(null)
  const trailPoolRef = useRef(null)
  const stampPoolRef = useRef(null)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setEnabled(mq.matches && !motion.matches)
    sync()
    mq.addEventListener('change', sync)
    motion.addEventListener('change', sync)
    return () => {
      mq.removeEventListener('change', sync)
      motion.removeEventListener('change', sync)
    }
  }, [])

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('passport-cursor-active')
      return
    }

    const nib = nibRef.current
    const wrap = bookletWrapRef.current
    const inner = bookletInnerRef.current
    const cover = coverRef.current
    const sheen = sheenRef.current
    const stampLabel = stampLabelRef.current
    const trailLayer = trailPoolRef.current
    const stampLayer = stampPoolRef.current
    if (!nib || !wrap || !inner || !cover || !sheen || !stampLabel || !trailLayer || !stampLayer) return

    document.documentElement.classList.add('passport-cursor-active')

    // Build fixed-size 14-node atlas trail pool (zero runtime DOM allocation)
    const trailNodes = Array.from({ length: TRAIL_POOL_SIZE }, () => {
      const el = document.createElement('span')
      el.className = 'passport-trail-dash'
      el.style.opacity = '0'
      trailLayer.appendChild(el)
      return el
    })
    let trailIdx = 0

    // Build reusable pool of up to 4 SVG rubber visa stamps
    const stampNodes = Array.from({ length: STAMP_POOL_SIZE }, () => {
      const el = document.createElement('div')
      el.className = 'passport-visa-stamp'
      el.style.opacity = '0'
      el.innerHTML =
        '<div class="passport-visa-stamp-inner"><span class="passport-visa-text"></span></div>'
      stampLayer.appendChild(el)
      return el
    })
    let stampIdx = 0

    // Smooth quickTo follow for booklet (offset +16, +18 behind exact tip)
    const wrapX = gsap.quickTo(wrap, 'x', { duration: 0.28, ease: 'power3.out' })
    const wrapY = gsap.quickTo(wrap, 'y', { duration: 0.28, ease: 'power3.out' })
    const bankZ = gsap.quickTo(inner, 'rotationZ', { duration: 0.26, ease: 'power3.out' })
    const pitchX = gsap.quickTo(inner, 'rotationX', { duration: 0.26, ease: 'power3.out' })
    const pitchY = gsap.quickTo(inner, 'rotationY', { duration: 0.26, ease: 'power3.out' })
    const scaleTo = gsap.quickTo(inner, 'scale', { duration: 0.26, ease: 'power3.out' })

    gsap.set(nib, { xPercent: -50, yPercent: -50, opacity: 0 })
    gsap.set(wrap, { opacity: 0 })
    gsap.set(inner, { rotationZ: -4, rotationX: 0, rotationY: 0, scale: 1 })

    let pointerX = 0
    let pointerY = 0
    let prevX = 0
    let prevY = 0
    let lastEmitX = 0
    let lastEmitY = 0
    let hasMoved = false
    let isDark = true
    let currentHoverMode = 'default' // 'default' | 'open' | 'read'
    let activeMag = null
    let magX = null
    let magY = null
    let rafId = 0
    let settleTimer = null

    const syncTheme = (dark) => {
      if (dark === isDark) return
      isDark = dark
      inner.dataset.dark = dark ? 'true' : 'false'
      nib.dataset.dark = dark ? 'true' : 'false'
    }
    syncTheme(true)

    const releaseMagnetic = () => {
      if (activeMag) {
        gsap.to(activeMag, {
          x: 0,
          y: 0,
          duration: 0.55,
          ease: 'elastic.out(1, 0.55)',
          overwrite: 'auto',
        })
        activeMag = null
        magX = null
        magY = null
      }
    }

    const setHoverState = (mode, labelText) => {
      if (labelText && stampLabel.textContent !== labelText) {
        stampLabel.textContent = labelText
      }
      if (mode === currentHoverMode) return
      currentHoverMode = mode

      if (mode === 'open') {
        gsap.to(cover, {
          rotationY: -150,
          duration: 0.38,
          ease: 'power3.out',
          overwrite: 'auto',
        })
        gsap.to(inner, {
          rotationZ: 0,
          rotationX: 0,
          rotationY: 0,
          scale: 1.18,
          duration: 0.32,
          ease: 'power3.out',
          overwrite: 'auto',
        })
        gsap.to(wrap, { opacity: 1, duration: 0.2 })
      } else if (mode === 'read') {
        gsap.to(cover, {
          rotationY: 0,
          duration: 0.32,
          ease: 'power2.out',
          overwrite: 'auto',
        })
        gsap.to(inner, {
          rotationZ: -4,
          rotationX: 0,
          rotationY: 0,
          scale: 0.92,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto',
        })
        gsap.to(wrap, { opacity: 0.55, duration: 0.25 })
      } else {
        gsap.to(cover, {
          rotationY: 0,
          duration: 0.32,
          ease: 'power2.out',
          overwrite: 'auto',
        })
        gsap.to(wrap, { opacity: 1, duration: 0.22 })
        scaleTo(1)
        bankZ(-4)
      }
    }

    // Lightweight RAF velocity banking + foil sheen loop
    const tick = () => {
      if (hasMoved) {
        const vx = pointerX - prevX
        const vy = pointerY - prevY
        prevX = pointerX
        prevY = pointerY

        if (currentHoverMode === 'default') {
          const speed = Math.hypot(vx, vy)
          const targetZ = gsap.utils.clamp(-18, 18, -4 + vx * 0.6)
          const targetRX = gsap.utils.clamp(-20, 20, -vy * 0.55)
          const targetRY = gsap.utils.clamp(-20, 20, vx * 0.55)
          const targetScale = 1 + Math.min(0.06, speed * 0.0022)

          bankZ(targetZ)
          pitchX(targetRX)
          pitchY(targetRY)
          scaleTo(targetScale)

          // Dynamic diagonal gold-white foil sheen tied to velocity
          const sheenShift = gsap.utils.clamp(-65, 65, vx * 2.2)
          const sheenOp = Math.min(0.95, 0.14 + speed * 0.018)
          sheen.style.transform = `translateX(${sheenShift.toFixed(1)}%)`
          sheen.style.opacity = sheenOp.toFixed(2)
        }
      }
      rafId = window.requestAnimationFrame(tick)
    }
    rafId = window.requestAnimationFrame(tick)

    const emitTrailDash = (x, y, dx, dy) => {
      const node = trailNodes[trailIdx % TRAIL_POOL_SIZE]
      trailIdx++
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI
      node.style.backgroundColor = isDark ? '#D8B36A' : '#1B2E4B'
      gsap.killTweensOf(node)
      gsap.set(node, {
        x,
        y,
        xPercent: -50,
        yPercent: -50,
        rotation: angle,
        opacity: 0.55,
      })
      gsap.to(node, {
        opacity: 0,
        duration: 0.42,
        ease: 'power2.out',
      })
    }

    const onMove = (e) => {
      const { clientX: x, clientY: y, target } = e
      pointerX = x
      pointerY = y

      if (!hasMoved) {
        hasMoved = true
        prevX = x
        prevY = y
        lastEmitX = x
        lastEmitY = y
        gsap.set(wrap, { x: x + 16, y: y + 18 })
        gsap.to([nib, wrap], { opacity: 1, duration: 0.2 })
      }

      gsap.set(nib, { x, y })
      wrapX(x + 16)
      wrapY(y + 18)

      // Hide custom cursor cleanly inside inputs/textareas/selects
      const isField =
        target instanceof Element &&
        target.closest('input, textarea, select, [contenteditable="true"], a[data-native-cursor]')
      if (isField) {
        gsap.to([nib, wrap], { opacity: 0, duration: 0.14 })
        releaseMagnetic()
        return
      }
      gsap.to(nib, { opacity: 1, duration: 0.12 })

      // Detect active section for adaptive dark/light ink
      const sectionId = detectSection(target)
      syncTheme(DARK_SECTIONS.has(sectionId))

      // Dotted atlas flight-route trail when travel >= 18px & speed above drift threshold
      const dx = x - lastEmitX
      const dy = y - lastEmitY
      const dist = Math.hypot(dx, dy)
      if (dist >= 18 && currentHoverMode !== 'read') {
        emitTrailDash(x, y, dx, dy)
        lastEmitX = x
        lastEmitY = y
      }

      // Contextual hover state (3D cover-flip on interactive targets, subtle tuck on READ)
      const cursorEl = target instanceof Element ? target.closest('[data-cursor]') : null
      const interactiveEl =
        target instanceof Element
          ? target.closest('a, button, [role="button"], [role="tab"], [data-cursor]')
          : null

      if (cursorEl?.getAttribute('data-cursor') === 'READ' && !target.closest('a, button')) {
        setHoverState('read', '')
      } else if (interactiveEl) {
        const action = resolveActionLabel(cursorEl || interactiveEl)
        setHoverState('open', action)
      } else {
        setHoverState('default', '')
      }

      // Magnetic Pull on [data-magnetic] (±6px)
      const magEl = target instanceof Element ? target.closest('[data-magnetic]') : null
      if (magEl !== activeMag) {
        releaseMagnetic()
        if (magEl) {
          activeMag = magEl
          magX = gsap.quickTo(magEl, 'x', { duration: 0.32, ease: 'power3.out' })
          magY = gsap.quickTo(magEl, 'y', { duration: 0.32, ease: 'power3.out' })
        }
      }
      if (activeMag && magX && magY) {
        const rect = activeMag.getBoundingClientRect()
        const nx = (x - (rect.left + rect.width / 2)) / (rect.width / 2 || 1)
        const ny = (y - (rect.top + rect.height / 2)) / (rect.height / 2 || 1)
        magX(gsap.utils.clamp(-6, 6, nx * 6))
        magY(gsap.utils.clamp(-6, 6, ny * 6))
      }

      clearTimeout(settleTimer)
      settleTimer = window.setTimeout(() => {
        if (currentHoverMode === 'default') {
          sheen.style.opacity = '0.14'
        }
      }, 160)
    }

    const onPointerDown = (e) => {
      const target = e.target
      if (
        target instanceof Element &&
        target.closest('input, textarea, select, [contenteditable="true"]')
      ) {
        return
      }

      // Tactile press dip on passport
      gsap.fromTo(
        inner,
        { scale: 0.86 },
        {
          scale: currentHoverMode === 'open' ? 1.18 : 1,
          duration: 0.28,
          ease: 'back.out(2.2)',
          overwrite: 'auto',
        }
      )

      // Section-aware SVG rubber visa stamp at (x, y)
      const sectionId = detectSection(target)
      const darkSurface = DARK_SECTIONS.has(sectionId)
      const text = SECTION_STAMPS[sectionId] || 'SUMUN · 27'
      const stampEl = stampNodes[stampIdx % STAMP_POOL_SIZE]
      stampIdx++

      const textEl = stampEl.querySelector('.passport-visa-text')
      if (textEl) textEl.textContent = text
      stampEl.dataset.dark = darkSurface ? 'true' : 'false'

      const rot = -14 + Math.random() * 26 // -14deg to +12deg
      gsap.killTweensOf(stampEl)
      gsap.set(stampEl, {
        x: e.clientX,
        y: e.clientY,
        xPercent: -50,
        yPercent: -50,
        rotation: rot,
        scale: 1.45,
        opacity: 0,
      })

      gsap
        .timeline()
        .to(stampEl, { scale: 1, opacity: 0.88, duration: 0.14, ease: 'power3.out' })
        .to(stampEl, { opacity: 0, duration: 1.1, ease: 'power2.in' }, '+=0.14')
    }

    const onLeaveWindow = () => {
      gsap.to([nib, wrap], { opacity: 0, duration: 0.2 })
      releaseMagnetic()
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.addEventListener('mouseleave', onLeaveWindow)

    return () => {
      document.documentElement.classList.remove('passport-cursor-active')
      window.cancelAnimationFrame(rafId)
      clearTimeout(settleTimer)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('mouseleave', onLeaveWindow)
      releaseMagnetic()
      trailLayer.innerHTML = ''
      stampLayer.innerHTML = ''
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[999]" aria-hidden="true">
      {/* Pooled Dotted Atlas Flight-Route Trail */}
      <div ref={trailPoolRef} className="pointer-events-none fixed inset-0" />

      {/* Pooled Section-Aware Rubber Visa Stamps */}
      <div ref={stampPoolRef} className="pointer-events-none fixed inset-0" />

      {/* Pinpoint 7px Diamond Nib at exact (x, y) */}
      <div ref={nibRef} data-dark="true" className="passport-nib" />

      {/* Lagged Mini Diplomatic Passport Booklet (30×42px closed) */}
      <div ref={bookletWrapRef} className="passport-booklet-wrap">
        <div ref={bookletInnerRef} data-dark="true" className="passport-booklet-inner">
          {/* Inner Aged Cotton Visa Spread (revealed when cover flips open) */}
          <div className="passport-visa-page">
            <div className="passport-visa-border">
              <span className="passport-visa-micro">VISA</span>
              <span ref={stampLabelRef} className="passport-visa-action">
                GO
              </span>
              <span className="passport-visa-lines" />
            </div>
          </div>

          {/* Oxblood Leather Front Cover (hinges -150deg around left spine) */}
          <div ref={coverRef} className="passport-cover">
            <span className="passport-spine" />
            <div className="passport-cover-frame">
              <span className="passport-cover-title">
                SUMUN
                <br />
                &rsquo;27
              </span>
              <svg viewBox="0 0 24 24" className="passport-crest" fill="none" stroke="currentColor" strokeWidth="1.2">
                <circle cx="12" cy="12" r="7" />
                <ellipse cx="12" cy="12" rx="3.5" ry="7" />
                <path d="M5 12h14M12 5v14" />
              </svg>
              <span className="passport-epass" />
            </div>
            {/* Dynamic diagonal gold-white foil sheen sweep */}
            <div ref={sheenRef} className="passport-foil-sheen" />
          </div>
        </div>
      </div>
    </div>
  )
}
