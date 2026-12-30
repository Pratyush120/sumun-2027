import { Phone } from 'lucide-react'
import { conference, coreSecretariat, secretariatDepartments } from '../data/sumunData'
import ArchivalPortrait from './ArchivalPortrait'

export default function SecretariatSection() {
  return (
    <section
      id="secretariat"
      className="paper-patina relative overflow-x-clip border-y border-[#1E1813]/25 bg-[#DED0B4] text-[#1E1813]"
      aria-labelledby="secretariat-heading"
    >
      <span aria-hidden="true" className="folio-rail absolute top-28 right-4 hidden lg:flex">
        FOLIO VII &mdash; SECRETARIAT
      </span>

      <div
        className="relative z-10 py-16 sm:py-24 lg:py-28"
        style={{ paddingInline: 'var(--gutter)' }}
      >
        <span
          data-parallax="-24"
          aria-hidden="true"
          className="section-numeral absolute top-10 left-[var(--gutter)] text-[7rem] text-[#1E1813]/[0.05] sm:text-[11rem] lg:text-[13rem]"
        >
          VII
        </span>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3.5" data-reveal="fade">
              <span className="h-px w-10 bg-[#8F6C3A]" aria-hidden="true" />
              <span className="eyebrow-label text-[#8F6C3A]">{conference.organiser}</span>
            </div>
            <h2
              id="secretariat-heading"
              data-reveal="heading"
              className="font-playfair letterpress-heading mt-3 text-[clamp(2.2rem,4.6vw,4rem)] font-bold leading-[1.03]"
            >
              THE <span className="italic font-semibold">Secretariat</span>
            </h2>
          </div>

          <p data-reveal="fade" className="font-poppins max-w-md text-xs italic leading-relaxed text-[#5A4B3C]">
            Stewardship of the 9th Edition at Silicon University, Bhubaneswar.
          </p>
        </div>

        <div className="rule-double-bottom mt-8 mb-12" />

        {/* Tier 1 — 3-column Framed Official Portraits + Engraved Nameplate Plinths */}
        <div
          data-reveal="stagger-group"
          className="grid gap-10 md:grid-cols-3 md:gap-8 lg:gap-10"
        >
          {coreSecretariat.map((person) => (
            <article key={person.id} data-reveal="card" className="group flex flex-col">
              <div className="relative bg-[#EAE0CC] p-3 border border-[#8F6C3A]/60">
                {/* Tiny overlapping monogram seal badge */}
                <div
                  aria-hidden="true"
                  className="absolute -top-3 -right-3 z-10 grid h-10 w-10 place-items-center rounded-full border border-[#64222A] bg-[#F1E8D4] text-[#64222A]"
                >
                  <span className="font-bodoni text-sm font-bold italic">{person.roman}</span>
                </div>

                <ArchivalPortrait
                  src={person.photo}
                  name={person.name}
                  alt={`${person.name} — ${person.role}`}
                  label="Official portrait"
                  aspectClass="aspect-[3/4]"
                />
              </div>

              {/* Engraved Nameplate Plinth */}
              <div className="frame-engraved mt-4 bg-[#F1E8D4] px-5 py-4 text-center">
                <span className="eyebrow-label block text-[0.58rem] text-[#64222A]">
                  {person.role}
                </span>
                <h3 className="font-playfair mt-1 text-xl font-bold text-[#1E1813] sm:text-2xl">
                  {person.name}
                </h3>
                <a
                  href={person.tel}
                  className="mt-2.5 inline-flex items-center gap-2 font-poppins text-xs font-medium tracking-[0.06em] text-[#5A4B3C] transition-colors hover:text-[#64222A]"
                >
                  <Phone className="h-3 w-3 text-[#8F6C3A]" strokeWidth={1.7} />
                  <span>{person.phone}</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Tier 2 — 2-column Printed Magazine Masthead Directory with Dotted Leaders */}
        <div className="mt-16 pt-8">
          <div className="frame-engraved bg-[#F1E8D4] p-6 sm:p-10">
            <div className="rule-double-bottom mb-8 flex flex-col justify-between gap-2 pb-4 sm:flex-row sm:items-end">
              <div>
                <span className="eyebrow-label block text-[0.58rem] text-[#64222A]">
                  Tier II &bull; Organising Secretariat
                </span>
                <h3 className="font-playfair mt-1.5 text-2xl font-bold text-[#1E1813] sm:text-3xl">
                  MASTHEAD &amp; <span className="italic font-semibold">Departments</span>
                </h3>
              </div>
              <span className="font-poppins text-[0.68rem] italic text-[#5A4B3C]">
                Department appointments forthcoming
              </span>
            </div>

            <div className="grid gap-x-12 gap-y-6 md:grid-cols-2">
              {secretariatDepartments.map((dept) => (
                <div key={dept.id} className="border-b border-[#1E1813]/15 pb-4">
                  <div className="flex items-baseline">
                    <span className="font-bodoni mr-3 text-lg font-bold italic text-[#8F6C3A]">
                      {dept.num}
                    </span>
                    <span className="font-playfair text-lg font-bold text-[#1E1813]">
                      {dept.department}
                    </span>
                    <span className="ledger-dots" aria-hidden="true" />
                    <span className="font-poppins shrink-0 text-[0.64rem] italic text-[#64222A]">
                      {dept.lead}
                    </span>
                  </div>
                  <p className="font-poppins mt-1.5 pl-7 text-xs text-[#5A4B3C]">{dept.members}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
