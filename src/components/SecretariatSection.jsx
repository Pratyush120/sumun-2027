import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import {
  conference,
  coreSecretariatExecutive,
  coreSecretariatLead,
  financeOffice,
  getMemberRoles,
  secretariatDepartments,
  secretariatStats,
} from '../data/sumunData'
import ArchivalPortrait from './ArchivalPortrait'
import TiltPlate from './TiltPlate'

const DEPT_TABS = ['ALL', ...secretariatDepartments.map((d) => d.name)]

function MiniPassportCard({ member, roleLabel, onInspect }) {
  return (
    <button
      type="button"
      data-cursor="VIEW"
      onClick={() => onInspect(member)}
      className="group flex w-full flex-col items-center text-center sm:w-[104px] lg:w-[108px]"
      aria-label={`Inspect ID card for ${member.name}`}
    >
      <div className="bg-[#F7F3EB] p-[2px] border border-[#1E1326]/45 transition-colors group-hover:border-[#45263F]">
        <div className="h-[108px] w-[86px] lg:h-[115px] lg:w-[92px]">
          <ArchivalPortrait
            src={member.photo}
            name={member.name}
            alt={member.name}
            aspectClass="aspect-[4/5] size-full"
            compact
          />
        </div>
      </div>

      <span className="mt-2 font-playfair text-[11px] font-bold leading-[1.2] text-[#1E1326] transition-colors group-hover:text-[#45263F]">
        {member.name}
      </span>

      <span className="mt-0.5 font-poppins text-[9px] font-semibold uppercase tracking-[0.08em] text-[#45263F] leading-tight">
        {roleLabel}
        {member.tag && (
          <em className="ml-1 font-poppins text-[9px] normal-case italic tracking-normal text-[#45263F]">
            {member.tag}
          </em>
        )}
      </span>

      {member.note && (
        <span className="mt-0.5 font-poppins text-[8.5px] italic leading-tight text-[#6B5A70]">
          {member.note}
        </span>
      )}
    </button>
  )
}

export default function SecretariatSection() {
  const [selectedDept, setSelectedDept] = useState('ALL')
  const [inspected, setInspected] = useState(null)

  useEffect(() => {
    if (!inspected) return
    const onKey = (e) => {
      if (e.key === 'Escape') setInspected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [inspected])

  const visibleDepartments =
    selectedDept === 'ALL'
      ? secretariatDepartments
      : secretariatDepartments.filter((d) => d.name === selectedDept)

  const handleInspect = (member) => {
    const phoneMatch = coreSecretariatLead.find((p) => p.name === member.name)
    setInspected({
      name: member.name,
      photo: member.photo,
      roles: getMemberRoles(member.name),
      phone: phoneMatch?.phone || member.phone || null,
      tel: phoneMatch?.tel || member.tel || null,
    })
  }

  return (
    <section
      id="secretariat"
      className="paper-patina relative overflow-x-clip border-y border-[#1E1326]/25 bg-[color-mix(in_srgb,#EDE4D6_58%,#F7F3EB)] text-[#1E1326]"
      aria-labelledby="secretariat-heading"
    >
      <span aria-hidden="true" className="folio-rail absolute top-28 right-4 hidden lg:flex">
        FOLIO VII &mdash; SECRETARIAT
      </span>

      {/* Top Masthead Header */}
      <div className="rule-double-top rule-double-bottom bg-[#F7F3EB]/80">
        <div
          className="mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3.5"
          style={{ paddingInline: 'var(--gutter)' }}
        >
          <span className="eyebrow-label text-[0.6rem] text-[#45263F]">
            THE SECRETARIAT &bull; 9TH EDITION
          </span>
          <span className="hidden text-[#6B5A70] sm:inline">|</span>
          <span className="eyebrow-label text-[0.6rem] text-[#1E1326]">
            {secretariatStats.uniqueMembers} OFFICERS
          </span>
          <span className="hidden text-[#6B5A70] sm:inline">|</span>
          <span className="eyebrow-label text-[0.6rem] text-[#1E1326]">
            {secretariatStats.departments} DEPARTMENTS
          </span>
          <span className="hidden text-[#6B5A70] sm:inline">|</span>
          <span className="eyebrow-label text-[0.6rem] text-[#45263F]">SUMUN 2027</span>
        </div>
      </div>

      <div
        className="relative z-10 py-14 sm:py-20 lg:py-24"
        style={{ paddingInline: 'var(--gutter)' }}
      >
        <span
          data-parallax="-24"
          aria-hidden="true"
          className="section-numeral absolute top-10 left-[var(--gutter)] text-[7rem] text-[#1E1326]/[0.05] sm:text-[11rem] lg:text-[13rem]"
        >
          VII
        </span>

        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3.5" data-reveal="fade">
              <span className="h-px w-10 bg-[#743B62]" aria-hidden="true" />
              <span className="eyebrow-label text-[#743B62]">{conference.organiser}</span>
            </div>
            <h2
              id="secretariat-heading"
              data-reveal="heading"
              className="font-playfair letterpress-heading mt-3 text-[clamp(2.1rem,4.4vw,3.8rem)] font-bold leading-[1.03]"
            >
              THE <span className="italic font-semibold">Secretariat</span>
            </h2>
          </div>

          <p data-reveal="fade" className="font-poppins max-w-md text-xs italic leading-relaxed text-[#45263F]">
            Click any portrait plate to inspect full credentials across all {secretariatStats.uniqueMembers} officers and {secretariatStats.totalRoles} portfolios.
          </p>
        </div>

        <div className="rule-double-bottom mt-7 mb-10" />

        {/* Tier 1A — Principal Officers (compact centered row, max 180x225px desktop) */}
        <div className="mb-5 text-center">
          <span className="eyebrow-label text-[0.6rem] text-[#45263F]">
            Tier I-A &bull; Principal Officers
          </span>
        </div>

        <div
          data-reveal="stagger-group"
          className="flex flex-wrap justify-center gap-5 lg:gap-8"
        >
          {coreSecretariatLead.map((person) => (
            <article
              key={person.id}
              data-reveal="card"
              className="w-[150px] sm:w-[170px] lg:w-[180px]"
            >
              <TiltPlate maxTilt={4}>
                <button
                  type="button"
                  data-cursor="VIEW"
                  onClick={() => handleInspect(person)}
                  className="group relative flex w-full flex-col text-left"
                >
                  <div className="relative border border-[#743B62]/70 bg-[#F7F3EB] p-[3px]">
                    {/* Corner ticks */}
                    <span aria-hidden="true" className="pointer-events-none absolute -top-px -left-px h-2.5 w-2.5 border-t border-l border-[#1E1326]" />
                    <span aria-hidden="true" className="pointer-events-none absolute -top-px -right-px h-2.5 w-2.5 border-t border-r border-[#1E1326]" />
                    <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-b border-l border-[#1E1326]" />
                    <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b border-r border-[#1E1326]" />

                    <div
                      data-depth-front=""
                      aria-hidden="true"
                      className="stamp-seal absolute -top-2.5 -right-2.5 z-10 grid h-7 w-7 place-items-center rounded-full border border-[#45263F] bg-[#F7F3EB] text-[#45263F]"
                    >
                      <span className="font-bodoni text-[11px] font-bold italic">{person.roman}</span>
                    </div>

                    <div data-depth-bg="">
                      <ArchivalPortrait
                        src={person.photo}
                        name={person.name}
                        alt={`${person.name} — ${person.role}`}
                        aspectClass="aspect-[4/5]"
                        compact
                      />
                    </div>
                  </div>

                  <div
                    data-depth-frame=""
                    className="frame-engraved mt-2.5 bg-[#F7F3EB] px-2.5 py-2.5 text-center"
                  >
                    <span className="font-poppins block text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[#45263F]">
                      {person.role}
                    </span>
                    <h3 className="font-playfair mt-0.5 text-sm font-bold leading-tight text-[#1E1326]">
                      {person.name}
                    </h3>
                  </div>
                </button>

                <a
                  href={person.tel}
                  data-cursor="CALL"
                  className="mt-1.5 flex items-center justify-center gap-1 whitespace-nowrap font-poppins text-[10px] font-medium text-[#45263F] transition-colors hover:text-[#45263F]"
                >
                  <Phone className="h-2.5 w-2.5 text-[#743B62]" strokeWidth={1.8} />
                  <span>{person.phone}</span>
                </a>
              </TiltPlate>
            </article>
          ))}
        </div>

        {/* Tier 1B — Core Secretariat Executive (4 compact plates, max 146x182px desktop) */}
        <div className="mt-12 mb-5 border-t border-[#1E1326]/20 pt-9 text-center">
          <span className="eyebrow-label text-[0.6rem] text-[#45263F]">
            Tier I-B &bull; Core Secretariat
          </span>
        </div>

        <div className="grid grid-cols-2 justify-items-center gap-4 sm:flex sm:flex-wrap sm:justify-center lg:gap-6">
          {coreSecretariatExecutive.map((person) => (
            <article key={person.name} className="w-full max-w-[146px]">
              <TiltPlate maxTilt={4}>
                <button
                  type="button"
                  data-cursor="VIEW"
                  onClick={() => handleInspect(person)}
                  className="group flex w-full flex-col"
                >
                  <div className="border border-[#1E1326]/35 bg-[#F7F3EB] p-[3px]">
                    <div data-depth-bg="">
                      <ArchivalPortrait
                        src={person.photo}
                        name={person.name}
                        alt={`${person.name} — ${person.role}`}
                        aspectClass="aspect-[4/5]"
                        compact
                      />
                    </div>
                  </div>
                  <div
                    data-depth-frame=""
                    className="frame-engraved mt-2 bg-[#F7F3EB] px-2 py-2 text-center"
                  >
                    <span className="font-poppins block text-[8px] font-semibold uppercase tracking-[0.12em] text-[#743B62]">
                      {person.role}
                    </span>
                    <h3 className="font-playfair mt-0.5 text-[13px] font-bold leading-tight text-[#1E1326]">
                      {person.name}
                    </h3>
                  </div>
                </button>
              </TiltPlate>
            </article>
          ))}
        </div>

        {/* Tier 2 — Office of Finance (double-ruled horizontal ribbon with mini inline passport portraits) */}
        <div className="rule-double-top rule-double-bottom mt-12 bg-[#F7F3EB] px-5 py-5 sm:px-8">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <span className="eyebrow-label text-[0.6rem] text-[#45263F]">
              Tier II &bull; Office of Finance
            </span>
            <span className="font-poppins text-[10px] italic text-[#45263F]">
              Treasury &amp; Accounts
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2 md:gap-10">
            {financeOffice.map((member) => (
              <button
                key={member.name}
                type="button"
                data-cursor="VIEW"
                onClick={() => handleInspect(member)}
                className="group flex items-center gap-4 text-left"
              >
                <div className="h-[80px] w-[64px] shrink-0 border border-[#1E1326] bg-[#F7F3EB] p-[2px] sm:h-[95px] sm:w-[76px]">
                  <ArchivalPortrait
                    src={member.photo}
                    name={member.name}
                    alt={member.name}
                    aspectClass="aspect-[4/5] size-full"
                    compact
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline">
                    <span className="font-playfair text-base font-bold text-[#1E1326] transition-colors group-hover:text-[#45263F] sm:text-lg">
                      {member.name}
                    </span>
                    <span className="ledger-dots hidden sm:block" aria-hidden="true" />
                    <span className="ml-2 font-poppins text-[10px] font-semibold uppercase tracking-[0.12em] text-[#45263F] sm:ml-0">
                      {member.role}
                    </span>
                  </div>
                  {member.note && (
                    <p className="mt-0.5 font-poppins text-[10px] italic text-[#6B5A70]">
                      {member.note}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Tier 3 — All 7 Departments (36 role slots as compact passport-ID horizontal bands) */}
        <div className="mt-14">
          <div className="frame-engraved bg-[#F7F3EB] p-5 sm:p-8 lg:p-9">
            <div className="rule-double-bottom mb-5 flex flex-col justify-between gap-2 pb-4 sm:flex-row sm:items-end">
              <div>
                <span className="eyebrow-label block text-[0.58rem] text-[#45263F]">
                  Tier III &bull; Departmental Passport-ID Directory
                </span>
                <h3 className="font-playfair mt-1 text-2xl font-bold text-[#1E1326]">
                  SEVEN <span className="italic font-semibold">Departments</span>
                </h3>
              </div>
              <span className="font-poppins text-[10px] italic text-[#45263F]">
                36 departmental portfolios &bull; Filter below
              </span>
            </div>

            {/* Department Underline Filter Bar */}
            <div
              className="mb-6 flex items-center gap-4 overflow-x-auto border-b border-[#1E1326]/22 pb-px sm:gap-6"
              role="tablist"
              aria-label="Filter secretariat departments"
            >
              {DEPT_TABS.map((tab) => {
                const active = selectedDept === tab
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedDept(tab)}
                    className={`relative shrink-0 pb-2.5 font-poppins text-[10px] font-bold uppercase tracking-[0.14em] transition-colors ${
                      active ? 'text-[#45263F]' : 'text-[#45263F] hover:text-[#1E1326]'
                    }`}
                  >
                    {tab}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#45263F] transition-transform duration-300 ${
                        active ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            {/* Full-width horizontal department bands */}
            <div className="divide-y divide-[#1E1326]/20">
              {visibleDepartments.map((dept) => {
                const count = dept.usg.length + dept.directors.length + dept.deputyDirectors.length
                return (
                  <article
                    key={dept.roman}
                    className="flex flex-col gap-5 py-7 lg:flex-row lg:items-start lg:gap-0"
                  >
                    {/* Desktop left header rail */}
                    <div className="shrink-0 lg:w-[210px] lg:border-r lg:border-[#1E1326]/20 lg:pr-5">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-bodoni text-xl font-bold italic text-[#45263F]">
                          {dept.roman}
                        </span>
                        <h4 className="font-playfair text-xl font-bold leading-tight text-[#1E1326]">
                          {dept.name}
                        </h4>
                      </div>
                      <span className="mt-1 block font-poppins text-[10px] uppercase tracking-[0.14em] text-[#6B5A70]">
                        {count} {count === 1 ? 'Officer' : 'Officers'}
                      </span>
                    </div>

                    {/* Right compact passport-ID strip (3-col grid on mobile, wrap flex on sm+) */}
                    <div className="grid flex-1 grid-cols-3 gap-x-2.5 gap-y-4 sm:flex sm:flex-wrap sm:gap-x-4 sm:gap-y-5 lg:pl-6">
                      {dept.usg.map((m) => (
                        <MiniPassportCard
                          key={`usg-${dept.roman}-${m.name}`}
                          member={m}
                          roleLabel="USG"
                          onInspect={handleInspect}
                        />
                      ))}

                      {dept.directors.map((m) => (
                        <MiniPassportCard
                          key={`dir-${dept.roman}-${m.name}`}
                          member={m}
                          roleLabel="Director"
                          onInspect={handleInspect}
                        />
                      ))}

                      {dept.deputyDirectors.map((m) => (
                        <MiniPassportCard
                          key={`dd-${dept.roman}-${m.name}`}
                          member={m}
                          roleLabel="Deputy Dir."
                          onInspect={handleInspect}
                        />
                      ))}
                    </div>
                  </article>
                )
              })}
            </div>

            {/* Footer Colophon Line */}
            <div className="rule-double-top mt-6 pt-4 text-center">
              <p className="eyebrow-label text-[0.6rem] text-[#45263F]">
                TOTAL SECRETARIAT STRENGTH &mdash; {secretariatStats.uniqueMembers} UNIQUE MEMBERS
                &middot; {secretariatStats.totalRoles} PORTFOLIOS
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Click-to-Enlarge Archival ID Inspection Modal */}
      {inspected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1326]/88 p-5"
          role="dialog"
          aria-modal="true"
          aria-label={`ID Card — ${inspected.name}`}
          data-lenis-prevent=""
          onClick={(e) => {
            if (e.target === e.currentTarget) setInspected(null)
          }}
        >
          <div className="frame-engraved-brass relative w-full max-w-[380px] bg-[#1E1326] p-6 text-center text-[#F7F3EB]">
            <div className="mb-4 flex items-center justify-between border-b border-[#B49A68]/30 pb-3">
              <span className="eyebrow-label text-[9.5px] text-[#B49A68]">
                SUMUN &rsquo;27 &bull; ARCHIVAL ID
              </span>
              <button
                type="button"
                onClick={() => setInspected(null)}
                className="btn-press btn-press-dark py-1 px-3 text-[9.5px]"
              >
                CLOSE &times;
              </button>
            </div>

            <div className="mx-auto w-full max-w-[260px] border border-[#B49A68]/55 bg-[#271931] p-1.5">
              <ArchivalPortrait
                src={inspected.photo}
                name={inspected.name}
                alt={inspected.name}
                aspectClass="aspect-[4/5]"
                dark
              />
            </div>

            <h3 className="font-playfair mt-5 text-2xl font-bold text-[#F7F3EB]">
              {inspected.name}
            </h3>

            <ul className="mt-2 space-y-1">
              {inspected.roles.map((r) => (
                <li key={r} className="font-poppins text-xs text-[#B49A68]">
                  {r}
                </li>
              ))}
            </ul>

            {inspected.tel && (
              <a
                href={inspected.tel}
                data-cursor="CALL"
                className="btn-press btn-press-dark mt-5 py-2 px-4 text-[10px]"
              >
                <Phone className="h-3 w-3" strokeWidth={1.7} />
                {inspected.phone}
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
