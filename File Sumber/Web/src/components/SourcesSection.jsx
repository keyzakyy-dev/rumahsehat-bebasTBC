import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { getUiCopy } from '../data/contentSu'
import { ACCESSED, SOURCES, SOURCE_GROUPS } from '../data/references'
import Reveal from './Reveal'
import { SectionHead } from './SectionHead'

/** Daftar dokumen: judul membuka halaman aslinya, di bawahnya tertulis dipakai untuk klaim apa. */
export function SourceList({ ids, lang = 'id', className = '' }) {
  const ui = getUiCopy(lang).sources
  return (
    <ul className={`divide-y divide-[#CFE9DA] border-y border-[#CFE9DA] ${className}`}>
      {ids.map((id) => {
        const s = SOURCES[id]
        return (
          <li key={id}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-5 py-4">
              <span className="min-w-0">
                <span className="block text-base font-semibold leading-snug text-[#00172F] transition group-hover:text-[#007A3D] sm:text-[17px]">{s.title}</span>
                <span className="mt-1 block text-[15px] leading-snug text-[#535862]">
                  {ui.useLabel}: {s.use[lang] || s.use.id}
                  {s.date && ` · ${s.date}`}
                </span>
              </span>
              <ArrowUpRight aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#00A854] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export default function SourcesSection({ lang }) {
  const ui = getUiCopy(lang).sources
  return (
    <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-8">
      <SectionHead desc={ui.desc}>
        <span className="text-[#00A854]">{ui.headingAccent}</span>
        {ui.headingSuffix}
      </SectionHead>
      <div className="mt-10 space-y-10 sm:mt-14">
        {SOURCE_GROUPS.map((g) => (
          <Reveal key={g.org} className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-14">
            <h3 className="font-display text-[22px] font-semibold leading-tight tracking-[-0.02em] text-[#00172F] sm:text-[26px] lg:col-span-4">{g.name}</h3>
            <SourceList ids={g.items.map((s) => s.id)} lang={lang} className="lg:col-span-8" />
          </Reveal>
        ))}
      </div>
      <p className="mt-8 text-[15px] leading-relaxed text-[#535862]">
        {ui.accessed} {ACCESSED[lang] || ACCESSED.id}. {ui.note}
      </p>
    </div>
  )
}
