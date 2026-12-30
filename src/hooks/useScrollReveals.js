import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Shared smooth editorial scroll reveals for Sections 2–11:
 *  - [data-reveal="heading"]: masked headline rise
 *  - [data-reveal="rule"]: 1px hairline left-to-right draw
 *  - [data-reveal="fade"]: gentle upward editorial fade
 *  - [data-reveal="stagger-group"] > [data-reveal="card"]: staggered card arrival
 *  - [data-parallax]: gentle vertical scroll parallax
 */
export function useScrollReveals(scopeRef, reduced) {
  useGSAP(
    () => {
      if (!scopeRef.current || reduced) return

      const ctx = gsap.context(() => {
        // Masked headline / block rise
        gsap.utils.toArray('[data-reveal="heading"]').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: 22, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
            }
          )
        })

        // 1px hairline left-to-right draw
        gsap.utils.toArray('[data-reveal="rule"]').forEach((el) => {
          gsap.fromTo(
            el,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.95,
              ease: 'power2.inOut',
              transformOrigin: 'left center',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
            }
          )
        })

        // Gentle fade up
        gsap.utils.toArray('[data-reveal="fade"]').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
            }
          )
        })

        // Staggered cards inside groups
        gsap.utils.toArray('[data-reveal="stagger-group"]').forEach((group) => {
          const cards = group.querySelectorAll('[data-reveal="card"]')
          if (!cards.length) return
          gsap.fromTo(
            cards,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: group,
                start: 'top 85%',
                once: true,
              },
            }
          )
        })

        // Gentle parallax for archival photography & decorative numerals
        gsap.utils.toArray('[data-parallax]').forEach((el) => {
          const speed = Number(el.getAttribute('data-parallax')) || -28
          gsap.fromTo(
            el,
            { y: -speed * 0.5 },
            {
              y: speed * 0.5,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          )
        })
      }, scopeRef)

      return () => ctx.revert()
    },
    { scope: scopeRef, dependencies: [reduced] }
  )
}
