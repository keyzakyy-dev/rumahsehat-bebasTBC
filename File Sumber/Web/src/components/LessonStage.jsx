import React, { useRef, useState } from 'react'
import { playClickSfx } from '../utils/sound'
import { animateLayer, clamp01, smooth, usePinned, useScrollFrame } from '../utils/scrollScene'
import { Words } from './SectionHead'
import { LessonScene } from './illustration/scenes'

const STEP_VH = 0.8

/** Satu tokoh yang diam di layar; tanda atau langkahnya berganti mengikuti scroll. */
export default function LessonStage({ kind, heading, points, muted, scrollBoxRef }) {
  const pinned = usePinned()
  const wrapRef = useRef(null)
  const layersRef = useRef(null)
  const artRef = useRef(null)
  const [step, setStep] = useState(0)
  const n = points.length

  useScrollFrame(
    scrollBoxRef,
    wrapRef,
    ({ rect, vh }) => {
      const s = -rect.top / vh / STEP_VH
      setStep(Math.min(n - 1, Math.max(0, Math.floor(s + 0.4))))
      ;[...layersRef.current.children].forEach((el, i) => {
        const q = s - i
        const enter = i === 0 ? clamp01((q + 0.95) / 0.75) : clamp01((q + 0.42) / 0.36)
        animateLayer(el, enter, i === n - 1 ? 0 : smooth((q - 0.38) / 0.2), i === n - 1 ? Math.min(q, 0) : q - 0.1)
      })
      const come = smooth((s + 1) / 1)
      artRef.current.style.transform = come < 1 ? `translate3d(0,${((1 - come) * vh * 0.18).toFixed(1)}px,0) scale(${(0.82 + come * 0.18).toFixed(3)})` : ''
    },
    pinned
  )

  const goTo = (i) => {
    playClickSfx(muted)
    if (!pinned) return setStep(i)
    const box = scrollBoxRef.current
    box.scrollTo({ top: box.scrollTop + wrapRef.current.getBoundingClientRect().top + i * STEP_VH * box.clientHeight + 2, behavior: 'smooth' })
  }

  return (
    <section ref={wrapRef} aria-label={heading} className="relative" style={pinned ? { height: `${(1 + (n - 1) * STEP_VH + 0.3) * 100}vh` } : undefined}>
      <div
        key={pinned ? 'pin' : 'flat'}
        className={`${pinned ? 'sticky top-0 h-[100dvh]' : 'relative min-h-[640px]'} mx-auto flex max-w-[1440px] flex-col px-6 pb-6 pt-[80px] sm:px-10 sm:pt-[104px] lg:pb-10`}
      >
        <h3 className="font-display text-[19px] font-semibold leading-snug tracking-[-0.015em] text-[#007A3D] sm:text-2xl">{heading}</h3>

        <div className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-2 lg:gap-12">
          <div ref={layersRef} className="relative min-h-[210px] flex-[5] lg:min-h-0" aria-live="polite">
            {points.map((pt, i) => (
              <div
                key={pt.num}
                aria-hidden={step !== i}
                className={`absolute inset-0 flex flex-col justify-center ${pinned ? '' : `transition-opacity duration-500 ${step === i ? 'opacity-100' : 'pointer-events-none opacity-0'}`}`}
              >
                <h4 className="max-w-[16ch] text-balance font-display text-[31px] font-semibold leading-[1.06] tracking-[-0.035em] text-[#00172F] sm:text-[48px] lg:text-[clamp(44px,4.5vw,72px)]">
                  <Words>{pt.title}</Words>
                </h4>
                <p data-line className="mt-4 max-w-[46ch] text-base leading-relaxed text-[#414651] sm:mt-6 sm:text-lg">
                  {pt.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="flex min-h-0 flex-[6] items-center justify-center lg:flex-none">
            <div ref={artRef} className="h-full max-h-[680px] w-full">
              <LessonScene kind={kind} step={step} label={points[step].title} className="block h-full w-full" />
            </div>
          </div>
        </div>

        <div className="no-print mt-4 grid grid-cols-4 gap-2 sm:gap-4">
          {points.map((pt, i) => (
            <button key={pt.num} type="button" aria-label={pt.title} aria-current={step === i ? 'step' : undefined} onClick={() => goTo(i)} className="py-3">
              <span className="block h-1 overflow-hidden rounded-full bg-[#00172F]/10">
                <span className={`block h-full origin-left rounded-full bg-[#00A854] transition-transform duration-700 ease-out ${step >= i ? 'scale-x-100' : 'scale-x-0'}`} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
