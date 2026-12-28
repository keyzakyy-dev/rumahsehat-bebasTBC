import React, { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { getUiCopy } from '../data/contentSu'
import { playClickSfx } from '../utils/sound'
import { clamp01, smooth, usePinned, useScrollFrame } from '../utils/scrollScene'
import { SOURCES, SOURCE_GROUPS } from '../data/references'
import { Words } from './SectionHead'
import logoItg from '../assets/logo-itg.webp'

const MARK = 'Rumah Sehat'
const FOOTER_REFS = ['pnpk', 'who', 'garut']

/** Penutup halaman: tersingkap dari balik panel Tim, lalu nama web naik huruf demi huruf. */
export default function SiteFooter({ lang, muted, scrollBoxRef, onJump, onOpenTour, onOpenMateri, second }) {
  const ui = getUiCopy(lang).footer
  const pinned = usePinned()
  const wrapRef = useRef(null)
  const innerRef = useRef(null)
  const headRef = useRef(null)
  const markRef = useRef(null)

  useScrollFrame(
    scrollBoxRef,
    wrapRef,
    ({ rect, vh, m: mark }) => {
      const reach = Math.min(rect.height, vh)
      const p = clamp01((vh - rect.top) / reach)
      innerRef.current.style.transform = p < 1 ? `translate3d(0,${(-(1 - p) * reach * 0.38).toFixed(1)}px,0)` : ''
      const rise = (els, at, gap, span) =>
        els.forEach((el, k) => {
          const e = smooth((p - at - k * gap) / span)
          el.style.transform = e < 1 ? `translateY(${((1 - e) * 125).toFixed(1)}%) rotate(${((1 - e) * 6).toFixed(1)}deg)` : ''
        })
      rise(headRef.current.querySelectorAll('[data-word]'), 0.22, 0.035, 0.32)
      const m = clamp01((vh - mark.top) / (mark.height * 1.05))
      markRef.current.querySelectorAll('[data-letter]').forEach((el, k) => {
        const e = smooth(m * 1.9 - k * 0.075)
        el.style.transform = e < 1 ? `translateY(${((1 - e) * 105).toFixed(1)}%)` : ''
      })
    },
    pinned,
    { measure: () => markRef.current.getBoundingClientRect() }
  )

  const links = [
    ['perbandingan', ui.navCompare],
    ['mitos', ui.navMitos],
    ['cek-rumah', ui.navCek],
    ['video', ui.navVideo],
    ['sumber', ui.navFaq],
    ['tim', ui.navTim],
  ]
  const tap = (fn) => () => {
    playClickSfx(muted)
    fn()
  }

  return (
    <footer ref={wrapRef} className="relative -mt-12 overflow-hidden bg-[#007A3D] text-[#E3FBEC]">
      <div ref={innerRef} className="pt-[104px] sm:pt-[128px]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p ref={headRef} className="max-w-[13ch] text-white font-display text-[42px] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-[60px] lg:text-[clamp(56px,5.2vw,80px)]">
              <Words>{ui.closing}</Words>
            </p>
            <div className="no-print mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={tap(onOpenTour)}
                className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#01EA75] px-7 text-base font-semibold text-[#00172F] transition hover:bg-[#5CF5A8] active:translate-y-px"
              >
                {ui.navTour}
                <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={tap(second?.onClick || onOpenMateri)}
                className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/50 px-7 text-base font-semibold text-white transition hover:border-white hover:bg-white/10 active:translate-y-px"
              >
                {second?.label || ui.navMateri}
              </button>
            </div>
          </div>

          <nav aria-label={ui.navTitle} className="no-print lg:col-span-2">
            <ul className="grid grid-cols-2 gap-x-6 lg:block">
              {links.map(([id, label]) => (
                <li key={id}>
                  <button type="button" onClick={tap(() => onJump(id))} className="footer-link min-h-[42px] text-left text-[17px] font-medium">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="text-[17px] font-medium leading-relaxed">{ui.disclaimer}</p>
            <ul aria-label={ui.refTitle} className="mt-6 divide-y divide-white/20 border-t border-white/20">
              {FOOTER_REFS.map((id) => (
                <li key={id}>
                  <a href={SOURCES[id].url} target="_blank" rel="noopener noreferrer" className="group block py-3">
                    <span className="block font-semibold text-white">{SOURCE_GROUPS.find((g) => g.org === SOURCES[id].org).name}</span>
                    <span className="block text-[15px] leading-snug underline decoration-white/30 underline-offset-[3px] transition group-hover:decoration-white">{SOURCES[id].title}</span>
                  </a>
                </li>
              ))}
            </ul>
            <button type="button" onClick={tap(() => onJump('rujukan'))} className="no-print footer-link mt-2 min-h-[44px] text-left text-base font-semibold text-white">
              {ui.allSources}
            </button>
          </div>
        </div>

        {/* Identitas kampus: sejajar dengan kolom tautan dan rujukan di atasnya */}
        <div className="mx-auto mt-14 grid max-w-[1440px] grid-cols-1 items-center gap-x-10 gap-y-5 px-6 sm:mt-20 sm:px-10 lg:grid-cols-12">
          <div className="flex items-center gap-4 lg:col-span-8">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-white">
              <img src={logoItg} alt="" width="52" height="52" loading="lazy" decoding="async" className="h-[52px] w-[52px] object-contain" />
            </span>
            <p className="leading-snug">
              <span className="block font-display text-[20px] font-semibold tracking-[-0.01em] text-white">{ui.campus}</span>
              <span className="block text-[15px]">{ui.course}</span>
            </p>
          </div>
          <p className="text-[15px] leading-snug lg:col-span-4">{ui.copyright}</p>
        </div>

        <p ref={markRef} aria-hidden="true" className="-mb-[0.058em] mt-8 flex select-none justify-center pr-[0.11em] overflow-hidden whitespace-nowrap font-display text-[17.1vw] font-semibold leading-[0.86] tracking-[-0.055em] text-white sm:mt-10">
          {MARK.split('').map((ch, i) => (
            <span key={i} data-letter className="inline-block whitespace-pre">
              {ch}
            </span>
          ))}
        </p>
      </div>
    </footer>
  )
}
