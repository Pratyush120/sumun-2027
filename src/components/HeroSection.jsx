import { useEffect, useRef } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { gsap } from 'gsap'
import { heroChapters } from '../data/sumunData'
import SunsetAtmosphere from './SunsetAtmosphere'

const CHAPTER_FRACTIONS = ['I/IV', 'II/IV', 'III/IV', 'IV/IV']

function ChapterContent({ ch, isMobileLayout, onPrimaryCta, onScrollTo, onSelectCommittee }) {
  const Heading = ch.numeral === 'I' ? 'h1' : 'h2'

  if (isMobileLayout) {
    return (
      <div className="flex flex-col gap-2.5">
        {/* Inline eyebrow row with tiny bold italic Bodoni numeral */}
        <div className="flex items-center gap-2 font-poppins text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B49A68]">
          <span className="font-bodoni text-sm font-bold italic leading-none text-[#F7F3EB]">
            {ch.numeral}
          </span>
          <span aria-hidden="true" className="text-[#B49A68]/65">
            &mdash;
          </span>
          <span className="truncate">{ch.eyebrow}</span>
        </div>

        {/* Crisp headline (max 2 lines) */}
        <Heading className="font-playfair text-[clamp(1.6rem,6.4vw,2.35rem)] font-bold leading-[1.06] text-[#F7F3EB] [text-shadow:0_2px_14px_rgba(12,8,6,0.72)]">
          {ch.headlineParts.map((part, idx) => (
            <span
              key={idx}
              className={
                part.year
                  ? 'font-bodoni font-bold italic text-[#B49A68]'
                  : part.italic
                  ? 'italic font-semibold text-[#B49A68]'
                  : 'uppercase font-bold'
              }
            >
              {part.text}
              {idx < ch.headlineParts.length - 1 ? ' ' : ''}
            </span>
          ))}
        </Heading>

        {/* Concise subcopy */}
        <p className="line-clamp-3 font-poppins text-[12.5px] leading-[1.45] text-[#F7F3EB]/90">
          {ch.sub}
        </p>

        {/* Chapter-specific strip */}
        {ch.committeeChips && (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {ch.committeeChips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                data-cursor={chip.id === 'unga' ? 'UNGA' : chip.label}
                onClick={() => onSelectCommittee(chip.id)}
                className="hero-chip h-[28px] px-2.5 text-[10px]"
              >
                {chip.label}
              </button>
            ))}
          </div>
        )}

        {ch.metrics && (
          <div className="grid max-w-[300px] grid-cols-3 divide-x divide-[#F7F3EB]/25 border border-[#F7F3EB]/25 bg-[#1E1326]/75">
            {ch.metrics.map((m) => (
              <div key={m.label} className="px-2.5 py-1.5 text-left">
                <span className="font-bodoni block text-base font-bold italic leading-none text-[#B49A68]">
                  {m.value}
                </span>
                <span className="mt-0.5 block font-poppins text-[9px] uppercase tracking-[0.14em] text-[#F7F3EB]/82">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {ch.tariffs && (
          <div className="grid max-w-[330px] grid-cols-2 divide-x divide-[#F7F3EB]/25 border border-[#F7F3EB]/25 bg-[#1E1326]/75">
            {ch.tariffs.map((t) => (
              <div key={t.label} className="px-2.5 py-1.5 text-left">
                <span className="block font-poppins text-[9px] uppercase tracking-[0.12em] text-[#F7F3EB]/78">
                  {t.label.replace(' Delegation', '')}
                </span>
                <strong className="font-bodoni text-base font-bold italic leading-none text-[#B49A68]">
                  {t.price}
                </strong>
              </div>
            ))}
          </div>
        )}

        {/* Compact action row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
          <button
            type="button"
            data-cursor={ch.primaryCta.action.type === 'register' ? 'REGISTER' : 'OPEN'}
            onClick={() => onPrimaryCta(ch.primaryCta.action)}
            className="hero-cta-gold h-[38px] px-4 text-[11px]"
          >
            <span>{ch.primaryCta.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </button>

          {ch.secondaryLinks?.[0] && (
            <button
              type="button"
              onClick={() => onScrollTo(ch.secondaryLinks[0].target)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap border-b border-[#F7F3EB]/50 pb-0.5 font-poppins text-[11px] font-semibold text-[#F7F3EB] transition-colors hover:border-[#B49A68] hover:text-[#B49A68]"
            >
              <span>{ch.secondaryLinks[0].label}</span>
              <ArrowRight className="h-3 w-3" strokeWidth={1.8} />
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="relative border-l-2 border-[#B49A68]/70 pl-5">
      {/* Giant translucent Bodoni numeral OUT of normal flow, strictly behind content */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[0.45em] -left-[0.06em] z-0 select-none font-bodoni text-[clamp(4.5rem,6.5vw,6.5rem)] font-bold italic leading-none text-[#F7F3EB]/[0.14]"
      >
        {ch.numeral}
      </span>

      <div className="relative z-10 flex flex-col gap-3 xl:gap-3.5">
        {/* 1. Eyebrow */}
        <div className="font-poppins text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#B49A68] xl:text-[11px]">
          {ch.eyebrow}
        </div>

        {/* 2. Kicker + Headline */}
        <div>
          {ch.kicker && (
            <div className="mb-1 font-poppins text-[10px] font-bold uppercase tracking-[0.28em] text-[#F7F3EB]/82">
              {ch.kicker}
            </div>
          )}
          <Heading className="font-playfair text-[clamp(2rem,3vw,3.25rem)] font-bold leading-[1.03] text-[#F7F3EB] [text-shadow:0_2px_18px_rgba(12,8,6,0.65)]">
            {ch.headlineParts.map((part, idx) => (
              <span key={idx} className="block">
                <span
                  className={
                    part.year
                      ? 'font-bodoni font-bold italic text-[#B49A68]'
                      : part.italic
                      ? 'italic font-semibold text-[#B49A68]'
                      : 'uppercase font-bold tracking-[0.01em] text-[#F7F3EB]'
                  }
                >
                  {part.text}
                </span>
              </span>
            ))}
          </Heading>
        </div>

        {/* 3. Subcopy */}
        <p className="max-w-[38ch] font-poppins text-[13px] leading-[1.5] text-[#F7F3EB]/90 [text-shadow:0_2px_14px_rgba(12,8,6,0.72)] xl:text-[14px]">
          {ch.sub}
        </p>

        {/* 4. Chapter-specific strip */}
        {ch.committeeChips && (
          <div className="flex flex-wrap gap-1.5 py-0.5">
            {ch.committeeChips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                data-magnetic=""
                data-cursor={chip.id === 'unga' ? 'UNGA' : chip.label}
                onClick={() => onSelectCommittee(chip.id)}
                className="hero-chip inline-flex h-[30px] items-center px-2.5"
              >
                {chip.label}
              </button>
            ))}
          </div>
        )}

        {ch.metrics && (
          <div className="grid max-w-[300px] grid-cols-3 divide-x divide-[#F7F3EB]/25 border border-[#F7F3EB]/25 bg-[#1E1326]/72">
            {ch.metrics.map((m) => (
              <div key={m.label} className="px-3 py-1.5 text-left">
                <span className="font-bodoni block text-lg font-bold italic leading-none text-[#B49A68]">
                  {m.value}
                </span>
                <span className="mt-0.5 block font-poppins text-[9.5px] uppercase tracking-[0.14em] text-[#F7F3EB]/82">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {ch.tariffs && (
          <div className="grid max-w-[330px] grid-cols-2 divide-x divide-[#F7F3EB]/25 border border-[#F7F3EB]/25 bg-[#1E1326]/72">
            {ch.tariffs.map((t) => (
              <div key={t.label} className="px-3 py-1.5 text-left">
                <span className="block font-poppins text-[9.5px] uppercase tracking-[0.12em] text-[#F7F3EB]/80">
                  {t.label.replace(' Delegation', '')}
                </span>
                <strong className="font-bodoni text-lg font-bold italic leading-none text-[#B49A68]">
                  {t.price}
                </strong>
              </div>
            ))}
          </div>
        )}

        {/* 5. Action row */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-1">
          <button
            type="button"
            data-magnetic=""
            data-cursor={ch.primaryCta.action.type === 'register' ? 'REGISTER' : 'OPEN'}
            onClick={() => onPrimaryCta(ch.primaryCta.action)}
            className="hero-cta-gold inline-flex h-[40px] items-center whitespace-nowrap px-5"
          >
            <span>{ch.primaryCta.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </button>

          {ch.secondaryLinks?.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => onScrollTo(link.target)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap border-b border-[#F7F3EB]/45 pb-0.5 font-poppins text-[12px] font-medium text-[#F7F3EB] transition-colors hover:border-[#B49A68] hover:text-[#B49A68]"
            >
              <span>{link.label}</span>
              <ArrowRight className="h-3 w-3" strokeWidth={1.8} />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function HeroSection({
  heroTrackRef,
  stageRef,
  videoRef,
  ringRef,
  atmosphereRef,
  activeChapter,
  useStill,
  onVideoError,
  goToChapter,
  onScrollTo,
  onOpenRegister,
  onSelectCommittee,
}) {
  const mediaPlaneRef = useRef(null)
  const skyPlaneRef = useRef(null)

  // Subtle desktop-only cursor pan/tilt on back media & sky (strictly keeps frame & dock locked)
  useEffect(() => {
    const stage = stageRef?.current
    const mediaPlane = mediaPlaneRef.current
    const skyPlane = skyPlaneRef.current
    if (!stage || !mediaPlane || !skyPlane) return

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!pointerQuery.matches || motionQuery.matches) return

    const mRX = gsap.quickTo(mediaPlane, 'rotationX', { duration: 0.75, ease: 'power3.out' })
    const mRY = gsap.quickTo(mediaPlane, 'rotationY', { duration: 0.75, ease: 'power3.out' })
    const mX = gsap.quickTo(mediaPlane, 'x', { duration: 0.75, ease: 'power3.out' })
    const mY = gsap.quickTo(mediaPlane, 'y', { duration: 0.75, ease: 'power3.out' })
    const sX = gsap.quickTo(skyPlane, 'x', { duration: 0.85, ease: 'power3.out' })

    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      mRX(-ny * 1.1)
      mRY(nx * 1.4)
      mX(nx * -10)
      mY(ny * -8)
      sX(nx * -16)
    }

    const onLeave = () => {
      mRX(0)
      mRY(0)
      mX(0)
      mY(0)
      sX(0)
    }

    stage.addEventListener('pointermove', onMove, { passive: true })
    stage.addEventListener('pointerleave', onLeave)
    return () => {
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerleave', onLeave)
      gsap.set([mediaPlane, skyPlane], { clearProps: 'transform' })
    }
  }, [stageRef])

  const handlePrimaryCta = (action) => {
    if (action.type === 'register') onOpenRegister()
    else if (action.type === 'scroll') onScrollTo(action.target)
  }

  return (
    <section
      id="hero"
      ref={heroTrackRef}
      className="hero-track relative w-full bg-[#1E1326]"
      aria-label="SUMUN 2027 Hero Experience"
    >
      <div
        ref={stageRef}
        className="hero-stage relative flex h-[100svh] w-full flex-col overflow-hidden bg-[#1E1326] text-[#F7F3EB]"
        data-side={activeChapter % 2 === 1 ? 'right' : 'left'}
        data-chapter={activeChapter}
      >
        {/* Background Media Layer (z-0, vivid 35mm Kodachrome, scroll dolly zoom) */}
        <div ref={mediaPlaneRef} className="hero-plane-media absolute inset-0 z-0" aria-hidden="true">
          <div className="hero-dolly-wrap size-full">
            {useStill ? (
              <div className="still-stack absolute inset-0">
                {heroChapters.map(({ numeral, still }, i) => (
                  <img
                    key={numeral}
                    src={still}
                    alt=""
                    decoding={i === 0 ? 'sync' : 'async'}
                    fetchPriority={i === 0 ? 'high' : 'auto'}
                    data-active={activeChapter === i}
                    className="hero-kodachrome stage-still absolute inset-0 size-full object-cover"
                  />
                ))}
              </div>
            ) : (
              <video
                ref={videoRef}
                className="hero-kodachrome absolute inset-0 size-full object-cover"
                src="/hero-master.mp4"
                poster="/hero-poster.jpg"
                muted
                playsInline
                webkit-playsinline="true"
                preload="auto"
                onError={onVideoError}
              />
            )}
          </div>
        </div>

        {/* Sky-only Sunset Atmosphere Layer (z-10, ZERO center blur/haze) */}
        <div ref={skyPlaneRef} className="pointer-events-none absolute inset-0 z-10">
          <SunsetAtmosphere ref={atmosphereRef} />
        </div>

        {/* Side-only desktop scrim / bottom-only mobile scrim */}
        <div className="hero-edge-scrim pointer-events-none absolute inset-0 z-10" aria-hidden="true" />

        {/* STRICT 3-BAND FOREGROUND SHELL (z-20) */}
        <div className="relative z-20 flex h-full w-full flex-col">
          {/* BAND A — Exact Header Spacer matching fixed navbar */}
          <div className="h-[56px] shrink-0 lg:h-[64px]" aria-hidden="true" />

          {/* BAND B — Active Content Window containing the Brass Viewfinder Frame at translateZ(0) */}
          <div className="relative flex min-h-0 flex-1 px-3 py-3 lg:px-6 lg:py-4">
            <div
              data-hero-frame="true"
              className="relative mx-auto flex min-h-0 w-full max-w-[1680px] flex-1 border border-[#B49A68]/40"
            >
              {/* Sharp 2px L-shaped bright brass corner brackets */}
              <span aria-hidden="true" className="pointer-events-none absolute -top-px -left-px h-4 w-4 border-t-2 border-l-2 border-[#B49A68]" />
              <span aria-hidden="true" className="pointer-events-none absolute -top-px -right-px h-4 w-4 border-t-2 border-r-2 border-[#B49A68]" />
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-[#B49A68]" />
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-[#B49A68]" />

              {/* Desktop-only top corner micro-labels (zero collision with navbar) */}
              <div
                data-hero-corner-labels="true"
                className="pointer-events-none absolute top-3 right-5 left-5 z-20 hidden justify-between font-poppins text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B49A68]/85 lg:flex"
              >
                <span>9TH EDITION &middot; SILICON UNIVERSITY</span>
                <span className="text-[#F7F3EB]/80">29&ndash;30 JANUARY 2027</span>
              </div>

              {/* DESKTOP (lg+): Symmetric 3-Column Grid — col-start-2 is 100% EMPTY sedan corridor */}
              <div className="absolute inset-0 hidden grid-cols-[minmax(0,1fr)_minmax(280px,34%)_minmax(0,1fr)] items-center gap-6 px-7 pt-10 pb-6 lg:grid xl:px-10">
                <div
                  data-hero-corridor="true"
                  aria-hidden="true"
                  className="pointer-events-none col-start-2 h-full w-full"
                />

                {heroChapters.map((ch, i) => {
                  const isActive = activeChapter === i
                  const isLeft = i % 2 === 0

                  return (
                    <article
                      key={ch.numeral}
                      data-chapter-desktop={i}
                      data-active={isActive}
                      aria-hidden={!isActive}
                      inert={!isActive}
                      className={`hero-grid-plaque row-start-1 w-full max-w-[400px] text-left ${
                        isLeft ? 'col-start-1 justify-self-start' : 'col-start-3 justify-self-end'
                      } ${
                        isActive
                          ? 'pointer-events-auto visible opacity-100'
                          : 'pointer-events-none invisible opacity-0'
                      }`}
                    >
                      <ChapterContent
                        ch={ch}
                        isMobileLayout={false}
                        onPrimaryCta={handlePrimaryCta}
                        onScrollTo={onScrollTo}
                        onSelectCommittee={onSelectCommittee}
                      />
                    </article>
                  )
                })}
              </div>

              {/* MOBILE & TABLET (< lg): Unified Bottom-Aligned Stack leaving top ~40% wide open */}
              <div className="relative flex w-full flex-col justify-end lg:hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[66%]"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(30, 19, 38,0.92) 0%, rgba(30, 19, 38,0.72) 55%, rgba(30, 19, 38,0) 100%)',
                  }}
                />

                <div className="relative z-10 w-full">
                  {heroChapters.map((ch, i) => {
                    const isActive = activeChapter === i
                    return (
                      <article
                        key={ch.numeral}
                        data-chapter-mobile={i}
                        data-active={isActive}
                        aria-hidden={!isActive}
                        inert={!isActive}
                        className={`max-w-[560px] px-4 pt-10 pb-5 transition-opacity duration-300 sm:px-6 ${
                          isActive
                            ? 'pointer-events-auto visible relative opacity-100'
                            : 'pointer-events-none invisible absolute inset-x-0 bottom-0 opacity-0'
                        }`}
                      >
                        <ChapterContent
                          ch={ch}
                          isMobileLayout={true}
                          onPrimaryCta={handlePrimaryCta}
                          onScrollTo={onScrollTo}
                          onSelectCommittee={onSelectCommittee}
                        />
                      </article>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* BAND C — Dedicated Bottom Dock (zero overlap with chapters or #about) */}
          <div
            data-hero-dock="true"
            className="relative z-30 h-[58px] shrink-0 border-t border-[#B49A68]/40 bg-[#1E1326]/92 px-2 pb-[env(safe-area-inset-bottom)] sm:px-4 lg:h-[64px] lg:px-10"
          >
            {/* Mobile top-edge continuous progress bar */}
            <div aria-hidden="true" className="hero-rail-progress-track lg:hidden">
              <div className="hero-rail-progress-fill" />
            </div>

            {/* DESKTOP (lg+): 3-Column Grid (Meta | 4-Tab Rail | Compass Reticle) */}
            <div className="mx-auto hidden h-full max-w-[1680px] grid-cols-[1fr_auto_1fr] items-center gap-4 lg:grid">
              {/* Col 1: Micro metadata */}
              <div className="flex items-center gap-2.5 justify-self-start whitespace-nowrap font-poppins text-[10px] font-medium uppercase tracking-[0.2em] text-[#F7F3EB]/72">
                <span>BHUBANESWAR, ODISHA</span>
                <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-[#B49A68] xl:inline-block" />
                <span className="hidden xl:inline">REVOLUTION THROUGH RESOLUTION</span>
              </div>

              {/* Col 2: Dead-center 4-tab chapter rail */}
              <nav className="flex h-full items-stretch justify-self-center" aria-label="Hero chapters">
                {heroChapters.map((ch, i) => {
                  const isActive = activeChapter === i
                  return (
                    <button
                      key={ch.numeral}
                      type="button"
                      data-magnetic=""
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => goToChapter(i)}
                      className={`hero-dock-tab relative inline-flex h-full items-center whitespace-nowrap border-x border-[#B49A68]/12 px-4 font-poppins text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors xl:px-6 ${
                        isActive
                          ? 'bg-[#B49A68]/12 text-[#B49A68]'
                          : 'text-[#F7F3EB]/70 hover:bg-[#B49A68]/8 hover:text-[#F7F3EB]'
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute -top-px right-0 left-0 h-[2px] bg-[#B49A68]"
                        />
                      )}
                      {ch.railDesktop}
                    </button>
                  )
                })}
              </nav>

              {/* Col 3: Compact inline EDITION IX compass reticle (46x46px) */}
              <div
                data-hero-dial="true"
                className="relative grid h-[46px] w-[46px] shrink-0 place-content-center justify-self-end rounded-full bg-[#1E1326] text-center"
                aria-label={`Chapter ${CHAPTER_FRACTIONS[activeChapter]}`}
              >
                <svg
                  className="hero-dial-ticks absolute inset-0 size-full"
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                  fill="none"
                >
                  <circle cx="50" cy="50" r="46" stroke="#B49A68" opacity="0.4" strokeWidth="1.5" />
                  <circle
                    cx="50"
                    cy="50"
                    r="39"
                    stroke="#F7F3EB"
                    opacity="0.4"
                    strokeWidth="1.6"
                    strokeDasharray="1.5 7"
                  />
                </svg>
                <svg
                  className="absolute inset-0 size-full -rotate-90"
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                  fill="none"
                >
                  <circle
                    ref={ringRef}
                    cx="50"
                    cy="50"
                    r="46"
                    stroke="#B49A68"
                    strokeWidth="3.2"
                    pathLength="1"
                    strokeDasharray="1"
                    strokeDashoffset="1"
                  />
                </svg>
                <span className="font-bodoni text-[11px] font-bold italic leading-none text-[#B49A68]">
                  {CHAPTER_FRACTIONS[activeChapter]}
                </span>
              </div>
            </div>

            {/* MOBILE & TABLET (< lg): Equal 4-column chapter rail */}
            <nav
              className="grid h-full w-full grid-cols-4 items-stretch lg:hidden"
              aria-label="Hero chapters"
            >
              {heroChapters.map((ch, i) => {
                const isActive = activeChapter === i
                return (
                  <button
                    key={ch.numeral}
                    type="button"
                    aria-current={isActive ? 'step' : undefined}
                    onClick={() => goToChapter(i)}
                    className={`flex h-full items-center justify-center whitespace-nowrap px-1 font-poppins text-[10px] font-semibold uppercase tracking-[0.06em] transition-colors sm:text-[11px] ${
                      isActive
                        ? 'border-t-2 border-[#B49A68] bg-[#B49A68]/12 text-[#B49A68]'
                        : 'text-[#F7F3EB]/70'
                    }`}
                  >
                    {ch.railMobile}
                  </button>
                )
              })}
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}
