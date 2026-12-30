import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { heroChapters } from '../data/sumunData'
import SunsetAtmosphere from './SunsetAtmosphere'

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
}) {
  const handleCta = (action) => {
    if (action.type === 'register') {
      onOpenRegister()
    } else if (action.type === 'scroll') {
      onScrollTo(action.target)
    }
  }

  return (
    <section
      id="hero"
      ref={heroTrackRef}
      className="hero-track bg-[#181310]"
      aria-label="SUMUN 2027 Hero Experience"
    >
      <div
        ref={stageRef}
        className="hero-stage"
        data-side={activeChapter % 2 === 1 ? 'right' : 'left'}
        data-chapter={activeChapter}
      >
        {/* Background Media with 35mm celluloid warmth */}
        {useStill ? (
          <div className="still-stack hero-celluloid absolute inset-0" aria-hidden="true">
            {heroChapters.map(({ numeral, still }, i) => (
              <img
                key={numeral}
                src={still}
                alt=""
                decoding={i === 0 ? 'sync' : 'async'}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                data-active={activeChapter === i}
                className="stage-still absolute inset-0 size-full object-cover"
              />
            ))}
          </div>
        ) : (
          <video
            ref={videoRef}
            className="hero-celluloid absolute inset-0 size-full object-cover"
            src="/hero-master.mp4"
            poster="/hero-poster.jpg"
            muted
            playsInline
            webkit-playsinline="true"
            preload="auto"
            aria-hidden="true"
            onError={onVideoError}
          />
        )}

        {/* Scroll-linked Sunset Atmosphere */}
        <SunsetAtmosphere ref={atmosphereRef} />

        {/* Directional reading edge scrims */}
        <div className="hero-shading absolute inset-0" aria-hidden="true" />

        {/* Inset 1px engraved viewport frame with crisp corner ticks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 z-10 border border-[#EAE0CC]/25 md:inset-5"
        >
          <span className="absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-[#B08B52]" />
          <span className="absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 border-[#B08B52]" />
          <span className="absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-[#B08B52]" />
          <span className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-[#B08B52]" />
        </div>

        {/* Four Alternating Chapters */}
        {heroChapters.map(({ numeral, eyebrow, headlineParts, sub, ctaLabel, ctaAction }, i) => {
          const isActive = activeChapter === i
          const Heading = i === 0 ? 'h1' : 'h2'

          return (
            <article
              key={numeral}
              data-chapter={i}
              data-active={isActive}
              aria-hidden={!isActive}
              inert={!isActive}
              className="hero-chapter absolute"
            >
              <span className="hero-numeral font-bodoni font-bold italic" aria-hidden="true">
                {numeral}
              </span>

              <div className="hero-eyebrow font-poppins flex items-center font-semibold uppercase text-[#EAE0CC]/92">
                <span>{eyebrow}</span>
              </div>

              <Heading className="hero-headline font-playfair font-bold text-[#F1E8D4]">
                {headlineParts.map((part, lineIdx) => (
                  <span
                    key={lineIdx}
                    className="hero-headline-line"
                    style={{ '--line-index': lineIdx }}
                  >
                    <span
                      className={`hero-headline-inner ${
                        part.year
                          ? 'font-bodoni font-bold italic text-[#B08B52]'
                          : part.italic
                          ? 'italic font-semibold text-[#F1E8D4]'
                          : 'uppercase font-bold tracking-[0.01em]'
                      }`}
                    >
                      {part.text}
                    </span>
                  </span>
                ))}
              </Heading>

              <p className="hero-copy font-poppins font-normal text-[#EAE0CC]/88">{sub}</p>

              <div className="mt-5 sm:mt-7">
                <button
                  type="button"
                  onClick={() => handleCta(ctaAction)}
                  className="btn-press"
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </button>
              </div>
            </article>
          )
        })}

        {/* Persistent Bottom Hero Chrome */}
        <div className="hero-chrome absolute inset-x-0 bottom-0 z-10 flex items-center justify-between text-[#EAE0CC]">
          <button
            type="button"
            onClick={() =>
              activeChapter < heroChapters.length - 1
                ? goToChapter(activeChapter + 1)
                : onScrollTo('#about')
            }
            className="group flex items-center gap-3 text-left transition-opacity hover:opacity-85"
            aria-label={
              activeChapter < heroChapters.length - 1
                ? 'Scroll to next chapter'
                : 'Continue to About SUMUN'
            }
          >
            <ArrowDown
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1"
              strokeWidth={1.5}
            />
            <span className="eyebrow-label hidden text-[0.6rem] text-[#EAE0CC]/80 sm:block">
              {activeChapter < heroChapters.length - 1 ? 'Scroll to explore' : 'Enter the edition'}
            </span>
          </button>

          {/* Sharp brass-ruled folio index tabs */}
          <nav className="flex items-center gap-2 sm:gap-3" aria-label="Hero chapters">
            {heroChapters.map(({ numeral, name }, i) => (
              <button
                key={numeral}
                type="button"
                aria-label={`Chapter ${numeral} — ${name}`}
                aria-current={activeChapter === i ? 'step' : undefined}
                onClick={() => goToChapter(i)}
                className="chapter-tab"
              >
                {numeral}
              </button>
            ))}
          </nav>

          {/* Vintage compass / pocket-watch reticle */}
          <div
            className="edition-ring relative grid place-content-center text-center"
            aria-label="Edition IX scroll progress"
          >
            <svg
              className="absolute inset-0 size-full -rotate-90"
              viewBox="0 0 100 100"
              aria-hidden="true"
              fill="none"
            >
              <circle
                cx="50"
                cy="50"
                r="47"
                stroke="currentColor"
                opacity="0.32"
                strokeWidth="1"
              />
              <circle
                cx="50"
                cy="50"
                r="43"
                stroke="currentColor"
                opacity="0.22"
                strokeWidth="0.75"
                strokeDasharray="1 5"
              />
              <circle
                ref={ringRef}
                cx="50"
                cy="50"
                r="47"
                stroke="#B08B52"
                strokeWidth="2.4"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset="1"
              />
            </svg>
            <span className="font-poppins text-[0.45rem] font-semibold tracking-[0.2em] text-[#EAE0CC]/80 sm:text-[0.52rem]">
              EDITION
            </span>
            <strong className="font-bodoni text-lg font-bold italic leading-none text-[#F1E8D4] sm:text-2xl">
              IX
            </strong>
          </div>
        </div>
      </div>
    </section>
  )
}
