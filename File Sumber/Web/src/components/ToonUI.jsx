import React from 'react'
import '@fontsource/grandstander/latin-500.css'
import '@fontsource/grandstander/latin-700.css'
import '@fontsource/grandstander/latin-800.css'
import './toon.css'

const INK = '#3B2314'

/** Ikon digambar khusus: bidang warna dengan garis tinta tebal, senada dengan tombolnya. */
const ART = {
  speaker: (
    <>
      <path d="M3 9.4 7.4 9 13 4.2c.7-.5 1.4-.2 1.4.7v14.2c0 .9-.7 1.2-1.4.7L7.4 15 3 14.6c-.6 0-1-.4-1-1v-3.2c0-.6.4-1 1-1Z" fill="#FFC94D" />
      <path d="M17.6 8.6c1.6 2 1.6 4.8 0 6.8M20.4 6c2.7 3.4 2.7 8.6 0 12" fill="none" />
    </>
  ),
  mute: (
    <>
      <path d="M3 9.4 7.4 9 13 4.2c.7-.5 1.4-.2 1.4.7v14.2c0 .9-.7 1.2-1.4.7L7.4 15 3 14.6c-.6 0-1-.4-1-1v-3.2c0-.6.4-1 1-1Z" fill="#E9D9BC" />
      <path d="m17.8 9.4 4.4 5.2m0-5.2-4.4 5.2" fill="none" />
    </>
  ),
  stop: <path d="M5.4 5.8c4-.9 9-.9 13.2 0 .8 4 .8 8.4 0 12.4-4.2.9-9.2.9-13.2 0-.8-4-.8-8.4 0-12.4Z" fill="#EF6A4C" />,
  star: <path d="M12 2.2c1 0 2.4 5.2 3.2 5.9.9.7 6.3.6 6.6 1.6.3.9-4.200 3.700-4.600 4.800-.300 1 1.700 6.100.900 6.700-.900.600-5-2.800-6.100-2.800s-5.200 3.400-6.100 2.800c-.800-.600 1.200-5.700.900-6.700-.400-1.100-4.900-3.900-4.600-4.800.300-1 5.700-.900 6.600-1.600.800-.700 2.200-5.900 3.200-5.900Z" fill="#FFE26B" />,
  eye: (
    <>
      <path d="M1.800 12.400C4.600 7.600 8 5.400 12 5.400s7.600 2.200 10.200 7c-2.700 4.300-6.100 6.400-10.200 6.400s-7.500-2.100-10.200-6.400Z" fill="#FFFFFF" />
      <circle cx="12" cy="12.200" r="3.400" fill="#5FB7DB" />
      <circle cx="12" cy="12.200" r=".9" fill={INK} stroke="none" />
    </>
  ),
  door: (
    <>
      <path d="M5 21.200V5.400c0-1.700 1-2.700 2.700-2.800 2.900-.2 5.800-.2 8.700 0 1.600.1 2.600 1.100 2.600 2.800v15.800Z" fill="#CF9257" />
      <path d="M8.600 6.600h6.800v5H8.600Z" fill="#BFE9FF" />
      <circle cx="15.400" cy="15.400" r="1" fill={INK} stroke="none" />
      <path d="M2.600 21.400h18.800" fill="none" />
    </>
  ),
  home: (
    <>
      <path d="M5 11.200v8.400c0 .8.500 1.300 1.300 1.300h11.400c.8 0 1.300-.5 1.300-1.300v-8.400" fill="#FFF4D9" />
      <path d="M2.200 12.200 11 3.600c.6-.6 1.400-.6 2 0l8.800 8.600-2.400 1.200L12 6.800l-7.400 6.600Z" fill="#EF6A4C" />
      <path d="M9.800 20.800v-5c0-1.200.8-2 2.200-2s2.200.8 2.200 2v5" fill="#01EA75" />
    </>
  ),
  camera: (
    <>
      <path d="M3.400 7.600h3.800l1.500-2.500c.2-.4.6-.6 1-.6h4.600c.4 0 .8.2 1 .6l1.500 2.500h3.800c.8 0 1.400.6 1.400 1.400v8.800c0 .8-.6 1.400-1.400 1.400H3.400c-.8 0-1.400-.6-1.400-1.400V9c0-.8.600-1.400 1.400-1.400Z" fill="#5FB7DB" />
      <circle cx="12" cy="13" r="3.700" fill="#FFFFFF" />
    </>
  ),
  check: <path d="m4.500 12.800 5 5L19.500 6.600" fill="none" stroke="#007A3D" strokeWidth="4.200" />,
  close: <path d="m6 6 12 12M18 6 6 18" fill="none" strokeWidth="3.600" />,
  next: <path d="m9 5 7 7-7 7" fill="none" strokeWidth="3.800" />,
  wind: <path d="M2.500 9h11.200c3.600 0 3.600-5 .4-5-1.400 0-2.200.8-2.400 1.900M2.500 13.200h16c3.800 0 3.800 5.400.3 5.400-1.500 0-2.300-.8-2.500-2M2.500 17.400h8" fill="none" strokeWidth="2.800" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4.600" fill="#FFE26B" />
      <path d="M12 2v2.200M12 19.800V22M2 12h2.200M19.800 12H22M5 5l1.500 1.500M17.500 17.500 19 19M19 5l-1.500 1.500M6.500 17.500 5 19" fill="none" strokeWidth="2.600" />
    </>
  ),
  mask: (
    <>
      <path d="M5 8c4.600-2.400 9.400-2.400 14 0v5.600c-1.600 3.200-4 4.800-7 4.800s-5.400-1.600-7-4.800Z" fill="#BFE9FF" />
      <path d="M5 9.400C2.600 9 1.600 10.200 2 11.800c.3 1.300 1.400 2 3 1.900M19 9.400c2.400-.4 3.400.8 3 2.400-.3 1.300-1.400 2-3 1.900M8.600 11.400h6.800M9.200 14.400h5.600" fill="none" />
    </>
  ),
  nosmoke: (
    <>
      <path d="M2.600 13.600h13v3.800h-13Z" fill="#FFFFFF" />
      <path d="M15.600 13.600h3v3.800h-3Z" fill="#FFC94D" />
      <path d="M18 10.400c0-2.400-3-1.800-3-4.400M4 4.500l16 16" fill="none" strokeWidth="2.800" />
    </>
  ),
  heart: <path d="M12 20.600C6.400 16.800 2.600 13.200 2.600 9c0-5.200 6.800-6.800 9.400-2.200C14.600 2.200 21.400 3.800 21.400 9c0 4.200-3.800 7.800-9.400 11.600Z" fill="#FF8F7A" />,
  alert: (
    <>
      <path d="M10.400 3.800c.7-1.300 2.500-1.300 3.200 0l8 14.400c.7 1.300-.2 2.600-1.600 2.600H4c-1.400 0-2.300-1.300-1.600-2.600Z" fill="#FFE26B" />
      <path d="M12 9v5" fill="none" strokeWidth="2.800" />
      <circle cx="12" cy="17.400" r="1.300" fill={INK} stroke="none" />
    </>
  ),
}

export const PILLAR_ICONS = { 1: 'wind', 2: 'sun', 3: 'mask', 4: 'nosmoke', 5: 'heart' }

export function ToonIcon({ name, ...props }) {
  return (
    <svg viewBox="0 0 24 24" stroke={INK} strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      {ART[name]}
    </svg>
  )
}

export function ToonButton({ tone, size, icon, iconEnd, iconOnly = false, className = '', children, ...props }) {
  const cls = ['toon-btn', tone && `toon-btn--${tone}`, size && `toon-btn--${size}`, iconOnly && 'toon-btn--icon', className]
  return (
    <button type="button" className={cls.filter(Boolean).join(' ')} {...props}>
      {icon && <ToonIcon name={icon} />}
      {children}
      {iconEnd && <ToonIcon name={iconEnd} />}
    </button>
  )
}

/** Papan panah kayu, seperti penunjuk jalan. */
export function SignArrow({ dir = 'next', className = '', ...props }) {
  const body = 'M5 13C4 12 5 10 7 10l44 -2V4c0-2 2-3 4-1.600L83 26c2 1.600 2 3.400 0 5L56 54c-2 1.600-4 .6-4-1.600V48L8 49c-2 0-3-1-2.600-3 1-11 .8-22-.4-33Z'
  return (
    <button type="button" className={`toon-arrow toon-arrow--${dir} ${className}`} {...props}>
      <svg viewBox="0 0 88 64" aria-hidden="true" style={dir === 'prev' ? { transform: 'scaleX(-1)' } : undefined}>
        <path d={body} transform="translate(0 6)" fill={INK} stroke={INK} strokeWidth="4.500" strokeLinejoin="round" />
        <g className="toon-arrow-face">
          <path d={body} fill="#CF9257" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <path d="M9 15.500 55 13.500V8.500" fill="none" stroke="#EDBF88" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 44.500 56 43v6l20-17" fill="none" stroke="#8C5429" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20 24c9-2 15 2 24-.4M26 35c10 1.600 18-1.600 30 0M52 25.500c6-1 9 1 14 .6" fill="none" stroke="#8C5429" strokeOpacity=".65" strokeWidth="2" strokeLinecap="round" />
          <circle cx="14" cy="29" r="3" fill="#F3E3C4" stroke={INK} strokeWidth="2" />
        </g>
      </svg>
    </button>
  )
}

export function RoomPin({ number, done, open, ...props }) {
  return (
    <button type="button" className="toon-pin" aria-expanded={open} {...props}>
      <svg viewBox="0 0 44 52" aria-hidden="true">
        <path
          d="M22 49C17 41 5 32 5 19.500 5 9.600 12.400 3 22 3s17 6.600 17 16.500C39 32 27 41 22 49Z"
          fill={done ? '#01EA75' : '#EF6A4C'}
          stroke={INK}
          strokeWidth="3.200"
          strokeLinejoin="round"
        />
        <path d="M11 16c1-4.500 4-7 8-7.600" fill="none" stroke="#FFFFFF" strokeOpacity=".75" strokeWidth="3" strokeLinecap="round" />
        <circle cx="22" cy="20" r="9.600" fill="#FFFDF6" stroke={INK} strokeWidth="2.600" />
        {done ? (
          <path d="m17.400 20.400 3.400 3.400 6-7" fill="none" stroke={INK} strokeWidth="3.400" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <text x="22" y="26" textAnchor="middle" fontSize="15" fontWeight="800" fill={INK} fontFamily="Grandstander">
            {number}
          </text>
        )}
      </svg>
    </button>
  )
}
