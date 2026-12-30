import { useState } from 'react'

/**
 * 19th-century cabinet-card / archival portrait plate.
 * Zero rounded corners, crisp engraved frame, sepia warmth.
 */
export default function ArchivalPortrait({
  src,
  alt = '',
  name = '',
  label = 'Portrait forthcoming',
  aspectClass = 'aspect-[3/4]',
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
      className={`group relative overflow-hidden ${
        dark
          ? 'frame-engraved-brass bg-[#1F1915]'
          : 'frame-engraved bg-[#DED0B4]'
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
      ) : (
        <div
          className={`flex size-full flex-col items-center justify-between p-5 text-center ${
            dark ? 'bg-[#1F1915] text-[#EAE0CC]/75' : 'bg-[#DED0B4] text-[#5A4B3C]'
          }`}
        >
          <span
            className={`eyebrow-label text-[0.56rem] tracking-[0.24em] ${
              dark ? 'text-[#B08B52]' : 'text-[#64222A]'
            }`}
          >
            SUMUN &rsquo;27
          </span>

          <div className="relative flex flex-col items-center justify-center">
            <svg
              viewBox="0 0 120 140"
              className={`w-24 opacity-25 transition-transform duration-700 group-hover:scale-105 ${
                dark ? 'text-[#EAE0CC]' : 'text-[#1E1813]'
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              aria-hidden="true"
            >
              <circle cx="60" cy="44" r="22" />
              <path d="M18 128c0-28 19-46 42-46s42 18 42 46" />
              <path d="M60 12v8M12 68h96" opacity="0.4" />
            </svg>
            <span
              className={`font-bodoni absolute inset-0 flex items-center justify-center pt-5 text-2xl font-bold italic tracking-tight ${
                dark ? 'text-[#EAE0CC]/55' : 'text-[#1E1813]/50'
              }`}
            >
              {initials}
            </span>
          </div>

          <span
            className={`font-poppins text-[0.6rem] italic tracking-[0.06em] ${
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
