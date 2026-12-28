import React, { useEffect, useRef, useState } from 'react'
import { Check, Volume2, X } from 'lucide-react'
import { getMitosFakta, getUiCopy } from '../data/contentSu'
import Cite from './Cite'
import { CITES } from '../data/references'
import { playClickSfx, playFixSfx, playSuccessFanfare, speakText } from '../utils/sound'
import { clamp01, smooth, usePinned, useScrollFrame } from '../utils/scrollScene'
import { COMPARE_OVERLAP } from './CompareSection'
import { pillOutline, pillPrimary, Words } from './SectionHead'

const HOLD_VH = 1 // selama ini kartu diam dan bagian Cek Rumah naik menutupinya

/** Enam pernyataan yang bergeser ke samping saat halaman digulir ke bawah. */
export default function MitosFaktaSection({ lang = 'id', muted, scrollBoxRef }) {
  const ui = getUiCopy(lang).mitos
  const items = getMitosFakta(lang)
  const pinned = usePinned()
  const wrapRef = useRef(null)
  const viewRef = useRef(null)
  const rowRef = useRef(null)
  const headRef = useRef(null)
  const [travel, setTravel] = useState(0)
  const [answers, setAnswers] = useState({}) // answers[id] = 'MITOS' | 'FAKTA'

  const answered = items.filter((it) => answers[it.id]).length
  const correct = items.filter((it) => answers[it.id] === it.status).length
  const done = answered === items.length

  useEffect(() => {
    const measure = () => {
      if (rowRef.current && viewRef.current) setTravel(Math.max(0, rowRef.current.scrollWidth - viewRef.current.clientWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(rowRef.current)
    ro.observe(viewRef.current)
    return () => ro.disconnect()
  }, [])

  useScrollFrame(
    scrollBoxRef,
    wrapRef,
    ({ rect, vh, vw, m }) => {
      const go = clamp01(-rect.top / Math.max(1, travel))
      const come = smooth((vh - rect.top) / (vh * 1.05))
      const x = -go * travel + (1 - come) * vw * 0.45
      const row = rowRef.current
      row.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`
      // Kartu miring saat datang dari kanan, lurus di tengah, lalu terangkat ke kiri
      for (const [card, mid] of m) {
        const d = (mid + x) / vw - 0.5
        const r = Math.max(0, d - 0.22)
        const l = Math.max(0, -d - 0.3)
        card.style.transform = `translate3d(0,${(r * 130 - l * 50).toFixed(1)}px,0) rotate(${(Math.min(1, r) * 11 - Math.min(1, l) * 7).toFixed(2)}deg) scale(${(1 - Math.min(0.5, r + l) * 0.14).toFixed(3)})`
      }
      headRef.current.querySelectorAll('[data-word]').forEach((w, k) => {
        const e = smooth(come * 2.1 - 0.62 - k * 0.14)
        w.style.transform = e < 1 ? `translateY(${(1 - e) * 125}%) rotate(${(1 - e) * 6}deg)` : ''
      })
    },
    pinned,
    { measure: () => [...rowRef.current.children].map((card) => [card, card.offsetLeft + card.offsetWidth / 2]) }
  )
  useEffect(() => {
    if (pinned) return
    rowRef.current.style.transform = ''
    for (const el of [...rowRef.current.children, ...headRef.current.querySelectorAll('[data-word]')]) el.style.transform = ''
  }, [pinned])

  // Fokus papan ketik ke kartu yang belum terlihat: gulir halaman, bukan kotaknya
  const handleFocus = (e) => {
    if (!pinned) return
    const card = e.target.closest('[data-card]')
    const view = viewRef.current.getBoundingClientRect()
    viewRef.current.scrollLeft = 0
    const r = card?.getBoundingClientRect()
    if (!r || (r.left >= view.left - 2 && r.right <= view.right + 2) || !e.target.matches(':focus-visible')) return
    scrollBoxRef.current.scrollTop += r.left - (view.width - r.width) / 2
  }

  const handleGuess = (item, guess) => {
    if (answered === items.length - 1) playSuccessFanfare(muted)
    else if (guess === item.status) playFixSfx(muted)
    else playClickSfx(muted)
    setAnswers((prev) => ({ ...prev, [item.id]: guess }))
  }

  const handleReset = () => {
    playClickSfx(muted)
    setAnswers({})
    const box = scrollBoxRef.current
    if (pinned) box.scrollTo({ top: box.scrollTop + wrapRef.current.getBoundingClientRect().top + 2, behavior: 'smooth' })
    else viewRef.current.scrollTo({ left: 0, behavior: 'smooth' })
  }

  const cardClass =
    'flex w-[min(80vw,480px)] shrink-0 snap-center flex-col rounded-[28px] bg-white p-6 sm:w-[500px] sm:rounded-[36px] sm:p-9'

  return (
    <section
      id="mitos"
      ref={wrapRef}
      className="relative bg-[#DDF8E8]"
      style={pinned ? { marginTop: COMPARE_OVERLAP, height: `calc(${(1 + HOLD_VH) * 100}vh + ${travel}px)` } : undefined}
    >
      <div className={`${pinned ? 'sticky top-0 h-[100dvh] pt-[68px]' : 'relative pb-16 pt-[120px]'} flex flex-col justify-center overflow-hidden`}>
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-end justify-between gap-x-10 gap-y-2 px-6 sm:px-10">
          <h2 ref={headRef} className="font-display text-[42px] font-semibold leading-none tracking-[-0.04em] text-[#00172F] sm:text-[64px] lg:text-[clamp(60px,6vw,92px)]">
            <Words>
              {ui.headingPrefix}
              <span className="text-[#007A3D]">{ui.headingAccent}</span>
              {ui.headingSuffix}
            </Words>
          </h2>
          <p className="max-w-[34ch] pb-1 text-base leading-relaxed text-[#2B5A43] sm:text-lg">{ui.desc}</p>
        </div>

        <div ref={viewRef} onFocus={handleFocus} className={`-mb-10 pb-10 pt-7 sm:pt-10 ${pinned ? 'overflow-hidden' : 'snap-x overflow-x-auto'}`}>
          <div ref={rowRef} className="relative flex w-max gap-4 px-6 sm:gap-6 sm:px-10 2xl:pl-[calc((100vw-1440px)/2+40px)]">
            {items.map((item) => {
              const choice = answers[item.id]
              const right = choice === item.status
              return (
                <article key={item.id} data-card className={cardClass}>
                  <div className="flex items-center justify-between">
                    <span className="text-[15px] tabular-nums text-[#667085]">
                      {item.id} / {items.length}
                    </span>
                    <button
                      type="button"
                      aria-label={`${ui.playAudioAria} ${item.id}`}
                      onClick={() =>
                        speakText(choice ? `${item.statement} ${ui.ttsAnswerPrefix} ${item.status}. ${item.explanation}` : item.statement, muted, undefined, lang)
                      }
                      className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-[#007A3D] transition hover:bg-[#ECFDF3]"
                    >
                      <Volume2 className="h-5 w-5" />
                    </button>
                  </div>

                  <p className="mt-3 min-h-[3.6em] text-balance font-display text-[25px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#00172F] sm:mt-5 sm:text-[36px]">
                    {item.statement}
                  </p>

                  <div className="min-h-[124px] pb-4 pt-3 sm:min-h-[132px]" aria-live="polite">
                    {choice && (
                      <p className="vida-panel-in text-[15px] leading-relaxed text-[#414651] sm:text-[17px]">
                        <strong className={`font-semibold ${right ? 'text-[#007A3D]' : 'text-[#B0412A]'}`}>{right ? ui.correctPrefix : ui.wrongPrefix}</strong>
                        {item.explanation}
                      </p>
                    )}
                    {choice && <Cite ids={CITES.mitos[item.id]} className="mt-1.5" />}
                  </div>

                  <div className="mt-auto grid grid-cols-2 gap-2.5">
                    {['MITOS', 'FAKTA'].map((v) => {
                      const label = v === 'MITOS' ? ui.btnMitos : ui.btnFakta
                      if (!choice)
                        return (
                          <button key={v} type="button" onClick={() => handleGuess(item, v)} className={`${pillOutline} px-4`}>
                            {label}
                          </button>
                        )
                      const isAnswer = v === item.status
                      return (
                        <span
                          key={v}
                          className={`inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border px-4 text-base ${
                            isAnswer
                              ? 'border-[#00C763] bg-[#D5F9E3] font-semibold text-[#00172F]'
                              : v === choice
                              ? 'border-[#F0A894] bg-[#FFF3EF] text-[#9A3A22]'
                              : 'border-[#E1EAE5] text-[#667085]'
                          }`}
                        >
                          {isAnswer ? <Check className="h-4 w-4" strokeWidth={3} /> : v === choice ? <X className="h-4 w-4" strokeWidth={3} /> : null}
                          {label}
                        </span>
                      )
                    })}
                  </div>
                </article>
              )
            })}

            {/* Kartu nilai di ujung baris */}
            <article data-card aria-live="polite" className={`${cardClass} justify-between !bg-[#00C763]`}>
              <p className="font-display text-[96px] font-semibold leading-none tracking-[-0.05em] text-[#00172F] sm:text-[150px]">
                {correct}/{items.length}
              </p>
              <div>
                <p className="font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-[#00172F] sm:text-[30px]">
                  {done ? ui.finishTitle(correct, items.length) : ui.progress(answered, items.length)}
                </p>
                <button type="button" onClick={handleReset} className={`mt-6 ${pillPrimary} !bg-white hover:!bg-[#ECFDF3]`}>
                  {done ? ui.reset : ui.backToFirst}
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export const MITOS_HOLD = `${-HOLD_VH * 100}vh`
