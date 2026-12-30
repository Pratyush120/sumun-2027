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
        dark ? 'border border-[#E7ACFF]/55 bg-[#1F1915]' : 'border border-[#1E1326]/45 bg-[#F1D0FF]'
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
            dark ? 'bg-[#1F1915] text-[#FAEFFF]/75' : 'bg-[#F1D0FF] text-[#4F3B5C]'
          }`}
        >
          <span
            className={`font-bodoni font-bold italic leading-none tracking-tight ${
              dark ? 'text-[#DD88FF]/80' : 'text-[#6B1F5A]/85'
            } text-xl`}
          >
            {initials}
          </span>
          <span
            className={`mt-1 block h-px w-5 ${
              dark ? 'bg-[#E7ACFF]/45' : 'bg-[#1E1326]/25'
            }`}
            aria-hidden="true"
          />
        </div>
      ) : (
        <div
          className={`flex size-full flex-col items-center justify-between p-3 text-center ${
            dark ? 'bg-[#1F1915] text-[#FAEFFF]/75' : 'bg-[#F1D0FF] text-[#4F3B5C]'
          }`}
        >
          <span
            className={`eyebrow-label text-[0.48rem] tracking-[0.2em] ${
              dark ? 'text-[#E7ACFF]' : 'text-[#6B1F5A]'
            }`}
          >
            SUMUN &rsquo;27
          </span>

          <div className="relative flex flex-col items-center justify-center">
            <span
              className={`font-bodoni text-3xl font-bold italic leading-none tracking-tight ${
                dark ? 'text-[#DD88FF]/75' : 'text-[#6B1F5A]/80'
              }`}
            >
              {initials}
            </span>
          </div>

          <span
            className={`font-poppins text-[0.52rem] italic leading-tight ${
              dark ? 'text-[#FAEFFF]/50' : 'text-[#6E567D]'
            }`}
          >
            {label}
          </span>
        </div>
      )}
    </div>
  )
}
