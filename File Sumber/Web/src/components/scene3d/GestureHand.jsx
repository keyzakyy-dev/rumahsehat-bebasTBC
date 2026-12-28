import React from 'react'
import { C } from '../illustration/world'

const SKIN = '#E9B48A'
const line = { stroke: C.ink, strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round' }

/** Tangan kartun bergaris tinta, sedunia dengan tokoh di Beranda: menunjuk atau menggenggam. */
export default function GestureHand({ grip = false }) {
  return (
    <svg viewBox="0 0 100 116" width="68" height="79" aria-hidden="true" focusable="false">
      <rect x="33" y="84" width="46" height="28" rx="8" fill={C.teal} {...line} />
      {grip ? (
        <>
          <path d="M20 50c0-11 16-11 16-1 0-12 17-12 17-1 0-11 16-10 16 1 0-9 14-8 14 2v20c0 13-8 21-19 21H42c-13 0-22-8-22-21z" fill={SKIN} {...line} />
          <path d="M36 49v11M53 48v12M69 49v11" fill="none" {...line} />
          <path d="M23 66h30a8 8 0 0 1 0 16H36" fill={SKIN} {...line} />
        </>
      ) : (
        <>
          <path d="M28 58V14a9.5 9.5 0 0 1 19 0v30c0-9 15-9 15 1 1-8 14-7 14 2 1-6 12-5 12 4v19c0 13-8 20-19 20H50c-9 0-14-5-18-12L16 61c-5-8 5-14 12-6z" fill={SKIN} {...line} />
          <path d="M62 45v11M76 47v10" fill="none" {...line} />
        </>
      )}
    </svg>
  )
}
