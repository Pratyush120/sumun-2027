import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { chapters } from './content'
import { useJourney } from './useJourney'
import Curtain from './Curtain'
import { Navbar, Footer } from './Chrome'
import Panel from './Panel'
import SunsetAtmosphere from './SunsetAtmosphere'

function renderInlineSegments(segments) {
  return segments.map((seg, idx) => {
    if (seg.year) {
      return (
        <span key={idx} className="inline-year font-bodoni font-bold italic">
          {seg.text}
        </span>
      )
    }
    if (seg.italic) {
      return (
        <em key={idx} className="font-poppins italic font-medium">
          {seg.text}
        </em>
      )
    }
    return <span key={idx}>{seg.text}</span>
  })
}

export default function App({ reduced, isMobile }) {
  const container = useRef(null)
  const [panel, setPanel] = useState(null)
  const [loading, setLoading] = useState(!reduced)
  const { active, stage, video, ring, atmosphere, goTo, lenis, useStill, onVideoError } = useJourney(container, reduced, isMobile)
  const intro = loading && !reduced
  const locked = Boolean(panel || intro)

  useLayoutEffect(() => {
    if (reduced) setLoading(false)
    if (!lenis || !locked) return
    lenis.stop()
    return () => lenis.start()
  }, [lenis, locked, reduced])

  return (
    <>
      <div inert={intro}>
        <Navbar active={active} goTo={goTo} open={setPanel} />
        <main ref={container} aria-label="SUMUN 2027">
          <div
            ref={stage}
            className="stage grain relative isolate overflow-hidden bg-ink text-paper"
            data-side={active % 2 ? 'right' : 'left'}
            data-chapter={active}
          >
            {useStill ? (
              <div className="still-stack absolute inset-0" aria-hidden="true">
                {chapters.map(({ numeral, still }, i) => (
                  <img
                    key={numeral}
                    className="stage-still absolute inset-0 size-full object-cover"
                    data-active={active === i}
                    src={still}
                    alt=""
                    decoding={i === 0 ? 'sync' : 'async'}
                    fetchPriority={i === 0 ? 'high' : 'auto'}
                  />
                ))}
              </div>
            ) : (
              <video ref={video} className="absolute inset-0 size-full object-cover" src="/hero-master.mp4"
                poster="/hero-poster.jpg" muted playsInline preload="auto" aria-hidden="true" onError={onVideoError} />
            )}
            <SunsetAtmosphere ref={atmosphere} />
            <div className="shading absolute inset-0" />
            {chapters.map(({ numeral, eyebrow, title, body, bodySecond, committeesLine, action, panel: destination }, i) => {
              const Heading = i === 0 ? 'h1' : 'h2'
              return (
                <section className="chapter absolute" data-chapter={i} key={numeral} aria-hidden={active !== i} inert={active !== i}>
                  <span className="chapter-numeral font-bodoni font-bold italic" aria-hidden="true">{numeral}</span>
                  <div className="eyebrow metadata font-poppins flex items-center">
                    <span className="eyebrow-text">
                      {eyebrow.map((seg, idx) => (
                        <span key={idx} className={seg.year ? 'inline-year font-bodoni font-bold italic' : seg.italic ? 'italic font-medium' : ''}>
                          {seg.text}{idx < eyebrow.length - 1 ? ' ' : ''}
                        </span>
                      ))}
                    </span>
                  </div>
                  <Heading className="headline font-playfair font-bold uppercase">
                    {title.map((parts, lineIdx) => (
                      <span key={lineIdx} className="headline-line block" style={{ '--line-index': lineIdx }}>
                        <span className="headline-inner block">
                          {parts.map((part, partIdx) => (
                            <span key={partIdx} className={part.italic ? 'italic font-bold headline-accent' : 'font-bold'}>
                              {part.text}{partIdx < parts.length - 1 ? ' ' : ''}
                            </span>
                          ))}
                        </span>
                      </span>
                    ))}
                  </Heading>
                  <div className="chapter-copy font-poppins">
                    {body && <p>{renderInlineSegments(body)}</p>}
                    {committeesLine && (
                      <p className="committees-line font-poppins font-semibold">{committeesLine}</p>
                    )}
                    {bodySecond && <p className={body || committeesLine ? 'mt-1' : ''}>{bodySecond}</p>}
                  </div>
                  <button className="pill hero-cta font-poppins" onClick={() => setPanel(destination)}>
                    {action}<ArrowUpRight />
                  </button>
                </section>
              )
            })}
            <Footer active={active} goTo={goTo} ring={ring} open={setPanel} />
          </div>
        </main>
      </div>
      {intro && <Curtain video={video} onFinish={() => setLoading(false)} />}
      {panel && <Panel panel={panel} close={() => setPanel(null)} open={setPanel} goTo={goTo} />}
    </>
  )
}
