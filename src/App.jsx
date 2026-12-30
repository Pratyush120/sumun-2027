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
import PassportCursor from './components/PassportCursor'
import DispatchCountdown from './components/DispatchCountdown'

export default function App({ reduced, isMobile }) {
  const heroTrackRef = useRef(null)
  const editorialRef = useRef(null)
  const [loading, setLoading] = useState(!reduced)
  const [registerOpen, setRegisterOpen] = useState(false)
  const [expandedCommitteeId, setExpandedCommitteeId] = useState('ipc')
  const [ebFilterTab, setEbFilterTab] = useState('All')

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

  // Direct jump from Hero Chapter II chip -> auto-open that exact committee dossier in Section 5
  const handleSelectCommittee = (committeeId) => {
    setExpandedCommitteeId(committeeId)
    scrollToTarget('#committees')
  }

  // Direct jump from Committee Dossier -> pre-select that committee filter in Executive Board
  const handleViewEbCommittee = (committeeAbbr) => {
    setEbFilterTab(committeeAbbr)
    scrollToTarget('#executive-board')
  }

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
      {/* Desktop-only Diplomatic Passport (Laissez-Passer) cursor */}
      <PassportCursor />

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
          onSelectCommittee={handleSelectCommittee}
        />

        {/* Mechanical Split-Flap Diplomatic Dispatch Chronometer */}
        <DispatchCountdown reduced={reduced} />

        {/* Sections 2–11 — Grand Editorial Print-Magazine Bands (paper grain scoped strictly below #hero) */}
        <div ref={editorialRef} className="editorial-grain-scope relative">
          <AboutSection />
          <MessageSection />
          <TestimonialsSection />
          <CommitteesSection
            expandedId={expandedCommitteeId}
            onToggle={setExpandedCommitteeId}
            onOpenRegister={() => setRegisterOpen(true)}
            onViewEbCommittee={handleViewEbCommittee}
          />
          <ExecutiveBoardSection
            selectedTab={ebFilterTab}
            onSelectTab={setEbFilterTab}
          />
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
        <Preloader videoRef={videoRef} reduced={reduced} onFinish={() => setLoading(false)} />
      )}

      <RegistrationDrawer open={registerOpen} onClose={() => setRegisterOpen(false)} />
    </>
  )
}
