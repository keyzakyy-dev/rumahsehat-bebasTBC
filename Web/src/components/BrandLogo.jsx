import React, { useId } from 'react'

export default function BrandLogo({ variant = 'light', compact = false }) {
  const uid = useId().replace(/:/g, '')
  const isDark = variant === 'dark'

  const houseStroke = isDark ? '#FFFFFF' : '#00172F'
  const fillGradId = `rs-fill-${uid}`
  const mintGradId = `rs-mint-${uid}`

  return (
    <span className="inline-flex items-center gap-2 select-none sm:gap-2.5">
      {/* Minimalist Geometric Emblem: Open-Air House + Cross-Ventilation Mint Waves + Sunlit Dot */}
      <svg
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 transition-transform duration-200 group-hover:scale-[1.04] ${
          compact ? 'h-7 w-7 sm:h-8 sm:w-8' : 'h-8 w-8 sm:h-10 sm:w-10'
        }`}
      >
        <defs>
          <linearGradient id={fillGradId} x1="20" y1="8" x2="20" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#01EA75" stopOpacity={isDark ? '0.24' : '0.22'} />
            <stop offset="100%" stopColor="#00C763" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id={mintGradId} x1="5" y1="24" x2="27" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#01EA75" />
            <stop offset="100%" stopColor={isDark ? '#01EA75' : '#00A854'} />
          </linearGradient>
        </defs>

        {/* Soft luminous sunlit interior wash */}
        <path
          d="M11 17.5 L20.5 9.2 L30 17.5 V30.2 C30 31.8 28.8 33 27.2 33 H13.5 C12 33 11 31.9 11 30.4 V17.5 Z"
          fill={`url(#${fillGradId})`}
        />

        {/* Crisp pitched roofline */}
        <path
          d="M6.2 18.4 L19.1 7.3 C19.9 6.6 21.1 6.6 21.9 7.3 L34.8 18.4"
          stroke={houseStroke}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Right wall curving cleanly into base (left side intentionally open for fresh air) */}
        <path
          d="M30.5 15.2 V29.8 C30.5 31.8 28.9 33.4 26.9 33.4 H14.2"
          stroke={houseStroke}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Flowing cross-ventilation fresh-air curves */}
        <path
          d="M5.5 23.2 C10.4 23.2 12.6 19.6 17.6 19.6 C20.8 19.6 22.8 20.6 25.2 20.2"
          stroke={`url(#${mintGradId})`}
          strokeWidth="2.7"
          strokeLinecap="round"
        />
        <path
          d="M8.8 28.2 C12.8 28.2 14.8 25.4 18.8 25.4 C21.2 25.4 22.8 26.1 24.6 25.8"
          stroke={`url(#${mintGradId})`}
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.88"
        />

        {/* Sunlit skylight accent dot */}
        <circle cx="24.2" cy="14.2" r="2.2" fill="#01EA75" />
      </svg>

      {/* Clean Editorial Outfit Wordmark */}
      <span className="flex flex-col text-left">
        <span
          className={`font-display font-semibold leading-none tracking-[-0.03em] whitespace-nowrap ${
            compact ? 'text-[13.5px] sm:text-[15.5px]' : 'text-[16px] sm:text-[18.5px]'
          }`}
        >
          <span className={isDark ? 'text-white' : 'text-[#00172F]'}>Rumah </span>
          <span className={isDark ? 'text-[#01EA75]' : 'text-[#00C763]'}>Sehat</span>
        </span>
        <span
          className={`mt-[2.5px] font-display font-semibold uppercase leading-none whitespace-nowrap sm:mt-[3px] ${
            compact
              ? 'text-[7.5px] tracking-[0.2em] sm:text-[8.5px] sm:tracking-[0.24em]'
              : 'text-[8.5px] tracking-[0.22em] sm:text-[9.5px] sm:tracking-[0.24em]'
          } ${isDark ? 'text-slate-300' : 'text-[#535862]'}`}
        >
          Bebas TBC
        </span>
      </span>
    </span>
  )
}
