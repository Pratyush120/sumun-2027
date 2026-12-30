import { ArrowDown, ArrowUpRight, Menu } from 'lucide-react'
import { chapters } from './content'

export function Navbar({ goTo, open, active }) {
  return (
    <header className="masthead grain fixed inset-x-0 top-0 z-20 flex items-center justify-between border-b border-[#141413]/15 text-ink" data-dusk={active === 3}>
      <button className="brand font-bodoni flex items-center" aria-label="SUMUN ’27 home" onClick={() => goTo(0)}>
        <img src="/emblem.svg" alt="" />
        <span className="brand-wordmark">
          <span className="font-bold">SUMUN</span>{' '}
          <span className="brand-year font-bold italic">&rsquo;27</span>
        </span>
      </button>
      <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center lg:flex" aria-label="Main">
        {chapters.map(({ name }, i) => (
          <button key={name} className="nav-link font-poppins" onClick={() => i === 3 ? open('schedule') : goTo(i)} aria-current={active === i ? 'step' : undefined}>
            {name}
          </button>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <button className="pill dark-pill nav-cta font-poppins" onClick={() => open('register')}>Register Now <ArrowUpRight /></button>
        <button className="grid size-10 place-items-center lg:hidden" aria-label="Open menu" aria-haspopup="dialog" onClick={() => open('menu')}>
          <Menu strokeWidth={1.55} />
        </button>
      </div>
    </header>
  )
}

export function Footer({ active, goTo, ring, open }) {
  const atEnd = active === chapters.length - 1
  return (
    <footer className="chrome absolute inset-x-0 bottom-0 z-10 flex items-center justify-between text-paper">
      <button className="explore font-poppins flex items-center gap-3" onClick={() => atEnd ? open('schedule') : goTo(active + 1)}
        aria-label={atEnd ? 'View schedule' : 'Scroll to next chapter'}>
        <ArrowDown size={21} strokeWidth={1.4} className={atEnd ? '-rotate-[135deg]' : ''} />
        <span className="metadata font-poppins hidden sm:block">{atEnd ? 'View Schedule' : 'Scroll to explore'}</span>
      </button>
      <nav className="nodes absolute left-1/2 flex -translate-x-1/2 items-center" aria-label="Chapters">
        {chapters.map(({ numeral, name }, i) => (
          <button key={numeral} aria-label={'Chapter ' + numeral + ' — ' + name}
            aria-current={active === i ? 'step' : undefined} onClick={() => goTo(i)} className="node">
            <span className="font-bodoni font-bold">{numeral}</span>
          </button>
        ))}
      </nav>
      <div className="edition relative grid place-content-center text-center" aria-label="Edition nine">
        <svg className="absolute inset-0 size-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true" fill="none">
          <circle cx="50" cy="50" r="48" stroke="currentColor" opacity=".6" strokeWidth="1" />
          <circle ref={ring} cx="50" cy="50" r="48" stroke="#e1bb81" strokeWidth="2.6" pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
        </svg>
        <span className="font-poppins">EDITION</span><strong className="font-bodoni font-bold italic">IX</strong>
      </div>
    </footer>
  )
}
