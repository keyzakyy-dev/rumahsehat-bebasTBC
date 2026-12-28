import React from 'react'
import { SOURCES } from '../data/references'

/** Baris "Sumber: …" di bawah klaim kesehatan; tiap nama membuka dokumen aslinya. */
export default function Cite({ ids, className = '' }) {
  if (!ids?.length) return null
  return (
    <p className={`text-[14px] leading-relaxed text-[#667085] ${className}`}>
      {'Sumber: '}
      {ids.map((id, i) => (
        <React.Fragment key={id}>
          {i > 0 && ' · '}
          <a
            href={SOURCES[id].url}
            target="_blank"
            rel="noopener noreferrer"
            title={SOURCES[id].title}
            className="font-medium text-[#007A3D] underline decoration-[#9ADDB8] underline-offset-[3px] transition hover:decoration-[#007A3D]"
          >
            {SOURCES[id].short}
          </a>
        </React.Fragment>
      ))}
    </p>
  )
}
