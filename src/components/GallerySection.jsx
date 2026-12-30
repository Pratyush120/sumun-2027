import { useCallback, useEffect, useState } from 'react'
import { galleryCategories, galleryItems } from '../data/sumunData'

function GalleryImage({ item, className = '' }) {
  const [src, setSrc] = useState(item.src)

  const handleError = () => {
    if (src !== item.fallbackSrc && item.fallbackSrc) {
      setSrc(item.fallbackSrc)
    }
  }

  return (
    <img
      src={src}
      alt={item.alt}
      loading="lazy"
      decoding="async"
      onError={handleError}
      className={`archival-photo size-full object-cover ${className}`}
    />
  )
}

const ROTATIONS = [
  'lg:-rotate-[1.1deg]',
  'lg:rotate-[0.9deg]',
  'lg:-rotate-[0.7deg]',
  'lg:rotate-[1deg]',
  'lg:-rotate-[0.9deg]',
  'lg:rotate-[0.7deg]',
]

export default function GallerySection() {
  const [category, setCategory] = useState('All')
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const filtered =
    category === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === category)

  const closeLightbox = useCallback(() => setLightboxIdx(null), [])
  const prevImage = useCallback(() => {
    setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + filtered.length) % filtered.length))
  }, [filtered.length])
  const nextImage = useCallback(() => {
    setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length))
  }, [filtered.length])

  useEffect(() => {
    if (lightboxIdx === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') prevImage()
      if (e.key === 'ArrowRight') nextImage()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIdx, closeLightbox, prevImage, nextImage])

  const activePhoto = lightboxIdx !== null ? filtered[lightboxIdx] : null

  return (
    <section
      id="gallery"
      className="paper-patina relative overflow-x-clip border-y border-[#1E1813]/25 bg-[#DED0B4] text-[#1E1813]"
      aria-labelledby="gallery-heading"
    >
      <span aria-hidden="true" className="folio-rail absolute top-28 right-4 hidden lg:flex">
        FOLIO IX &mdash; PLATES
      </span>

      <div
        className="relative z-10 py-16 sm:py-24 lg:py-28"
        style={{ paddingInline: 'var(--gutter)' }}
      >
        <span
          data-parallax="-22"
          aria-hidden="true"
          className="section-numeral absolute top-10 left-[var(--gutter)] text-[7rem] text-[#1E1813]/[0.05] sm:text-[11rem] lg:text-[13rem]"
        >
          IX
        </span>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3.5" data-reveal="fade">
              <span className="h-px w-10 bg-[#8F6C3A]" aria-hidden="true" />
              <span className="eyebrow-label text-[#8F6C3A]">Archival Photo-Album Spread</span>
            </div>
            <h2
              id="gallery-heading"
              data-reveal="heading"
              className="font-playfair letterpress-heading mt-3 text-[clamp(2.1rem,4.5vw,3.8rem)] font-bold leading-[1.03]"
            >
              THE <span className="italic font-semibold">Gallery</span>
            </h2>
          </div>

          <p data-reveal="fade" className="font-poppins max-w-md text-xs italic leading-relaxed text-[#5A4B3C]">
            Curated preview plates shown until official edition photography is added to{' '}
            <code className="font-poppins not-italic text-[#64222A]">public/gallery/</code>.
          </p>
        </div>

        {/* Underline Category Filter */}
        <div
          className="mt-10 flex items-center gap-5 overflow-x-auto border-b border-[#1E1813]/25 pb-px sm:gap-8"
          role="tablist"
          aria-label="Filter gallery by category"
        >
          {galleryCategories.map((cat) => {
            const active = category === cat
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat)
                  setLightboxIdx(null)
                }}
                className={`relative shrink-0 pb-3 font-poppins text-[0.68rem] font-bold uppercase tracking-[0.18em] transition-colors ${
                  active ? 'text-[#64222A]' : 'text-[#5A4B3C] hover:text-[#1E1813]'
                }`}
              >
                {cat}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#64222A] transition-transform duration-300 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            )
          })}
        </div>

        {/* Photo-Album Corner-Mounted Plates */}
        <div
          key={category}
          className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10"
        >
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className={`group flex flex-col text-left transition-transform duration-500 hover:rotate-0 ${
                ROTATIONS[idx % ROTATIONS.length]
              }`}
              aria-label={`Open plate ${idx + 1}: ${item.caption}`}
            >
              <div className="photo-mount w-full">
                <div className={`relative w-full overflow-hidden ${item.aspect}`}>
                  <GalleryImage item={item} />
                </div>
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-3 px-1">
                <div>
                  <span className="font-poppins block text-[0.6rem] font-bold uppercase tracking-[0.16em] text-[#64222A]">
                    PLATE {String(idx + 1).padStart(2, '0')} &bull; {item.category}
                  </span>
                  <span className="font-playfair mt-0.5 block text-base font-bold italic text-[#1E1813]">
                    {item.caption}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Atmospheric #181310 Darkroom Lightbox with Sharp Typographic Controls */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#181310]/96 p-5 text-[#EAE0CC] sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Darkroom plate viewer"
          data-lenis-prevent=""
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox()
          }}
        >
          <div className="flex items-center justify-between border-b border-[#B08B52]/30 pb-4">
            <span className="eyebrow-label text-[0.62rem] text-[#B08B52]">
              PLATE {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
              {String(filtered.length).padStart(2, '0')} &mdash; {activePhoto.category}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              className="btn-press btn-press-dark py-1.5 px-4 text-[0.62rem]"
            >
              CLOSE &times;
            </button>
          </div>

          <div className="relative mx-auto my-4 flex max-h-[70vh] w-full max-w-5xl items-center justify-center">
            <img
              src={activePhoto.src}
              onError={(e) => {
                if (
                  activePhoto.fallbackSrc &&
                  e.currentTarget.src !== window.location.origin + activePhoto.fallbackSrc
                ) {
                  e.currentTarget.src = activePhoto.fallbackSrc
                }
              }}
              alt={activePhoto.alt}
              className="max-h-[68vh] w-auto max-w-full border border-[#B08B52]/40 object-contain"
            />
          </div>

          <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-4 border-t border-[#B08B52]/30 pt-4 sm:flex-row">
            <div>
              <p className="font-playfair text-lg font-bold italic text-[#F1E8D4]">
                {activePhoto.caption}
              </p>
              <p className="font-poppins text-[0.68rem] italic text-[#EAE0CC]/65">
                {activePhoto.edition}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevImage}
                className="btn-press btn-press-dark py-2 px-4 text-[0.62rem]"
              >
                &larr; PREV
              </button>
              <button
                type="button"
                onClick={nextImage}
                className="btn-press btn-press-dark py-2 px-4 text-[0.62rem]"
              >
                NEXT &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
