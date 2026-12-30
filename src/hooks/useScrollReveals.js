import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)
ScrollTrigger.config({ ignoreMobileResize: true })

/**
 * Multi-plane editorial scroll reveals & 3D depth choreography for Sections 2–11:
 *  - [data-reveal="heading"]: masked headline rise
 *  - [data-reveal="rule"]: 1px hairline left-to-right draw
 *  - [data-reveal="fade"]: gentle upward editorial fade
 *  - [data-reveal="stagger-group"] > [data-reveal="card"]: staggered card arrival
 *  - .section-numeral / .folio-rail / [data-watermark]: slow background depth marks
 *  - .photo-window > img: counter-parallax recessed depth window (yPercent -8 -> 8, scale 1.12 -> 1.0)
 *  - .letterhead-hinge: 3D hinged desk unfold (rotateX -12deg -> 0deg, y 40 -> 0)
 *  - .stamp-seal: subtle counter-parallax float (y 12 -> -12)
 *  - [data-gallery-plate]: desktop split-speed gallery columns (-35 / -85 / -20)
 */
export function useScrollReveals(scopeRef, reduced) {
  useGSAP(
    () => {
      if (!scopeRef.current || reduced) return

      const mm = gsap.matchMedia()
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

        // Explicit [data-parallax] elements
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

        // Slow background depth marks: Roman numerals, vertical margin folios & footer watermark
        gsap.utils.toArray('.section-numeral').forEach((el) => {
          if (el.hasAttribute('data-parallax')) return
          gsap.fromTo(
            el,
            { yPercent: -14 },
            {
              yPercent: 14,
              ease: 'none',
              scrollTrigger: {
                trigger: el.parentElement || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          )
        })

        gsap.utils.toArray('.folio-rail').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -18 },
            {
              yPercent: 22,
              ease: 'none',
              scrollTrigger: {
                trigger: el.parentElement || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          )
        })

        gsap.utils.toArray('[data-watermark]').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: 18 },
            {
              yPercent: -10,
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

        // Counter-parallax recessed photo windows (runs cleanly on desktop & mobile)
        gsap.utils.toArray('.photo-window img').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -8, scale: 1.12 },
            {
              yPercent: 8,
              scale: 1.0,
              ease: 'none',
              scrollTrigger: {
                trigger: img.parentElement || img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          )
        })

        // Hinged 3D letterhead unfold (#message)
        gsap.utils.toArray('.letterhead-hinge').forEach((card) => {
          gsap.fromTo(
            card,
            { rotateX: -12, y: 40 },
            {
              rotateX: 0,
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: 'top 38%',
                scrub: 0.6,
              },
            }
          )
        })

        // Embossed wax-seal counter-shift (.stamp-seal)
        gsap.utils.toArray('.stamp-seal').forEach((seal) => {
          gsap.fromTo(
            seal,
            { y: 12 },
            {
              y: -12,
              ease: 'none',
              scrollTrigger: {
                trigger: seal.parentElement || seal,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          )
        })

        // Desktop-only split-speed gallery columns (-35px, -85px, -20px)
        mm.add('(min-width: 1024px)', () => {
          const colSpeeds = [-35, -85, -20]
          gsap.utils.toArray('[data-gallery-col]').forEach((col) => {
            const idx = Number(col.getAttribute('data-gallery-col')) || 0
            const shift = colSpeeds[idx % 3]
            gsap.fromTo(
              col,
              { y: -shift * 0.45 },
              {
                y: shift * 0.55,
                ease: 'none',
                scrollTrigger: {
                  trigger: col.parentElement || col,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              }
            )
          })
        })
      }, scopeRef)

      return () => {
        mm.revert()
        ctx.revert()
      }
    },
    { scope: scopeRef, dependencies: [reduced] }
  )
}
