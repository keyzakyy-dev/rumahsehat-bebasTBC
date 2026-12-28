import React, { useRef, useState } from 'react'
import Cite from './Cite'
import { CITES } from '../data/references'
import { ArrowRight, Check, X } from 'lucide-react'
import { getComparisonRows, getUiCopy } from '../data/contentSu'
import { playClickSfx } from '../utils/sound'
import { animateLayer, clamp01, smooth, usePinned, useScrollFrame } from '../utils/scrollScene'
import { pillPrimary, Words } from './SectionHead'
import { HouseScene } from './illustration/scenes'

const STEPS = 7 // pembuka, lima kebiasaan, penutup
const STEP_VH = 0.62
const GROW_VH = 0.95 // jendela membesar menjadi latar bagian berikutnya
// letak jendela pada gambar rumah (viewBox 1800 x 1200), dalam pecahan lebar dan tinggi
const WIN = { x: 0.4222, y: 0.6417, w: 400 / 1800, h: 262 / 1200 }
const OVERLAP_VH = 0.6 // bagian Mitos mulai naik di sini

/** Satu rumah yang diam di layar dan membaik selama halaman digulir. */
export default function CompareSection({ lang, muted, details, scrollBoxRef, onOpenTour }) {
  const ui = getUiCopy(lang).compare
  const rows = getComparisonRows(lang)
  const pinned = usePinned()
  const wrapRef = useRef(null)
  const houseRef = useRef(null)
  const growRef = useRef(null)
  const [step, setStep] = useState(0)

  const stageRef = useRef(null)
  const stepsRef = useRef(null)
  const move = useRef([0, 0])
  const drive = useRef({ open: 0, sun: 0, mask: 0, smoke: 1, germs: 1, happy: 0 })

  useScrollFrame(
    scrollBoxRef,
    wrapRef,
    ({ rect, vh, vw, m }) => {
      const y = -rect.top / vh
      const s = y / STEP_VH
      const t = clamp01((y - STEPS * STEP_VH) / GROW_VH)
      setStep(Math.min(STEPS - 1, Math.max(0, Math.floor(s + 0.42))))

      // Rumah: tiap kebiasaan membuka pelan mengikuti jari, bukan sekaligus
      const on = (i) => smooth((s - i + 0.42) / 0.62)
      drive.current = {
        open: on(1),
        sun: on(2),
        mask: on(3) - on(5),
        smoke: 1 - on(4),
        germs: 1 - (on(1) + on(2) + on(3) + on(4) + on(5)) / 5,
        happy: on(2) * 0.4 + on(5) * 0.6,
      }

      // Teks: kata naik satu per satu, lalu seluruh lapisan terangkat saat langkah berikutnya datang
      stageRef.current.querySelectorAll('[data-layer]').forEach((el, i) => {
        const q = s - i
        const last = i === STEPS - 1
        const enter = i === 0 ? clamp01((q + 1.15) / 0.95) : clamp01((q + 0.42) / 0.36)
        const leave = last ? smooth(t * 2.6) : smooth((q - 0.38) / 0.2)
        animateLayer(el, enter, leave, q - 0.1)
      })

      // Kamera: rumah naik saat datang, mendekat pelan, lalu menembus jendela
      const house = houseRef.current
      const come = smooth((y + 0.95) / 0.95)
      const push = 0.82 + come * 0.18 + clamp01(y / (STEPS * STEP_VH)) * 0.05
      const fly = t * t * (3 - 2 * t)

      // Letak tengah jendela tanpa transform, supaya kamera bisa menuju persis ke sana
      const { stage, now } = m
      const cx = now.left - stage.left + now.width * WIN.x - move.current[0]
      const cy = now.top - stage.top + now.height * WIN.y - move.current[1]
      const w = m.width * WIN.w
      const h = m.height * WIN.h
      const full = Math.max(vw / w, vh / h) * 1.12
      const z = push * Math.pow(full / push, fly)
      const lead = Math.min(1, fly * 1.6)
      const tx = (vw / 2 - cx) * lead
      const ty = (1 - come) * vh * 0.2 + (vh / 2 - cy) * lead
      move.current = [tx, ty]
      house.style.transform = `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) scale(${z.toFixed(4)})`
      stepsRef.current.style.opacity = 1 - smooth(t * 4)

      // Langit di dalam jendela berubah menjadi latar bagian Mitos
      const g = growRef.current
      g.style.visibility = t > 0.3 ? 'visible' : 'hidden'
      if (t <= 0.3) return
      const inset = (a) => Math.max(0, a).toFixed(1)
      const left = cx + tx - (w * z) / 2
      const top = cy + ty - (h * z) / 2
      g.style.clipPath = `inset(${inset(top)}px ${inset(vw - left - w * z)}px ${inset(vh - top - h * z)}px ${inset(left)}px)`
      g.style.opacity = smooth((t - 0.3) / 0.5)
      const tone = smooth((t - 0.5) / 0.5)
      const c = [169, 226, 245].map((a, n) => Math.round(a + ([221, 248, 232][n] - a) * tone))
      g.style.backgroundColor = `rgb(${c})`
    },
    pinned,
    {
      measure: () => ({
        stage: stageRef.current.getBoundingClientRect(),
        now: houseRef.current.getBoundingClientRect(),
        width: houseRef.current.offsetWidth,
        height: houseRef.current.offsetHeight,
      }),
    }
  )

  const goTo = (i) => {
    playClickSfx(muted)
    if (!pinned) return setStep(i)
    const box = scrollBoxRef.current
    const top = box.scrollTop + wrapRef.current.getBoundingClientRect().top + i * STEP_VH * box.clientHeight + 2
    box.scrollTo({ top, behavior: 'smooth' })
  }

  // Saat adegan terkunci, posisi dan pudar diatur tiap frame oleh scroll di atas
  const layer = (i) => ({
    'data-layer': true,
    'aria-hidden': step !== i,
    inert: step !== i ? '' : undefined,
    className: `absolute inset-0 flex flex-col justify-end lg:justify-center ${
      pinned ? '' : `transition-opacity duration-500 ${step === i ? 'opacity-100' : 'pointer-events-none opacity-0'}`
    }`,
  })
  const giant = 'text-balance font-display text-[46px] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-[72px] lg:text-[clamp(60px,6.4vw,104px)]'

  return (
    <section id="perbandingan" ref={wrapRef} className="relative" style={pinned ? { height: `${(1 + STEPS * STEP_VH + GROW_VH + OVERLAP_VH) * 100}vh` } : undefined}>
      <div key={pinned ? 'pin' : 'flat'} ref={stageRef} className={`${pinned ? 'sticky top-0 h-[100dvh]' : 'relative min-h-[720px]'} overflow-hidden bg-white`}>
        <div className="mx-auto flex h-full min-h-[inherit] max-w-[1440px] flex-col px-6 pb-5 pt-[84px] sm:px-10 sm:pt-[100px] lg:pb-8">
          <div className="flex min-h-0 flex-1 flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-stretch lg:gap-10">
            <div className="relative min-h-0 flex-1" aria-live="polite">
              <div {...layer(0)}>
                <h2 className={`${giant} text-[#00172F]`}><Words>{ui.headingTop}</Words></h2>
              </div>

              {rows.map((row, i) => (
                <div key={row.aspect} {...layer(i + 1)}>
                  <p data-line className="text-base font-medium text-[#007A3D] sm:text-lg">{row.aspect}</p>
                  <h3 className="mt-2 max-w-[20ch] text-balance font-display text-[27px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#00172F] sm:text-[40px] lg:text-[clamp(34px,3.3vw,54px)]">
                    <Words>{row.good}</Words>
                  </h3>
                  <p data-line className="mt-3 flex max-w-[44ch] gap-2.5 text-[15px] leading-snug text-[#667085] sm:mt-5 sm:text-lg">
                    <X className="mt-[3px] h-4 w-4 shrink-0 text-[#D9573B]" strokeWidth={3} />
                    <s className="decoration-[#D9573B]/60">{row.bad}</s>
                  </p>
                  {details[i].actions.map((a) => (
                    <p key={a} data-line className="mt-2 flex max-w-[44ch] gap-2.5 text-[15px] leading-snug text-[#414651] sm:text-lg">
                      <Check className="mt-[3px] h-4 w-4 shrink-0 text-[#00A854]" strokeWidth={3} />
                      {a}
                    </p>
                  ))}
                  <div data-line>
                    <Cite ids={CITES.compare[i]} className="mt-3 sm:mt-4" />
                  </div>
                </div>
              ))}

              <div {...layer(STEPS - 1)}>
                <p className={`${giant} text-[#00A854]`}><Words>{ui.headingBottom.charAt(0).toUpperCase() + ui.headingBottom.slice(1)}</Words></p>
                <button
                  type="button"
                  data-line
                  onClick={() => {
                    playClickSfx(muted)
                    onOpenTour()
                  }}
                  className={`mt-6 self-start sm:mt-8 ${pillPrimary}`}
                >
                  {ui.viewIn3d}
                  <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="flex items-end lg:items-center">
              <div ref={houseRef} style={{ transformOrigin: '42.22% 64.17%' }} className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
                <HouseScene
                  yard
                  drive={pinned ? drive : null}
                  open={step >= 1 ? 1 : 0}
                  sun={step >= 2 ? 1 : 0}
                  mask={step === 3 || step === 4 ? 1 : 0}
                  smoke={step >= 4 ? 0 : 1}
                  germs={Math.max(0, 5 - step) / 5}
                  happy={step >= 5 ? 1 : step >= 2 ? 0.4 : 0}
                  label={step === 0 ? ui.headingTop : ui.headingBottom}
                  className="block h-auto w-full"
                />
              </div>
            </div>
          </div>

          {/* Penunjuk langkah, bisa ditekan */}
          <div ref={stepsRef} className="no-print mt-4 grid grid-cols-5 gap-2 sm:gap-4 lg:mt-6">
            {rows.map((row, i) => (
              <button key={row.aspect} type="button" aria-label={row.aspect} aria-current={step === i + 1 ? 'step' : undefined} onClick={() => goTo(i + 1)} className="group py-2 text-left">
                <span className="block h-1 overflow-hidden rounded-full bg-[#E1EAE5]">
                  <span className={`block h-full origin-left rounded-full bg-[#00C763] transition-transform duration-700 ease-out ${step > i ? 'scale-x-100' : 'scale-x-0'}`} />
                </span>
                <span className={`mt-2 hidden text-[15px] transition-colors md:block ${step === i + 1 ? 'font-semibold text-[#00172F]' : 'text-[#667085] group-hover:text-[#00172F]'}`}>
                  {details[i].shortTab}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div ref={growRef} aria-hidden="true" style={{ visibility: 'hidden' }} className="absolute inset-0 bg-[#DDF8E8]" />
      </div>
    </section>
  )
}

export const COMPARE_OVERLAP = `${-OVERLAP_VH * 100}vh`
