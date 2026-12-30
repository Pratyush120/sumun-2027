import { useRef, useState } from 'react'
import { useLenis } from 'lenis/react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { chapters } from './content'
import { applySunsetProgress } from './SunsetAtmosphere'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const FRAME = 1 / 24 // The supplied master is 24 fps with one keyframe per frame.
const clamp = gsap.utils.clamp(0, 1)

export function useJourney(container, reduced, preferStill = false) {
  const lenis = useLenis()
  const stage = useRef(null)
  const video = useRef(null)
  const ring = useRef(null)
  const atmosphere = useRef(null)
  const trigger = useRef(null)
  const [active, setActive] = useState(0)
  const [failed, setFailed] = useState(false)
  const useStill = reduced || preferStill || failed

  useGSAP(() => {
    if (!lenis) return
    const media = useStill ? null : video.current
    let lastTime = 0
    let target = 0
    let duration = 0
    let lastChapter = -1

    function update({ progress }) {
      target = clamp(progress)
      if (ring.current) {
        ring.current.style.strokeDashoffset = String(1 - target)
      }
      applySunsetProgress(atmosphere.current, target)
      const index = Math.min(Math.floor(target * chapters.length), chapters.length - 1)
      if (stage.current && !reduced) {
        // Gentle local parallax drift inside each chapter's quarter of the scroll track.
        const segStart = index / chapters.length
        const segProgress = clamp((target - segStart) * chapters.length)
        const centered = segProgress - 0.5
        stage.current.style.setProperty('--headline-drift', `${(-centered * 18).toFixed(2)}px`)
        stage.current.style.setProperty('--numeral-drift', `${(centered * 28).toFixed(2)}px`)
      } else if (stage.current) {
        stage.current.style.setProperty('--headline-drift', '0px')
        stage.current.style.setProperty('--numeral-drift', '0px')
      }
      if (index !== lastChapter) {
        lastChapter = index
        setActive(index)
      }
    }

    function metadata() {
      if (media && Number.isFinite(media.duration)) {
        duration = Math.max(0, media.duration - FRAME)
      }
    }
    if (media?.readyState >= 1) metadata()
    media?.addEventListener('loadedmetadata', metadata)

    const scene = ScrollTrigger.create({
      trigger: container.current,
      pin: stage.current,
      start: 'top top',
      end: () => '+=' + window.innerHeight * 4,
      invalidateOnRefresh: true,
      onUpdate: update,
      onRefresh: update,
    })
    trigger.current = scene
    update(scene)
    lenis.resize()
    lenis.on('scroll', ScrollTrigger.update)

    function tick(t, delta) {
      lenis.raf(t * 1000)
      if (useStill || !duration || !media || media.error) return
      // Smooth abrupt scrollbar jumps without queueing seeks faster than decoding.
      const desired = target * duration
      const blend = 1 - Math.exp(-delta / 52)
      lastTime += (desired - lastTime) * blend
      if (Math.abs(desired - lastTime) < FRAME / 2) lastTime = desired
      const time = Math.min(duration, Math.round(lastTime / FRAME) * FRAME)
      if (!media.seeking && Math.abs(media.currentTime - time) > FRAME / 2) {
        media.currentTime = time
      }
    }

    gsap.ticker.lagSmoothing(0)
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.off('scroll', ScrollTrigger.update)
      media?.removeEventListener('loadedmetadata', metadata)
      trigger.current = null
      scene.kill()
    }
  }, { scope: container, dependencies: [lenis, reduced, useStill], revertOnUpdate: true })

  function goTo(index) {
    const scene = trigger.current
    if (!scene || !lenis) return
    // Land on a clear frame in each quarter, away from the edited dissolves.
    if (lenis.isStopped) lenis.start() // A drawer link can run before React closes the dialog.
    const position = scene.start + index / (chapters.length - 1) * (scene.end - scene.start)
    lenis.scrollTo(position, {
      immediate: reduced, duration: 1.25, force: true,
      easing: t => 0.5 - Math.cos(Math.PI * t) / 2,
    })
  }

  return { active, stage, video, ring, atmosphere, goTo, lenis, useStill, onVideoError: () => setFailed(true) }
}
