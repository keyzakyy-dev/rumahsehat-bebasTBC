import React from 'react'

const INK = '#3B2314'
const DOOR = 'M-38 84V-34A38 38 0 0 1 38 -34V84Z'
const line = { stroke: INK, strokeWidth: 6, strokeLinejoin: 'round', strokeLinecap: 'round' }

/**
 * Gerbang ke Tur 3D. Titik (0,0) tepat di tengah pintu, dan pintunya benar-benar berlubang:
 * saat adegan 3D siap, daun pintu terbuka lalu kamera masuk lewat lubang itu.
 */
export default function TourGate({ phase, label }) {
  return (
    <div className="tour-gate fixed inset-0 z-[70] overflow-hidden" data-phase={phase} role="status">
      <svg viewBox="-500 -500 1000 1000" overflow="visible" aria-hidden="true" className="absolute left-1/2 top-1/2 h-[860px] w-[860px] -translate-x-1/2 -translate-y-1/2 max-sm:h-[720px] max-sm:w-[720px]">
        <g className="tour-gate-camera">
          <path fillRule="evenodd" d={`M-4000 -4000H4000V4000H-4000Z ${DOOR}`} fill="#007A3D" />

          <g className="tour-gate-house">
            {/* Matahari terbit di balik atap ketika semuanya siap */}
            <g className="tour-gate-sun">
              {Array.from({ length: 12 }, (_, i) => (
                <path key={i} d="M0 -62V-80" stroke="#FFC94D" strokeWidth="9" strokeLinecap="round" transform={`translate(58 -196) rotate(${i * 30})`} />
              ))}
              <circle cx="58" cy="-196" r="47" fill="#FFD66B" {...line} />
            </g>

            <path fillRule="evenodd" d={`M-166 -122H166V90H-166Z ${DOOR}`} fill="#FFF1D6" {...line} />
            <path d="M-163 26H-38V87H-163ZM38 26H163V87H38Z" fill="#BBD6C1" />
            <path d="M-166 90V-122M166 90V-122M-166 26H-41M41 26H166" fill="none" {...line} />

            {/* Dua jendela menyala bergantian selama memuat */}
            {[-104, 104].map((x, i) => (
              <g key={x}>
                <rect x={x - 33} y={-76} width="66" height="70" rx="6" fill="#7F93B8" {...line} />
                <rect className="tour-gate-light" style={{ '--i': i }} x={x - 33} y={-76} width="66" height="70" rx="6" fill="#FFE27A" {...line} />
                <path d={`M${x} -76V-6M${x - 33} -41H${x + 33}`} {...line} strokeWidth="5" />
                <path d={`M${x - 42} -2H${x + 42}`} {...line} strokeWidth="13" />
                <path d={`M${x - 42} -2H${x + 42}`} stroke="#E5B47C" strokeWidth="4" strokeLinecap="round" />
              </g>
            ))}

            {/* Atap genteng */}
            <path d="M-208 -118L-132 -226H132L208 -118Z" fill="#D9673F" {...line} strokeWidth="7" />
            {[0, 1].map((r) =>
              Array.from({ length: 6 + r }, (_, i) => {
                const x = -(6 + r) * 23 + i * 46
                return <path key={`${r}${i}`} d={`M${x} ${-212 + r * 42}v16a23 16 0 0 0 46 0v-16`} fill="none" stroke="#9C4023" strokeWidth="4" strokeLinecap="round" />
              })
            )}
            <path d="M-138 -228H138" {...line} strokeWidth="22" /><path d="M-138 -228H138" stroke="#C2532E" strokeWidth="10" strokeLinecap="round" />
            <path d="M-212 -116H212" {...line} strokeWidth="20" /><path d="M-212 -116H212" stroke="#CF9257" strokeWidth="8" strokeLinecap="round" />

            <path d={DOOR} fill="none" {...line} strokeWidth="13" />
            <g className="tour-gate-door">
              <path d={DOOR} fill="#CF9257" {...line} />
              <path d="M-20 70V-28A20 20 0 0 1 20 -28V70Z" fill="#E5B47C" {...line} strokeWidth="4.5" />
              <circle cx="25" cy="22" r="6" fill="#FFC94D" {...line} strokeWidth="4" />
            </g>
            <path d="M-230 92H230" {...line} />
          </g>
        </g>
      </svg>

      <p className="tour-gate-label absolute inset-x-0 top-[calc(50%+130px)] px-6 text-center font-display text-xl font-semibold tracking-[-0.015em] text-white sm:top-[calc(50%+140px)] sm:text-2xl">
        {label}
      </p>
    </div>
  )
}
