import { aboutData, conference } from '../data/sumunData'

export default function AboutSection() {
  return (
    <section
      id="about"
      className="paper-patina about-seam-shadow relative z-20 mt-0 overflow-x-clip bg-[#EAE0CC] text-[#1E1813]"
      aria-labelledby="about-heading"
    >
      {/* Bound-volume vertical margin folio */}
      <span aria-hidden="true" className="folio-rail absolute top-28 left-4 hidden lg:flex">
        FOLIO II &mdash; CHRONICLE
      </span>

      {/* Classic Newspaper Masthead Band */}
      <div className="rule-double-top rule-double-bottom bg-[#DED0B4]/65">
        <div
          className="mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3.5"
          style={{ paddingInline: 'var(--gutter)' }}
        >
          <span className="eyebrow-label text-[0.6rem] text-[#64222A]">CHRONICLE &amp; LEGACY</span>
          <span className="hidden text-[#7C6B57] sm:inline">|</span>
          <span className="eyebrow-label text-[0.6rem] text-[#1E1813]">EIGHT-EDITION LEGACY</span>
          <span className="hidden text-[#7C6B57] sm:inline">|</span>
          <span className="eyebrow-label text-[0.6rem] text-[#1E1813]">EST. UNIV. 2001</span>
          <span className="hidden text-[#7C6B57] sm:inline">|</span>
          <span className="eyebrow-label text-[0.6rem] text-[#5A4B3C]">BHUBANESWAR, ODISHA</span>
        </div>
      </div>

      <div
        className="relative z-10 py-16 sm:py-24 lg:py-28"
        style={{ paddingInline: 'var(--gutter)' }}
      >
        {/* Oversized translucent Roman numeral */}
        <span
          data-parallax="-24"
          aria-hidden="true"
          className="section-numeral absolute top-10 right-[var(--gutter)] text-[7rem] text-[#1E1813]/[0.05] sm:text-[11rem] lg:text-[13rem]"
        >
          II
        </span>

        {/* Broadsheet Section Title */}
        <div className="max-w-4xl">
          <div className="flex items-center gap-3.5" data-reveal="fade">
            <span className="h-px w-10 bg-[#8F6C3A]" aria-hidden="true" />
            <span className="eyebrow-label text-[#8F6C3A]">
              {conference.edition} &bull; {conference.datesShort}
            </span>
          </div>

          <h2
            id="about-heading"
            data-reveal="heading"
            className="font-playfair letterpress-heading mt-4 text-[clamp(2.3rem,5vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.025em]"
          >
            ABOUT <span className="italic font-semibold">SUMUN</span>{' '}
            <span className="font-bodoni font-bold italic text-[#64222A]">2027</span>
          </h2>
        </div>

        <div className="rule-double-bottom mt-8 mb-12" />

        {/* Multi-column Newspaper Layout with vertical 1px hairlines + Archival Sepia Plates */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* 3-block Newspaper Columns */}
          <div
            className="grid gap-8 border-b border-[#1E1813]/25 pb-10 lg:col-span-8 lg:grid-cols-3 lg:gap-0 lg:border-b-0 lg:pb-0"
            data-reveal="stagger-group"
          >
            {aboutData.blocks.map(({ kicker, title, accent, body }, idx) => (
              <article
                key={kicker}
                data-reveal="card"
                className={`${
                  idx < 2 ? 'lg:border-r lg:border-[#1E1813]/22 lg:pr-7' : ''
                } ${idx > 0 ? 'lg:pl-7' : ''}`}
              >
                <span className="eyebrow-label block text-[0.58rem] text-[#64222A]">
                  {kicker}
                </span>
                <h3 className="font-playfair mt-2.5 text-2xl font-bold leading-tight text-[#1E1813]">
                  {title} <span className="italic font-semibold">{accent}</span>
                </h3>
                <p className="font-poppins mt-3.5 text-[0.86rem] leading-[1.8] text-[#5A4B3C]">
                  {body}
                </p>
              </article>
            ))}
          </div>

          {/* Right Column: .photo-mount Archival Sepia Plates (capped at 320px) */}
          <div className="flex flex-col items-center gap-7 lg:col-span-4 lg:items-end">
            {aboutData.editorialPhotos.map((photo, idx) => (
              <figure key={photo.caption} className="group w-full max-w-[320px]">
                <div className="photo-mount">
                  <div className="photo-window aspect-[4/3]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="archival-photo size-full object-cover"
                    />
                  </div>
                </div>
                <figcaption className="font-poppins mt-2.5 flex items-center justify-between text-[0.68rem] italic text-[#5A4B3C]">
                  <span>
                    <strong className="not-italic font-semibold uppercase tracking-[0.14em] text-[#1E1813]">
                      FIG. {String(idx + 1).padStart(2, '0')}
                    </strong>{' '}
                    &mdash; {photo.caption}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Printed Manifest / Tariff Ledger for What Every Delegate Receives (01–05) */}
        <div className="mt-16 pt-6">
          <div className="frame-engraved bg-[#F1E8D4] p-6 sm:p-10">
            <div className="rule-double-bottom mb-8 flex flex-col justify-between gap-2 pb-4 sm:flex-row sm:items-end">
              <div>
                <span className="eyebrow-label block text-[0.6rem] text-[#64222A]">
                  Printed Manifest &amp; Delegate Entitlements
                </span>
                <h3
                  data-reveal="heading"
                  className="font-playfair mt-1.5 text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold text-[#1E1813]"
                >
                  WHAT EVERY DELEGATE <span className="italic font-semibold">Receives</span>
                </h3>
              </div>
              <span className="font-poppins text-[0.68rem] italic text-[#5A4B3C]">
                Single ({conference.fees.single}) &bull; Double ({conference.fees.double})
              </span>
            </div>

            <ol className="space-y-5">
              {aboutData.perks.map(({ num, title, detail }) => (
                <li key={num} className="border-b border-[#1E1813]/15 pb-4 last:border-b-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline">
                    <span className="font-bodoni mr-3 text-xl font-bold italic text-[#64222A]">
                      {num}
                    </span>
                    <span className="font-playfair text-lg font-bold text-[#1E1813]">{title}</span>
                    <span className="ledger-dots hidden sm:block" aria-hidden="true" />
                    <span className="font-poppins mt-1 w-full text-xs leading-relaxed text-[#5A4B3C] sm:mt-0 sm:w-auto sm:text-right">
                      {detail}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
