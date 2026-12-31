import { useRef, useState } from 'react'
import { testimonials } from '../data/sumunData'
import ArchivalPortrait from './ArchivalPortrait'

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0)
  const dragStartX = useRef(null)

  const total = testimonials.length
  const current = testimonials[index]

  const goPrev = () => setIndex((i) => (i - 1 + total) % total)
  const goNext = () => setIndex((i) => (i + 1) % total)

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX
  }

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return
    const delta = e.clientX - dragStartX.current
    dragStartX.current = null
    if (Math.abs(delta) > 48) {
      if (delta < 0) goNext()
      else goPrev()
    }
  }

  return (
    <section
      id="testimonials"
      className="paper-patina relative overflow-x-clip border-y border-[#1E1326]/18 bg-[#E8DCEC] text-[#1E1326]"
      aria-labelledby="testimonials-heading"
    >
      <span aria-hidden="true" className="folio-rail absolute top-28 left-4 hidden lg:flex">
        FOLIO IV &mdash; CLIPPINGS
      </span>

      <div
        className="relative z-10 py-16 sm:py-24 lg:py-28"
        style={{ paddingInline: 'var(--gutter)' }}
      >
        <span
          data-parallax="-20"
          aria-hidden="true"
          className="section-numeral absolute top-10 right-[var(--gutter)] text-[7rem] text-[#1E1326]/[0.05] sm:text-[11rem] lg:text-[13rem]"
        >
          IV
        </span>

        {/* Header & Sharp Hairline Controls */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3.5" data-reveal="fade">
              <span className="h-px w-10 bg-[#743B62]" aria-hidden="true" />
              <span className="eyebrow-label text-[#743B62]">Archival Press Clippings</span>
            </div>
            <h2
              id="testimonials-heading"
              data-reveal="heading"
              className="font-playfair letterpress-heading mt-3 text-[clamp(2rem,4.2vw,3.4rem)] font-bold leading-[1.04]"
            >
              VOICES OF THE <span className="italic font-semibold">Secretariat</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              data-magnetic=""
              data-cursor="PREV"
              onClick={goPrev}
              className="btn-press py-2 px-4 text-[0.64rem]"
              aria-label="Previous clipping"
            >
              &larr; PREV
            </button>
            <button
              type="button"
              data-magnetic=""
              data-cursor="NEXT"
              onClick={goNext}
              className="btn-press py-2 px-4 text-[0.64rem]"
              aria-label="Next clipping"
            >
              NEXT &rarr;
            </button>
          </div>
        </div>

        {/* Cut-and-mounted Press Dispatch framed between double horizontal rules */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          data-cursor="DRAG"
          className="rule-double-top rule-double-bottom photo-mount relative mt-10 select-none bg-[#F7F3EB] px-6 py-10 sm:px-12 sm:py-14"
          aria-live="polite"
        >
          <div className="mb-6 flex items-center justify-between border-b border-[#1E1326]/20 pb-3">
            <span className="eyebrow-label text-[0.6rem] text-[#45263F]">
              CLIPPING {current.roman} OF {testimonials.length}
            </span>
            {current.isPlaceholder && (
              <span className="font-poppins border border-[#45263F]/45 px-2.5 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-[#45263F]">
                Statement Releasing Soon
              </span>
            )}
          </div>

          <div key={current.id} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
            <div className="relative md:col-span-8">
              <span
                aria-hidden="true"
                className="font-bodoni pointer-events-none block text-6xl font-bold italic leading-[0.6] text-[#743B62]/45"
              >
                &ldquo;
              </span>
              <blockquote className="font-playfair mt-3 text-[clamp(1.3rem,2.5vw,2rem)] font-medium italic leading-[1.45] text-[#1E1326]">
                {current.quote}
              </blockquote>

              <div className="mt-7 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-[#1E1326]/20 pt-4">
                <span className="font-playfair text-xl font-bold text-[#1E1326]">
                  {current.name}
                </span>
                <span className="eyebrow-label text-[0.6rem] text-[#45263F]">{current.role}</span>
                <span className="font-poppins text-xs italic text-[#45263F]">
                  &bull; {current.edition}
                </span>
              </div>
            </div>

            <div className="md:col-span-4 md:justify-self-end">
              <div className="h-[95px] w-[76px] sm:h-[105px] sm:w-[84px]">
                <ArchivalPortrait
                  src={current.photo}
                  name={current.name}
                  alt={current.name}
                  aspectClass="aspect-[4/5] size-full"
                  compact
                />
              </div>
            </div>
          </div>
        </div>

        {/* Folio Clipping Index */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-3" role="tablist" aria-label="Select press clipping">
            {testimonials.map((item, i) => {
              const active = i === index
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setIndex(i)}
                  className={`border px-3 py-1 font-bodoni text-sm font-bold italic transition-colors ${
                    active
                      ? 'border-[#1E1326] bg-[#1E1326] text-[#F7F3EB]'
                      : 'border-[#1E1326]/25 text-[#45263F] hover:border-[#1E1326]'
                  }`}
                >
                  {item.roman}
                </button>
              )
            })}
          </div>
          <span className="font-poppins text-[0.68rem] italic text-[#45263F]">
            Swipe or use controls
          </span>
        </div>
      </div>
    </section>
  )
}
