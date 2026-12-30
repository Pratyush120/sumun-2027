import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, CalendarPlus, X } from 'lucide-react'
import { chapters, committees, registrationForms } from './content'

const titles = {
  register: ['Register ', 'Now'],
  committees: ['The ', 'Chambers'],
  secretariat: ['The ', 'Secretariat'],
  schedule: ['Conference ', 'Schedule'],
  menu: ['SUMUN ', '’27'],
}

function Registration() {
  return (
    <>
      <p className="font-poppins">Choose your affiliation to open the corresponding delegate registration form.</p>
      <div className="mt-7 grid gap-3">
        {registrationForms.map(({ label, url }) => /^https?:\/\//i.test(url ?? '') ? (
          <a className="choice font-poppins" key={label} href={url} target="_blank" rel="noopener noreferrer">
            {label}<ArrowUpRight size={20} />
          </a>
        ) : (
          <button className="choice font-poppins" key={label} disabled>{label}<small className="font-poppins italic">Link pending</small></button>
        ))}
      </div>
    </>
  )
}

function Schedule() {
  return (
    <>
      <p className="font-poppins italic">Silicon University, Bhubaneswar, Odisha</p>
      <dl className="divide-y divide-ink/20">
        <div>
          <dt className="font-playfair font-bold">Friday, 29 January <span className="font-bodoni font-bold italic">2027</span></dt>
          <dd className="font-poppins">Conference day one</dd>
        </div>
        <div>
          <dt className="font-playfair font-bold">Saturday, 30 January <span className="font-bodoni font-bold italic">2027</span></dt>
          <dd className="font-poppins">Conference day two</dd>
        </div>
      </dl>
      <a className="pill dark-pill font-poppins" href="/sumun-2027.ics" download><CalendarPlus /> Add to calendar</a>
    </>
  )
}

export default function Panel({ panel, close, open, goTo }) {
  const dialog = useRef(null)
  useLayoutEffect(() => {
    const el = dialog.current
    el.showModal()
    return () => el.close()
  }, [])

  const [lead, accent] = titles[panel]
  const isBrandHeading = panel === 'menu'

  return (
    <dialog ref={dialog} aria-labelledby="panel-heading" className="sheet grain bg-paper text-ink" data-lenis-prevent=""
      onCancel={e => { e.preventDefault(); close() }}
      onClick={e => { if (e.target === e.currentTarget) close() }}>
      <div className="sheet-content min-h-full">
        <div className="flex items-center justify-between border-b border-ink/20 pb-5">
          <span className="metadata font-poppins">
            9th Edition &mdash; <span className="font-bodoni font-bold italic text-sm tracking-normal">2027</span>
          </span>
          <button className="grid size-11 place-items-center rounded-full border border-ink/25 hover:bg-ink/5" onClick={close} aria-label="Close">
            <X size={20} />
          </button>
        </div>
        <h2 id="panel-heading" className={isBrandHeading ? 'font-bodoni font-bold' : 'font-playfair font-bold'}>
          {lead}<span className="italic font-bold">{accent}</span>
        </h2>
        {panel === 'menu' && (
          <nav className="grid" aria-label="Mobile navigation">
            {chapters.map(({ name }, i) => (
              <button className="menu-item font-playfair font-bold" key={name} onClick={() => { if (i === 3) open('schedule'); else { close(); goTo(i) } }}>{name}</button>
            ))}
            <button className="pill dark-pill font-poppins mt-8 justify-self-start" onClick={() => open('register')}>Register Now <ArrowUpRight /></button>
          </nav>
        )}
        {panel === 'register' && <Registration />}
        {panel === 'committees' && (
          <dl className="divide-y divide-ink/20">
            {committees.map(([name, full]) => (
              <div key={name}>
                <dt className="font-poppins font-semibold">{name}</dt>
                <dd className="font-poppins">{full}</dd>
              </div>
            ))}
          </dl>
        )}
        {panel === 'secretariat' && (
          <>
            <p className="font-poppins">Meta Academics Cell organises the ninth edition of Silicon University Model United Nations in <em className="italic">Bhubaneswar</em>.</p>
            <dl className="divide-y divide-ink/20">
              <div>
                <dt className="font-playfair font-bold">Pratyush Mohanty</dt>
                <dd className="font-poppins italic">Deputy Secretary-General</dd>
              </div>
            </dl>
          </>
        )}
        {panel === 'schedule' && <Schedule />}
        {(panel === 'committees' || panel === 'secretariat') && (
          <button className="pill dark-pill font-poppins" onClick={() => open('register')}>Register Now <ArrowUpRight /></button>
        )}
      </div>
    </dialog>
  )
}
