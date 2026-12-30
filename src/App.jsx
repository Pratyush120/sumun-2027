import { useEffect, useRef, useState } from 'react'
import { useJourney } from './hooks/useJourney'
import { useScrollReveals } from './hooks/useScrollReveals'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import MessageSection from './components/MessageSection'
import TestimonialsSection from './components/TestimonialsSection'
import CommitteesSection from './components/CommitteesSection'
import ExecutiveBoardSection from './components/ExecutiveBoardSection'
import SecretariatSection from './components/SecretariatSection'
import SponsorsSection from './components/SponsorsSection'
import GallerySection from './components/GallerySection'
import FaqSection from './components/FaqSection'
import ContactFooterSection from './components/ContactFooterSection'
import RegistrationDrawer from './components/RegistrationDrawer'

export default function App({ reduced, isMobile }) {
  const heroTrackRef = useRef(null)
  const editorialRef = useRef(null)
  const [loading, setLoading] = useState(!reduced)
  const [registerOpen, setRegisterOpen] = useState(false)

  const {
    activeChapter,
    activeSection,
    navTheme,
    stageRef,
    videoRef,
    ringRef,
    atmosphereRef,
    useStill,
    onVideoError,
    goToChapter,
    scrollToTarget,
    lenis,
  } = useJourney(heroTrackRef, reduced, isMobile)

  useScrollReveals(editorialRef, reduced)

  const showPreloader = loading && !reduced

  // Ensure reduced-motion never leaves preloader stuck
  useEffect(() => {
    if (reduced && loading) setLoading(false)
  }, [reduced, loading])

  // Pause Lenis cleanly only when Registration modal drawer is open (never permanently lock body overflow)
  useEffect(() => {
    if (!lenis) return
    if (registerOpen) {
      lenis.stop()
      return () => lenis.start()
    }
    lenis.start()
  }, [lenis, registerOpen])

  return (
    <>
      {/* Subtle 3% tactile CSS paper grain overlay */}
      <div className="global-grain" aria-hidden="true" />

      <Navbar
        activeSection={activeSection}
        navTheme={navTheme}
        onNavigate={scrollToTarget}
        onOpenRegister={() => setRegisterOpen(true)}
      />

      <main aria-label="SUMUN 2027 — 9th Edition">
        {/* Section 1 — Pinned 400vh Hero Experience */}
        <HeroSection
          heroTrackRef={heroTrackRef}
          stageRef={stageRef}
          videoRef={videoRef}
          ringRef={ringRef}
          atmosphereRef={atmosphereRef}
          activeChapter={activeChapter}
          useStill={useStill}
          onVideoError={onVideoError}
          goToChapter={goToChapter}
          onScrollTo={scrollToTarget}
          onOpenRegister={() => setRegisterOpen(true)}
        />

        {/* Sections 2–11 — Grand Editorial Print-Magazine Bands */}
        <div ref={editorialRef}>
          <AboutSection />
          <MessageSection />
          <TestimonialsSection />
          <CommitteesSection onOpenRegister={() => setRegisterOpen(true)} />
          <ExecutiveBoardSection />
          <SecretariatSection />
          <SponsorsSection onScrollTo={scrollToTarget} />
          <GallerySection />
          <FaqSection />
          <ContactFooterSection
            onScrollTo={scrollToTarget}
            onOpenRegister={() => setRegisterOpen(true)}
          />
        </div>
      </main>

      {showPreloader && (
        <Preloader videoRef={videoRef} onFinish={() => setLoading(false)} />
      )}

      <RegistrationDrawer open={registerOpen} onClose={() => setRegisterOpen(false)} />
    </>
  )
}
