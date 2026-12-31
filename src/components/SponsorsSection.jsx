import { ArrowDownRight } from 'lucide-react'
import { marqueeLabels, sponsorTiers } from '../data/sumunData'

export default function SponsorsSection({ onScrollTo }) {
  return (
    <section
      id="sponsors"
      className="paper-patina relative overflow-x-clip bg-[#F7F3EB] text-[#1E1326]"
      aria-labelledby="sponsors-heading"
    >
      <span aria-hidden="true" className="folio-rail absolute top-24 left-4 hidden lg:flex">
        FOLIO VIII &mdash; PATRONS
      </span>

      <div
        className="relative z-10 py-16 sm:py-22 lg:py-24"
        style={{ paddingInline: 'var(--gutter)' }}
      >
        <span
          data-parallax="-18"
          aria-hidden="true"
          className="section-numeral absolute top-8 right-[var(--gutter)] text-[6.5rem] text-[#1E1326]/[0.05] sm:text-[10rem] lg:text-[12rem]"
        >
          VIII
        </span>

        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3.5" data-reveal="fade">
              <span className="h-px w-10 bg-[#743B62]" aria-hidden="true" />
              <span className="eyebrow-label text-[#743B62]">Patrons &amp; Partners of the Edition</span>
            </div>
            <h2
              id="sponsors-heading"
              data-reveal="heading"
              className="font-playfair letterpress-heading mt-3 text-[clamp(2rem,4.2vw,3.4rem)] font-bold leading-[1.04]"
            >
              PREVIOUS <span className="italic font-semibold">Sponsors</span>
            </h2>
          </div>

          <button
            type="button"
            data-magnetic=""
            onClick={() => onScrollTo('#contact')}
            className="btn-press py-2.5 px-5 text-[0.66rem]"
          >
            <span>Patronage Inquiries</span>
            <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.7} />
          </button>
        </div>
      </div>

      {/* Marquee */}
      <div
        className="sponsor-marquee rule-double-top rule-double-bottom overflow-hidden bg-[#EDE4D6]/65 py-3.5"
        aria-hidden="true"
      >
        <div className="sponsor-marquee-track items-center gap-10 pr-10">
          {[...marqueeLabels, ...marqueeLabels].map((label, idx) => (
            <div key={`${label}-${idx}`} className="flex shrink-0 items-center gap-10">
              <span className="font-bodoni text-lg font-bold italic tracking-[0.03em] text-[#1E1326]/65">
                {label}
              </span>
              <span className="text-xs text-[#45263F]">&diams;</span>
            </div>
          ))}
        </div>
      </div>

      {/* Historic Print Advertisement Plates */}
      <div className="relative z-10 py-14 sm:py-18" style={{ paddingInline: 'var(--gutter)' }}>
        <div className="divide-y divide-[#1E1326]/20">
          {sponsorTiers.map(({ tier, slots }) => (
            <div key={tier} className="grid items-center gap-6 py-7 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-4">
                <span className="eyebrow-label text-[0.62rem] text-[#45263F]">{tier}</span>
              </div>

              <div
                className={`grid gap-4 md:col-span-8 ${
                  slots.length === 1
                    ? 'grid-cols-1'
                    : slots.length === 2
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : 'grid-cols-1 sm:grid-cols-3'
                }`}
              >
                {slots.map((slot) => (
                  <div
                    key={slot.name}
                    className="frame-engraved group flex h-24 items-center justify-center bg-[#F7F3EB] px-6 transition-colors hover:bg-[#EDE4D6]"
                  >
                    {slot.logo ? (
                      <img
                        src={slot.logo}
                        alt={slot.name}
                        loading="lazy"
                        className="archival-photo max-h-12 w-auto object-contain"
                      />
                    ) : (
                      <div className="text-center">
                        <span className="font-playfair block text-sm font-bold italic text-[#1E1326]/65">
                          Print Advertisement Plate
                        </span>
                        <span className="font-poppins mt-0.5 block text-[0.58rem] uppercase tracking-[0.18em] text-[#6B5A70]">
                          Emblem Pending
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Vintage Broadsheet Box-Ad CTA */}
        <div className="frame-engraved mt-10 flex flex-col items-start justify-between gap-4 bg-[#F7F3EB] p-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <span className="eyebrow-label block text-[0.58rem] text-[#45263F]">
              PATRONAGE INQUIRIES
            </span>
            <p className="font-playfair mt-1 text-xl font-bold text-[#1E1326]">
              Partner with the <span className="italic">9th Edition</span> of SUMUN 2027
            </p>
          </div>
          <button
            type="button"
            data-magnetic=""
            onClick={() => onScrollTo('#contact')}
            className="btn-press btn-press-oxblood py-2.5 px-5 text-[0.64rem]"
          >
            Contact Secretariat
          </button>
        </div>
      </div>
    </section>
  )
}
