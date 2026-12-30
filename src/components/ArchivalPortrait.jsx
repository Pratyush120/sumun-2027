import { useState } from 'react'

/**
 * Compact 4:5 archival portrait plate.
 * - Preserves natural color with only a subtle warm resting tint that warms to natural on hover.
 * - Cleanly hides missing/errored <img> tags and shows an engraved Bodoni Moda initials monogram.
 * - Supports `compact` mode for passport-ID mini holders (64x80px to 92x115px).
 */
export default function ArchivalPortrait({
  src,
  alt = '',
  name = '',
  label = 'Portrait pending',
  aspectClass = 'aspect-[4/5]',
  compact = false,
  dark = false,
  className = '',
}) {
  const [failed, setFailed] = useState(false)
  const hasImage = Boolean(src) && !failed

  const initials = name
    ? name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0])
        .join('')
        .toUpperCase()
    : 'IX'

  return (
    <div
      className={`group photo-window relative overflow-hidden ${
        dark ? 'border border-[#B08B52]/55 bg-[#1F1915]' : 'border border-[#1E1813]/45 bg-[#DED0B4]'
      } ${aspectClass} ${className}`}
    >
      {hasImage ? (
        <img
          src={src}
          alt={alt || name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="archival-photo size-full object-cover object-top"
        />
      ) : compact ? (
        <div
          className={`flex size-full flex-col items-center justify-center p-1.5 text-center ${
            dark ? 'bg-[#1F1915] text-[#EAE0CC]/75' : 'bg-[#DED0B4] text-[#5A4B3C]'
          }`}
        >
          <span
            className={`font-bodoni font-bold italic leading-none tracking-tight ${
              dark ? 'text-[#E6B24C]/80' : 'text-[#64222A]/85'
            } text-xl`}
          >
            {initials}
          </span>
          <span
            className={`mt-1 block h-px w-5 ${
              dark ? 'bg-[#B08B52]/45' : 'bg-[#1E1813]/25'
            }`}
            aria-hidden="true"
          />
        </div>
      ) : (
        <div
          className={`flex size-full flex-col items-center justify-between p-3 text-center ${
            dark ? 'bg-[#1F1915] text-[#EAE0CC]/75' : 'bg-[#DED0B4] text-[#5A4B3C]'
          }`}
        >
          <span
            className={`eyebrow-label text-[0.48rem] tracking-[0.2em] ${
              dark ? 'text-[#B08B52]' : 'text-[#64222A]'
            }`}
          >
            SUMUN &rsquo;27
          </span>

          <div className="relative flex flex-col items-center justify-center">
            <span
              className={`font-bodoni text-3xl font-bold italic leading-none tracking-tight ${
                dark ? 'text-[#E6B24C]/75' : 'text-[#64222A]/80'
              }`}
            >
              {initials}
            </span>
          </div>

          <span
            className={`font-poppins text-[0.52rem] italic leading-tight ${
              dark ? 'text-[#EAE0CC]/50' : 'text-[#7C6B57]'
            }`}
          >
            {label}
          </span>
        </div>
      )}
    </div>
  )
}
