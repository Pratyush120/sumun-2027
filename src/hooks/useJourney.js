import { useCallback, useEffect, useRef, useState } from 'react'
import { useLenis } from 'lenis/react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { heroChapters, sectionIndex } from '../data/sumunData'
import { applySunsetProgress } from '../components/SunsetAtmosphere'

gsap.registerPlugin(ScrollTrigger, useGSAP)
ScrollTrigger.config({ ignoreMobileResize: true })

const FRAME = 1 / 24
const clamp = gsap.utils.clamp(0, 1)

/**
 * Coordinates the single RAF loop syncing Lenis + GSAP ScrollTrigger,
 * the pinned 400vh Hero sunset/video/still scrubber, active chapter,
 * active section tracking, and navbar surface theme ('hero' | 'paper' | 'dark').
 */
export function useJourney(heroTrackRef, reduced, isMobile) {
  const lenis = useLenis()
  const stageRef = useRef(null)
  const videoRef = useRef(null)
  const ringRef = useRef(null)
  const atmosphereRef = useRef(null)
  const triggerRef = useRef(null)
  const [activeChapter, setActiveChapter] = useState(0)
  const [activeSection, setActiveSection] = useState('hero')
  const [navTheme, setNavTheme] = useState('hero')
  const [videoFailed, setVideoFailed] = useState(false)

  // Always keep SunsetAtmosphere, chapter transitions & EDITION IX ring active on mobile!
  // For media: use verified frame stills on reduced-motion or video error; on mobile touch devices
  // attempt to prime the inline video on first touch while gracefully falling back if unsupported.
  const useStill = reduced || videoFailed || isMobile

  // Prime video on first user touch if rendered on touch devices
  useEffect(() => {
    const media = videoRef.current
    if (!media || useStill) return
    let primed = false
    const primeVideo = () => {
      if (primed) return
      primed = true
      const p = media.play()
      if (p && typeof p.then === 'function') {
        p.then(() => {
          media.pause()
        }).catch(() => {
          // Safe silent catch — browser blocked autoplay
        })
      }
    }
    window.addEventListener('touchstart', primeVideo, { passive: true, once: true })
    return () => window.removeEventListener('touchstart', primeVideo)
  }, [useStill])

  // Single unified Lenis <-> GSAP ticker RAF loop
  useEffect(() => {
    if (!lenis) return
    const handleScroll = () => ScrollTrigger.update()
    lenis.on('scroll', handleScroll)

    const tick = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.lagSmoothing(0)
    gsap.ticker.add(tick)
    lenis.resize()

    return () => {
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.off('scroll', handleScroll)
    }
  }, [lenis])

  // Pinned Hero ScrollTrigger (works on desktop AND mobile with scrub & ignoreMobileResize)
  useGSAP(
    () => {
      const track = heroTrackRef.current
      const stage = stageRef.current
      if (!track || !stage) return

      const media = useStill ? null : videoRef.current
      let target = 0
      let lastTime = 0
      let duration = 0
      let lastChapter = -1

      function syncVisuals(rawProgress) {
        target = clamp(rawProgress)
        if (ringRef.current) {
          ringRef.current.style.strokeDashoffset = String(1 - target)
        }
        // Keep sunset atmosphere running on both mobile and desktop
        applySunsetProgress(atmosphereRef.current, target)

        // Drive Plane 0 scroll-dolly zoom (1.07 -> 1.15), rail progress & compass reticle rotation (0 -> 360deg)
        if (!reduced) {
          const dollyScale = 1.07 + target * 0.08
          stage.style.setProperty('--hero-dolly-scale', dollyScale.toFixed(4))
          stage.style.setProperty('--hero-dial-rot', `${(target * 360).toFixed(2)}deg`)
        } else {
          stage.style.setProperty('--hero-dolly-scale', '1.07')
          stage.style.setProperty('--hero-dial-rot', '0deg')
        }
        stage.style.setProperty('--hero-progress', target.toFixed(4))

        const index = Math.min(Math.floor(target * heroChapters.length), heroChapters.length - 1)
        if (!reduced) {
          const segStart = index / heroChapters.length
          const segProgress = clamp((target - segStart) * heroChapters.length)
          const centered = segProgress - 0.5
          stage.style.setProperty('--headline-drift', `${(-centered * 18).toFixed(2)}px`)
          stage.style.setProperty('--numeral-drift', `${(centered * 28).toFixed(2)}px`)
        } else {
          stage.style.setProperty('--headline-drift', '0px')
          stage.style.setProperty('--numeral-drift', '0px')
        }

        if (index !== lastChapter) {
          lastChapter = index
          setActiveChapter(index)
        }
      }

      const handleMetadata = () => {
        if (media && Number.isFinite(media.duration)) {
          duration = Math.max(0, media.duration - FRAME)
        }
      }
      if (media?.readyState >= 1) handleMetadata()
      media?.addEventListener('loadedmetadata', handleMetadata)

      const scene = ScrollTrigger.create({
        trigger: track,
        pin: stage,
        pinSpacing: true,
        start: 'top top',
        end: () => '+=' + Math.round(window.innerHeight * 3.15),
        scrub: 0.4,
        invalidateOnRefresh: true,
        onUpdate: (self) => syncVisuals(self.progress),
        onRefresh: (self) => syncVisuals(self.progress),
      })
      triggerRef.current = scene
      syncVisuals(scene.progress)

      let cancelled = false
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (!cancelled) ScrollTrigger.refresh()
        })
      }

      const scrubVideo = (_, delta) => {
        if (useStill || !duration || !media || media.error) return
        const desired = target * duration
        const blend = 1 - Math.exp(-delta / 56)
        lastTime += (desired - lastTime) * blend
        if (Math.abs(desired - lastTime) < FRAME / 2) lastTime = desired
        const nextTime = Math.min(duration, Math.round(lastTime / FRAME) * FRAME)
        if (!media.seeking && Math.abs(media.currentTime - nextTime) > FRAME / 2) {
          media.currentTime = nextTime
        }
      }
      gsap.ticker.add(scrubVideo)

      return () => {
        cancelled = true
        gsap.ticker.remove(scrubVideo)
        media?.removeEventListener('loadedmetadata', handleMetadata)
        triggerRef.current = null
        scene.kill()
      }
    },
    { scope: heroTrackRef, dependencies: [reduced, useStill], revertOnUpdate: true }
  )

  // Track active section & adaptive Navbar surface theme using exact viewport rects
  useEffect(() => {
    const updateNavAndSection = () => {
      const aboutEl = document.getElementById('about')
      const contactEl = document.getElementById('contact')
      const navCutoff = 84

      if (aboutEl && aboutEl.getBoundingClientRect().top > navCutoff) {
        setNavTheme('hero')
        setActiveSection('hero')
        return
      }

      if (contactEl && contactEl.getBoundingClientRect().top <= navCutoff) {
        setNavTheme('dark')
      } else {
        setNavTheme('paper')
      }

      const probeLine = window.innerHeight * 0.3
      let current = 'about'
      for (const { id } of sectionIndex) {
        if (id === 'hero') continue
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= probeLine) {
          current = id
        }
      }
      setActiveSection(current)
    }

    updateNavAndSection()
    window.addEventListener('scroll', updateNavAndSection, { passive: true })
    window.addEventListener('resize', updateNavAndSection, { passive: true })
    lenis?.on('scroll', updateNavAndSection)
    return () => {
      window.removeEventListener('scroll', updateNavAndSection)
      window.removeEventListener('resize', updateNavAndSection)
      lenis?.off('scroll', updateNavAndSection)
    }
  }, [lenis])

  const goToChapter = useCallback(
    (index) => {
      const scene = triggerRef.current
      if (!scene) return
      const clampedIdx = Math.max(0, Math.min(heroChapters.length - 1, index))
      const fraction = clampedIdx === heroChapters.length - 1 ? 0.96 : clampedIdx / heroChapters.length + 0.04
      const position = scene.start + fraction * (scene.end - scene.start)
      if (lenis) {
        if (lenis.isStopped) lenis.start()
        lenis.scrollTo(position, {
          immediate: reduced,
          duration: 1.15,
          force: true,
          easing: (t) => 0.5 - Math.cos(Math.PI * t) / 2,
        })
      } else {
        window.scrollTo({ top: position, behavior: reduced ? 'auto' : 'smooth' })
      }
    },
    [lenis, reduced]
  )

  const scrollToTarget = useCallback(
    (target) => {
      if (target === '#hero' || target === 'hero') {
        goToChapter(0)
        return
      }
      const selector = target.startsWith('#') ? target : `#${target}`
      const el = document.querySelector(selector)
      if (!el) return
      if (lenis) {
        if (lenis.isStopped) lenis.start()
        lenis.scrollTo(el, {
          offset: -68,
          immediate: reduced,
          duration: 1.05,
          force: true,
        })
      } else {
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
      }
    },
    [lenis, reduced, goToChapter]
  )

  return {
    activeChapter,
    activeSection,
    navTheme,
    stageRef,
    videoRef,
    ringRef,
    atmosphereRef,
    useStill,
    onVideoError: () => setVideoFailed(true),
    goToChapter,
    scrollToTarget,
    lenis,
  }
}
