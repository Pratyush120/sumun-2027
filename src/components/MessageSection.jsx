import { secretaryGeneralMessage } from '../data/sumunData'
import ArchivalPortrait from './ArchivalPortrait'

export default function MessageSection() {
  const { headlineLead, headlineAccent, subMotto, paragraphs, author, role, photo } =
    secretaryGeneralMessage

  return (
    <section
      id="message"
      className="paper-patina relative overflow-x-clip border-y border-[#1E1326]/25 bg-[color-mix(in_srgb,#F1D0FF_58%,#FAEFFF)] text-[#1E1326]"
      aria-labelledby="message-heading"
    >
      <span aria-hidden="true" className="folio-rail absolute top-28 right-4 hidden lg:flex">
        FOLIO III &mdash; DISPATCH
      </span>

      <div
        className="relative z-10 py-16 sm:py-24 lg:py-28"
        style={{ paddingInline: 'var(--gutter)' }}
      >
        {/* Cotton Letterhead Sheet with 3D hinged desk unfold */}
        <div className="letterhead-perspective">
        <div className="letterhead-hinge frame-engraved relative mx-auto max-w-5xl bg-[#FEFEFE] p-6 sm:p-12 lg:p-16">
          {/* Angled Oxblood Official Seal Stamp overlapping top-right (counter-parallax) */}
          <div
            aria-hidden="true"
            className="stamp-seal pointer-events-none absolute top-5 right-5 z-10 hidden rotate-[6deg] opacity-85 sm:block"
          >
            <div className="grid h-24 w-24 place-items-center rounded-full border-2 border-[#6B1F5A] p-1 text-center text-[#6B1F5A]">
              <div className="flex size-full flex-col items-center justify-center rounded-full border border-dashed border-[#6B1F5A]/75 px-1">
                <span className="font-poppins text-[0.46rem] font-bold tracking-[0.18em]">
                  SUMUN 2027
                </span>
                <span className="font-bodoni text-base font-bold italic leading-none">IX</span>
                <span className="font-poppins text-[0.42rem] font-bold tracking-[0.16em]">
                  OFFICIAL SEAL
                </span>
              </div>
            </div>
          </div>

          {/* Official Dispatch Masthead */}
          <div className="rule-double-bottom pb-4 pr-0 sm:pr-28">
            <span className="eyebrow-label block text-[0.58rem] text-[#6B1F5A]">
              OFFICE OF THE SECRETARY GENERAL &bull; DISPATCH NO. IX &bull; 29&ndash;30 JANUARY 2027
            </span>
            <h2
              id="message-heading"
              data-reveal="heading"
              className="font-playfair letterpress-heading mt-3 text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.06]"
            >
              {headlineLead}{' '}
              <span className="font-bodoni font-bold italic text-[#6B1F5A]">{headlineAccent}</span>
            </h2>
            <p className="font-poppins mt-2 text-xs italic text-[#4F3B5C]">{subMotto}</p>
          </div>

          {/* Letter Body + Portrait Dispatch Column */}
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Oxblood 1px vertical margin rule */}
            <div data-cursor="READ" className="border-l border-[#6B1F5A]/65 pl-5 sm:pl-8 lg:col-span-8">
              <div className="space-y-5" data-reveal="fade">
                {paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={`font-poppins text-[0.94rem] leading-[1.85] text-[#1E1326]/92 ${
                      idx === 0 ? 'editorial-dropcap' : ''
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Cabinet-Card Portrait & Italic Signature */}
            <div className="flex flex-col justify-between lg:col-span-4">
              <div className="flex items-start gap-4">
                <div className="h-[95px] w-[76px] shrink-0 sm:h-[105px] sm:w-[84px]">
                  <ArchivalPortrait
                    src={photo}
                    name={author}
                    alt={`${author} — ${role}`}
                    aspectClass="aspect-[4/5] size-full"
                    compact
                  />
                </div>
                <div className="border-t border-[#1E1326]/30 pt-2">
                  <span className="eyebrow-label block text-[0.54rem] text-[#73398B]">
                    Signed &amp; Sealed
                  </span>
                  <p className="font-playfair mt-0.5 text-lg font-bold italic text-[#1E1326]">
                    {author}
                  </p>
                  <p className="font-poppins mt-0.5 text-[0.7rem] italic leading-snug text-[#4F3B5C]">
                    {role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}
