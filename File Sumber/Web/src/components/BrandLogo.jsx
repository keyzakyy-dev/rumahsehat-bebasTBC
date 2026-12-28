import React from 'react'

/*
 * Logo "Matahari Gerigi": setengah roda gerigi (diambil dari lambang ITG) terbit seperti matahari
 * di balik rumah yang di dalamnya terbentuk paru-paru. Sumber: File Sumber/Logo/final/buat_logo.py
 */
const GEAR_PATH =
  'M22 138A106 106 0 0 1 24.02 117.41L1.91 110.76A129 129 0 0 1 9.98 85.92L31.78 93.54A106 106 0 0 1 41.38 76.9L23.89 61.83A129 129 0 0 1 41.37 42.42L58.18 58.24A106 106 0 0 1 73.72 46.95L63.87 26.07A129 129 0 0 1 87.73 15.45L96.65 36.74A106 106 0 0 1 115.45 32.75L114.94 9.66A129 129 0 0 1 141.06 9.66L140.55 32.75A106 106 0 0 1 159.35 36.74L168.27 15.45A129 129 0 0 1 192.13 26.07L182.28 46.95A106 106 0 0 1 197.82 58.24L214.63 42.42A129 129 0 0 1 232.11 61.83L214.62 76.9A106 106 0 0 1 224.22 93.54L246.02 85.92A129 129 0 0 1 254.09 110.76L231.98 117.41A106 106 0 0 1 234 138L233.83 138L128 46L22.17 138Z'
const HOUSE_PATH =
  'M117.5 68.12A16 16 0 0 1 138.5 68.12L232.3 149.67A9 9 0 0 1 234.12 161.09L228.04 171.22A7 7 0 0 1 222.04 174.62L217 174.62A4 4 0 0 0 213 178.62L213 225A26 26 0 0 1 187 251L69 251A26 26 0 0 1 43 225L43 178.62A4 4 0 0 0 39 174.62L33.96 174.62A7 7 0 0 1 27.96 171.22L21.88 161.09A9 9 0 0 1 23.7 149.67ZM120.11 101.78A7.88 7.88 0 0 1 135.88 101.78V136.64C135.88 139.96 137.13 142.45 140.03 144.11L146.26 147.7C147.09 136.64 152.9 130 161.2 130.83C179.46 133.32 192.74 168.18 194.4 204.7C195.23 220.47 185.27 228.77 172.82 225.45L156.22 221C148.75 218.81 144.6 213.83 144.6 206.36V164.61L132.15 157.39C129.66 155.98 126.34 155.98 123.85 157.39L111.4 164.61V206.36C111.4 213.83 107.25 218.81 99.78 221L83.18 225.45C70.73 228.77 60.77 220.47 61.6 204.7C63.26 168.18 76.54 133.32 94.8 130.83C103.1 130 108.91 136.64 109.74 147.7L115.97 144.11C118.87 142.45 120.11 139.96 120.11 136.64Z'

export default function BrandLogo({ variant = 'light', compact = false }) {
  const isDark = variant === 'dark'

  return (
    <span className="inline-flex items-center gap-2 select-none sm:gap-2.5">
      <svg
        viewBox="0 0 256 256"
        aria-hidden="true"
        className={`shrink-0 transition-transform duration-200 group-hover:scale-[1.04] ${
          compact ? 'h-8 w-8 sm:h-9 sm:w-9' : 'h-9 w-9 sm:h-11 sm:w-11'
        }`}
      >
        <path fill={isDark ? '#FFFFFF' : '#252A90'} d={GEAR_PATH} />
        <path fill={isDark ? '#01EA75' : '#00C763'} fillRule="evenodd" d={HOUSE_PATH} />
      </svg>

      {/* Wordmark Outfit */}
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
          } ${isDark ? 'text-white' : 'text-[#00172F]'}`}
        >
          Bebas TBC
        </span>
      </span>
    </span>
  )
}
