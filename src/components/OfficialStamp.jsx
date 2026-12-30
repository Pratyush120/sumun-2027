import { useId, useMemo } from 'react'

// Deterministic Mulberry32 PRNG so ink speckles never flicker across renders
function createSeededRandom(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function generateDistressShapes(seed = 202709) {
  const rand = createSeededRandom(seed)
  const dots = []
  // ~115 organic tiny dry-ink speckles letting paper stock peek through
  for (let i = 0; i < 115; i++) {
    const cx = 10 + rand() * 220
    const cy = 10 + rand() * 220
    const r = 0.55 + rand() * 1.35
    const gray = Math.floor(20 + rand() * 150) // dark = more knockout, mid-gray = subtle dry spot
    dots.push({ cx: cx.toFixed(1), cy: cy.toFixed(1), r: r.toFixed(2), fill: `rgb(${gray},${gray},${gray})` })
  }
  // Micro-scratches across the rubber pad
  const scratches = []
  for (let i = 0; i < 12; i++) {
    const x1 = 18 + rand() * 204
    const y1 = 18 + rand() * 204
    const angle = rand() * Math.PI * 2
    const len = 3 + rand() * 9
    const x2 = x1 + Math.cos(angle) * len
    const y2 = y1 + Math.sin(angle) * len
    scratches.push({
      x1: x1.toFixed(1),
      y1: y1.toFixed(1),
      x2: x2.toFixed(1),
      y2: y2.toFixed(1),
      w: (0.6 + rand() * 0.8).toFixed(2),
    })
  }
  return { dots, scratches }
}

/**
 * Reusable authentic rubber-pad diplomatic seal SVG.
 * Uses a lightweight deterministic SVG <mask> (no feTurbulence / filter: blur)
 * for crisp 60 FPS dry-spot letterpress grain on desktop and mobile Safari/Chrome.
 */
export default function OfficialStamp({
  className = 'h-[178px] w-[178px] sm:h-[224px] sm:w-[224px]',
  tilt = true,
  knockoutFill = '#FAEFFF',
}) {
  const uid = useId().replace(/:/g, '')
  const maskId = `stamp-distress-${uid}`
  const textMaskId = `stamp-text-distress-${uid}`
  const topArcId = `stamp-top-arc-${uid}`
  const botArcId = `stamp-bot-arc-${uid}`

  const { dots, scratches } = useMemo(() => generateDistressShapes(202709), [])

  return (
    <svg
      viewBox="0 0 240 240"
      className={`select-none ${tilt ? '-rotate-[7deg]' : ''} ${className}`}
      style={{ mixBlendMode: 'multiply' }}
      role="img"
      aria-label="Official Seal — Silicon University Model United Nations 9th Edition, 29–30 January 2027"
    >
      <defs>
        {/* Ring mask: distressed ink speckles + transparent center plaque knockout */}
        <mask id={maskId}>
          <rect x="0" y="0" width="240" height="240" fill="white" />
          {/* Transparent knockout strip behind center plaque so tinted rag paper shows cleanly */}
          <rect x="40" y="99" width="160" height="42" fill="black" />
          <ellipse cx="30" cy="48" rx="18" ry="10" fill="rgb(135,135,135)" transform="rotate(-38 30 48)" />
          <ellipse cx="212" cy="186" rx="16" ry="9" fill="rgb(145,145,145)" transform="rotate(-36 212 186)" />
          <ellipse cx="188" cy="34" rx="12" ry="6" fill="rgb(165,165,165)" transform="rotate(32 188 34)" />
          {dots.map((d, i) => (
            <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill={d.fill} />
          ))}
          {scratches.map((s, i) => (
            <line
              key={`sc-${i}`}
              x1={s.x1}
              y1={s.y1}
              x2={s.x2}
              y2={s.y2}
              stroke="rgb(95,95,95)"
              strokeWidth={s.w}
            />
          ))}
        </mask>

        {/* Banner mask: same distressed ink speckles WITHOUT knocking out center banner text */}
        <mask id={textMaskId}>
          <rect x="0" y="0" width="240" height="240" fill="white" />
          {dots.map((d, i) => (
            <circle key={`t-${i}`} cx={d.cx} cy={d.cy} r={d.r} fill={d.fill} />
          ))}
          {scratches.map((s, i) => (
            <line
              key={`tsc-${i}`}
              x1={s.x1}
              y1={s.y1}
              x2={s.x2}
              y2={s.y2}
              stroke="rgb(95,95,95)"
              strokeWidth={s.w}
            />
          ))}
        </mask>

        {/* Top rim arc (clockwise, centered at 12 o'clock, upright reading L -> R) */}
        <path
          id={topArcId}
          d="M 33,120 A 87,87 0 1,1 207,120"
          fill="none"
        />

        {/* Bottom rim arc (counter-clockwise, centered at 6 o'clock, upright reading L -> R) */}
        <path
          id={botArcId}
          d="M 27,120 A 93,93 0 0,0 213,120"
          fill="none"
        />
      </defs>

      <g mask={`url(#${maskId})`}>
        {/* 1. Outermost worn thick ring (broken slightly in 4 hairline spots) */}
        <circle
          cx="120"
          cy="120"
          r="109"
          fill="none"
          stroke="#6B1F5A"
          strokeWidth="3.2"
          strokeDasharray="162 2.2 144 1.8 188 2.4 176 2"
        />

        {/* 2. Delicate beaded / notched security border ring */}
        <circle
          cx="120"
          cy="120"
          r="101.5"
          fill="none"
          stroke="#73398B"
          strokeWidth="1.5"
          strokeDasharray="2 3.5"
        />

        {/* 3. Crisp inner double hairline rings framing the circular text track */}
        <circle cx="120" cy="120" r="76" fill="none" stroke="#6B1F5A" strokeWidth="1" />
        <circle cx="120" cy="120" r="72" fill="none" stroke="#6B1F5A" strokeWidth="1.4" />

        {/* 4. Curved rim lettering (both upright L -> R, clear of horizontal center plaque) */}
        <text
          fill="#6B1F5A"
          fontFamily="Poppins, system-ui, sans-serif"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="1.35"
        >
          <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
            SILICON UNIVERSITY &middot; BHUBANESWAR
          </textPath>
        </text>

        <text
          fill="#73398B"
          fontFamily="Poppins, system-ui, sans-serif"
          fontSize="8.6"
          fontWeight="600"
          letterSpacing="1.6"
        >
          <textPath href={`#${botArcId}`} startOffset="50%" textAnchor="middle">
            META ACADEMICS CELL &middot; ODISHA
          </textPath>
        </text>

        {/* Left & Right 4-point diplomatic compass stars at 9 & 3 o'clock */}
        <path d="M 31,120 L 34,117 L 37,120 L 34,123 Z" fill="#C952A8" />
        <path d="M 203,120 L 206,117 L 209,120 L 206,123 Z" fill="#C952A8" />

        {/* Upper inner arc: OFFICIAL SEAL + micro star divider */}
        <text
          x="120"
          y="74"
          textAnchor="middle"
          fill="#6B1F5A"
          fontFamily="Poppins, system-ui, sans-serif"
          fontSize="7.4"
          fontWeight="700"
          letterSpacing="2.1"
        >
          OFFICIAL SEAL
        </text>
        <text
          x="120"
          y="85"
          textAnchor="middle"
          fill="#C952A8"
          fontSize="7"
          letterSpacing="3"
        >
          &#10022; &#10022; &#10022;
        </text>

        {/* Lower inner arc: bold serif — IX — & italic SUMUN '27 */}
        <text
          x="120"
          y="164"
          textAnchor="middle"
          fill="#6B1F5A"
          fontFamily="'Bodoni Moda', Georgia, serif"
          fontSize="17"
          fontWeight="700"
          fontStyle="italic"
          letterSpacing="1.4"
        >
          &mdash; IX &mdash;
        </text>
        <text
          x="120"
          y="177"
          textAnchor="middle"
          fill="#73398B"
          fontFamily="'Playfair Display', Georgia, serif"
          fontSize="8.5"
          fontStyle="italic"
          letterSpacing="1.2"
        >
          SUMUN &rsquo;27
        </text>
      </g>

      {/* Center banner rules & hero lockup (rendered over transparent paper knockout) */}
      <g mask={`url(#${textMaskId})`}>
        <line x1="36" y1="99" x2="204" y2="99" stroke="#6B1F5A" strokeWidth="1.5" />
        <line x1="36" y1="102" x2="204" y2="102" stroke="#73398B" strokeWidth="0.75" />
        <line x1="36" y1="138" x2="204" y2="138" stroke="#73398B" strokeWidth="0.75" />
        <line x1="36" y1="141" x2="204" y2="141" stroke="#6B1F5A" strokeWidth="1.5" />

        <text
          x="120"
          y="117.5"
          textAnchor="middle"
          fill="#6B1F5A"
          fontFamily="'Playfair Display', Georgia, serif"
          fontSize="13.5"
          fontWeight="700"
          letterSpacing="2.0"
        >
          9TH EDITION
        </text>
        <text
          x="120"
          y="132.5"
          textAnchor="middle"
          fill="#1E1326"
          fontFamily="'Bodoni Moda', Georgia, serif"
          fontSize="11.2"
          fontWeight="700"
          letterSpacing="1.0"
          style={{ fontVariantNumeric: 'lining-nums tabular-nums', fontFeatureSettings: '"lnum" 1, "tnum" 1, "onum" 0' }}
        >
          29&ndash;30 JAN 2027
        </text>
      </g>
    </svg>
  )
}
