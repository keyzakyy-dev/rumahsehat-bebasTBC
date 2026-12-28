import React, { useState, useEffect, useRef, useMemo } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import {
  ChevronDown,
  Printer,
  Link2,
  Check,
  ArrowRight,
} from 'lucide-react'
import {
  getUiCopy,
  getEditorialKpis,
  getFaqItems,
  COMPARISON_DETAILS_SU,
} from '../data/contentSu'
import MitosFaktaSection, { MITOS_HOLD } from './MitosFaktaSection'
import CekRumahSection from './CekRumahSection'
import VideoSection from './VideoSection'
import TimSection from './TimSection'
import PageScrollbar from './PageScrollbar'
import { playClickSfx } from '../utils/sound'
import { clamp01, onScrollRead, usePinned, useScrollFrame } from '../utils/scrollScene'
import Reveal from './Reveal'
import { ToonButton } from './ToonUI'
import CountUpStat from './CountUpStat'
import CompareSection from './CompareSection'
import SiteFooter from './SiteFooter'
import Cite from './Cite'
import SourcesSection from './SourcesSection'
import { CITES } from '../data/references'
import StackPanel from './StackPanel'
import { SectionHead } from './SectionHead'
import { HouseScene, KpiArt, Yard } from './illustration/scenes'
import logoKemenkes from '../assets/refs/logo-kemenkes.svg'
import logoWho from '../assets/refs/logo-who.svg'

const COMPARISON_DETAILS = [
  {
    shortTab: 'Sirkulasi Udara',
    riskNote: 'Tanpa sirkulasi udara, droplet TBC bertahan lebih lama di ruangan tertutup.',
    actions: [
      'Buka pintu dan jendela tiap pagi.',
      'Pastikan lubang ventilasi bebas dari perabot atau plastik.',
    ],
  },
  {
    shortTab: 'Pencahayaan',
    riskNote: 'Kuman TBC bertahan lebih lama di sudut ruangan yang gelap dan lembap.',
    actions: [
      'Buka tirai sejak pagi agar cahaya menyinari kamar.',
      'Biarkan sinar matahari langsung masuk lewat jendela.',
    ],
  },
  {
    shortTab: 'Etika Batuk',
    riskNote: 'Batuk tanpa penutup menyebarkan droplet langsung ke udara sekitar.',
    actions: [
      'Tutup mulut dan hidung dengan lengan dalam atau tisu.',
      'Gunakan masker saat bergejala dan cuci tangan pakai sabun.',
    ],
  },
  {
    shortTab: 'Kualitas Kamar',
    riskNote: 'Asap rokok melemahkan saluran napas, sementara kasur lembap memperburuk udara.',
    actions: [
      'Terapkan aturan rumah bebas asap rokok di seluruh ruangan.',
      'Jemur kasur, bantal, dan selimut secara berkala.',
    ],
  },
  {
    shortTab: 'Sikap Keluarga',
    riskNote: 'Stigma membuat penderita menunda berobat sehingga penularan berlanjut.',
    actions: [
      'TBC bukan kutukan dan tidak menular lewat jabat tangan.',
      'Dampingi keluarga bergejala batuk ≥ 2 minggu ke Puskesmas.',
    ],
  },
]
const REFERENCE_LOGOS = [
  {
    id: 'kemenkes',
    alt: 'Kementerian Kesehatan Republik Indonesia',
    src: logoKemenkes,
    imgClass: 'h-8 w-auto',
    text: null,
  },
  {
    id: 'who',
    alt: 'World Health Organization (WHO)',
    src: logoWho,
    imgClass: 'h-8 w-auto',
    text: null,
  },
  {
    id: 'garut',
    text: { title: 'Pemkab Garut', sub: 'garutkab.go.id' },
  },
]

const LANDING_SECTION_IDS = ['perbandingan', 'mitos', 'cek-rumah', 'video', 'sumber', 'rujukan', 'tim']

export default function EditorialAfterSection({
  lang,
  muted,
  scrollRequest,
  onVisibleSectionChange,
  onOpenTour,
  onOpenMateri,
}) {
  const [openFaq, setOpenFaq] = useState(0)
  const [copied, setCopied] = useState(false)
  const [windowOpen, setWindowOpen] = useState(false)
  const windowTouchedRef = useRef(false)
  const heroRef = useRef(null)
  const heroTextRef = useRef(null)
  const scrollBoxRef = useRef(null)
  const scrollContentRef = useRef(null)
  const lenisRef = useRef(null)
  const programmaticUntilRef = useRef(0)
  const lastReportedRef = useRef('ringkasan')

  const ui = getUiCopy(lang)
  const pinned = usePinned()
  const kpis = getEditorialKpis(lang)
  const comparisonDetails = lang === 'su' ? COMPARISON_DETAILS_SU : COMPARISON_DETAILS
  const faqItems = getFaqItems(lang)
  const rulerSections = useMemo(
    () => [
      { id: '', label: ui.nav.ringkasan },
      { id: 'perbandingan', label: ui.nav.perbandingan },
      { id: 'mitos', label: ui.nav.mitos },
      { id: 'cek-rumah', label: ui.nav.cek },
      { id: 'video', label: ui.nav.video },
      { id: 'sumber', label: ui.footer.navFaq },
      { id: 'rujukan', label: ui.nav.sumber },
      { id: 'tim', label: ui.nav.tim },
    ],
    [lang]
  )

  // Rumah di hero mulai dalam keadaan pengap, lalu jendelanya terbuka sendiri satu kali
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setWindowOpen(true)
      return
    }
    const timer = window.setTimeout(() => {
      if (!windowTouchedRef.current) setWindowOpen(true)
    }, 2200)
    return () => window.clearTimeout(timer)
  }, [])

  // Hero: teks tertinggal pelan dan memudar saat halaman mulai digulir
  useScrollFrame(
    scrollBoxRef,
    heroRef,
    ({ rect, vh, vw }) => {
      const p = clamp01(-rect.top / vh)
      const el = heroTextRef.current
      el.style.transform = vw >= 1024 && p > 0 ? `translate3d(0,${p * 170}px,0)` : ''
      el.style.opacity = vw >= 1024 ? 1 - clamp01(p * 1.5) : ''
    },
    pinned
  )

  // Smooth scroll powered by Lenis on the landing page container
  useEffect(() => {
    const wrapper = scrollBoxRef.current
    const content = scrollContentRef.current
    if (!wrapper || !content) return

    const lenis = new Lenis({
      wrapper,
      content,
      eventsTarget: window,
      smoothWheel: true,
      lerp: 0.08,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.0,
      autoRaf: true,
      respectReducedMotion: true,
    })

    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollToSection = (sectionId, behavior = 'smooth') => {
    const box = scrollBoxRef.current
    if (!box) return
    const immediate = behavior === 'auto'
    programmaticUntilRef.current = immediate ? 0 : performance.now() + 1350
    lastReportedRef.current = sectionId
    if (onVisibleSectionChange) onVisibleSectionChange(sectionId)

    const lenis = lenisRef.current
    if (lenis) {
      const scrollOpts = immediate
        ? { immediate: true }
        : {
            duration: 1.25,
            onComplete: () => {
              programmaticUntilRef.current = 0
            },
          }

      if (sectionId === 'ringkasan') {
        lenis.scrollTo(0, scrollOpts)
        return
      }
      const target = box.querySelector(`#${sectionId}`)
      if (target) {
        lenis.scrollTo(target, scrollOpts)
      }
      return
    }

    if (sectionId === 'ringkasan') {
      box.scrollTo({ top: 0, behavior })
      return
    }
    const target = box.querySelector(`#${sectionId}`)
    if (target) {
      target.scrollIntoView({ behavior, block: 'start' })
    }
  }

  useEffect(() => {
    if (!scrollRequest || scrollRequest.seq === 0 || !scrollBoxRef.current) return
    scrollToSection(scrollRequest.id, 'smooth')
  }, [scrollRequest?.seq, scrollRequest?.id])

  // Automatic Scroll-Spy: keeps Navbar active item synchronized while manually scrolling
  useEffect(() => {
    const box = scrollBoxRef.current
    if (!box || !onVisibleSectionChange) return

    let lastRun = 0
    let trailing = 0
    const detectVisibleSection = () => {
      // Cukup beberapa kali per detik; pemeriksaan terakhir selalu dijalankan setelah scroll berhenti
      clearTimeout(trailing)
      trailing = window.setTimeout(detectOnce, 140)
      const now = performance.now()
      if (now - lastRun < 120) return
      lastRun = now
      detectOnce()
    }
    const detectOnce = () => {
      if (performance.now() < programmaticUntilRef.current) return

      const scrollTop = box.scrollTop
      const boxRect = box.getBoundingClientRect()
      const nearBottom = scrollTop + box.clientHeight >= box.scrollHeight - 80

      let detected = 'ringkasan'
      if (scrollTop < 120) {
        detected = 'ringkasan'
      } else if (nearBottom) {
        detected = LANDING_SECTION_IDS[LANDING_SECTION_IDS.length - 1]
      } else {
        const triggerY = boxRect.top + Math.min(220, box.clientHeight * 0.28)
        for (const id of LANDING_SECTION_IDS) {
          const el = box.querySelector(`#${id}`)
          if (!el) continue
          const rect = el.getBoundingClientRect()
          if (rect.top <= triggerY) {
            detected = id
          }
        }
      }

      if (detected !== lastReportedRef.current) {
        lastReportedRef.current = detected
        onVisibleSectionChange(detected)
      }
    }

    const off = onScrollRead(box, detectVisibleSection)
    return () => {
      off()
      clearTimeout(trailing)
    }
  }, [onVisibleSectionChange])

  const handleCopyLink = () => {
    playClickSfx(muted)
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {})
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <div
        ref={scrollBoxRef}
        id="ringkasan"
        className="custom-ruler-scroll fixed inset-0 z-40 overflow-x-hidden overflow-y-auto overscroll-contain bg-white text-[#181D27]"
      >
        <div ref={scrollContentRef}>
          {/* === BAND 1: VIDA HERO WITH 64x64 ARCHITECTURAL HAIRLINE GRID === */}
      <section ref={heroRef} className="vida-grid-bg relative overflow-hidden pt-[60px] sm:pt-[68px]">
        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-6">
            <div ref={heroTextRef} className="min-w-0 pt-10 sm:pt-16 lg:col-span-5 lg:self-center lg:py-20">
              <h1
                className="vida-hero-in font-display text-[42px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#00172F] sm:text-[58px] xl:text-[66px]"
                style={{ '--hero-delay': '0ms' }}
              >
                {ui.hero.titleLine1Prefix}
                <span className="text-[#00A854]">{ui.hero.titleLine1Accent}</span>,<br />
                {ui.hero.titleLine2Prefix}
                <span className="text-[#00A854]">{ui.hero.titleLine2Accent}</span>
              </h1>

              <p
                className="vida-hero-in mt-5 max-w-[30rem] text-[17px] leading-[1.6] text-[#414651] sm:text-[18px]"
                style={{ '--hero-delay': '120ms' }}
              >
                {ui.hero.subtitle}
              </p>

              <div
                className="vida-hero-in no-print mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center"
                style={{ '--hero-delay': '240ms' }}
              >
                <button
                  type="button"
                  onClick={() => {
                    playClickSfx(muted)
                    onOpenTour()
                  }}
                  className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#01EA75] px-7 text-base font-semibold text-[#00172F] transition hover:bg-[#00D96B] active:translate-y-px"
                >
                  <span>{ui.hero.ctaTour}</span>
                  <ArrowRight className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClickSfx(muted)
                    onOpenMateri?.()
                  }}
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-[#D5D7DA] bg-white px-7 text-base font-medium text-[#00172F] transition hover:border-[#00172F] active:translate-y-px"
                >
                  {ui.hero.ctaMateri}
                </button>
              </div>
            </div>

            {/* Rumah hidup: jendelanya bisa dibuka dan ditutup pengunjung */}
            <div
              className="vida-hero-in min-w-0 lg:col-span-7 lg:-mr-6 lg:pt-8 xl:-mr-10"
              style={{ '--hero-delay': '180ms' }}
            >
              <HouseScene
                yard
                open={windowOpen ? 1 : 0}
                sun={windowOpen ? 1 : 0}
                germs={windowOpen ? 0 : 1}
                happy={windowOpen ? 1 : 0}
                label={windowOpen ? ui.hero.stateOpen : ui.hero.stateClosed}
                className="-mb-[5px] block h-auto w-full"
              />
            </div>
          </div>
        </div>

        {/* Halaman rumah: rumput, bunga, pagar, dan papan kayu untuk membuka jendela */}
        <div className="relative bg-white">
          <Yard className="pointer-events-none absolute left-1/2 top-0 max-w-none -translate-x-1/2" />
          <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 px-4 sm:px-8 lg:grid-cols-12 lg:gap-6">
            <div className="toon flex h-[215px] justify-center pt-4 lg:pt-6 lg:col-span-7 lg:col-start-6 lg:-mr-6 xl:-mr-10">
              <div className="toon-signpost h-fit">
                <div className="toon-wood flex flex-col items-center gap-2.5 px-4 pb-3.5 pt-3 sm:flex-row sm:gap-5 sm:py-3 sm:pl-6 sm:pr-4">
                  <p
                    aria-live="polite"
                    className="text-balance text-center text-[16px] font-bold leading-snug sm:min-w-[236px] sm:max-w-[250px] sm:text-left sm:text-[17px]"
                  >
                    {windowOpen ? ui.hero.stateOpen : ui.hero.stateClosed}
                  </p>
                  <ToonButton
                    tone={windowOpen ? undefined : 'leaf'}
                    icon="wind"
                    className="no-print"
                    onClick={() => {
                      playClickSfx(muted)
                      windowTouchedRef.current = true
                      setWindowOpen((v) => !v)
                    }}
                  >
                    {windowOpen ? ui.hero.closeWindow : ui.hero.openWindow}
                  </ToonButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === BAND 2: FAKTA KUNCI + RUJUKAN RESMI === */}
      <section className="overflow-x-clip bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-8 lg:gap-14">
            {kpis.map((kpi, idx) => (
              <Reveal key={kpi.value} delay={idx * 120} className="flex min-w-0 items-center gap-5 md:block">
                <KpiArt index={idx} className="h-auto w-[104px] shrink-0 sm:w-[132px]" />
                <div className="min-w-0">
                  <p className="font-display text-[30px] font-semibold leading-tight tracking-[-0.02em] tabular-nums text-[#00172F] md:mt-5 lg:text-[36px]">
                    {idx === 0 ? (
                      <CountUpStat prefix="≥ " target={2} suffix={ui.hero.kpi0Suffix} duration={900} delay={160} />
                    ) : idx === 1 ? (
                      <CountUpStat target={5} suffix={ui.hero.kpi1Suffix} duration={1050} delay={300} />
                    ) : (
                      ui.hero.kpi2Suffix
                    )}
                  </p>
                  <p className="mt-1.5 max-w-[34ch] text-[15px] leading-relaxed text-[#535862] sm:text-base">
                    {kpi.label}
                  </p>
                  <Cite ids={CITES.kpi[idx]} className="mt-1.5" />
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex flex-col gap-5 border-t border-[#EAECF0] pt-7 sm:mt-16 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <p className="shrink-0 text-[15px] text-[#535862]">{ui.hero.refLabel}</p>
            <ul className="grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:flex sm:flex-wrap sm:gap-x-12">
              {REFERENCE_LOGOS.map((item) => (
                <li key={item.id} className="flex items-center gap-2.5">
                  {item.src && <img src={item.src} alt={item.alt} className={`${item.imgClass} shrink-0 object-contain`} />}
                  {item.text && (
                    <span className="flex flex-col leading-tight">
                      <span className="font-display text-[15px] font-medium text-[#00172F]">{item.text.title}</span>
                      <span className="text-[13.5px] text-[#535862]">{item.text.sub}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                playClickSfx(muted)
                scrollToSection('rujukan', 'smooth')
              }}
              className="no-print min-h-[44px] shrink-0 self-start text-base font-semibold text-[#007A3D] underline decoration-[#9ADDB8] underline-offset-4 transition hover:decoration-[#007A3D] lg:self-auto"
            >
              {ui.footer.allSources}
            </button>
          </Reveal>
        </div>
      </section>

      {/* === PERBANDINGAN SAMPAI TIM: adegan yang saling menyambung lewat scroll === */}
      <CompareSection lang={lang} muted={muted} details={comparisonDetails} scrollBoxRef={scrollBoxRef} onOpenTour={onOpenTour} />
      <MitosFaktaSection lang={lang} muted={muted} scrollBoxRef={scrollBoxRef} />

      <div className="relative z-10" style={pinned ? { marginTop: MITOS_HOLD } : undefined}>
        <StackPanel id="cek-rumah" scrollBoxRef={scrollBoxRef} className="bg-white">
          <CekRumahSection lang={lang} muted={muted} />
        </StackPanel>
        <StackPanel id="video" scrollBoxRef={scrollBoxRef} className="bg-[#ECFDF3]">
          <VideoSection lang={lang} muted={muted} />
        </StackPanel>
        <StackPanel id="sumber" scrollBoxRef={scrollBoxRef} className="bg-white">
          <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-14">
            <SectionHead desc={ui.faq.desc} className="lg:col-span-4">
              {ui.faq.headingPrefix}
              <span className="text-[#00A854]">{ui.faq.headingAccent}</span>
            </SectionHead>

            <Reveal delay={100} className="min-w-0 lg:col-span-8">
              <div className="divide-y divide-[#E1EAE5]">
                {faqItems.map((item, idx) => {
                  const isOpen = openFaq === idx
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => {
                          playClickSfx(muted)
                          setOpenFaq(isOpen ? null : idx)
                        }}
                        className="flex w-full items-start justify-between gap-5 py-5 text-left font-display text-lg leading-snug text-[#00172F] transition hover:text-[#007A3D] sm:text-xl"
                      >
                        <span className={isOpen ? 'font-semibold' : 'font-medium'}>{item.q}</span>
                        <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-[#00A854] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isOpen && (
                        <div className="vida-panel-in max-w-[64ch] pb-6">
                          <p className="text-base leading-relaxed text-[#535862] sm:text-[17px]">{item.a}</p>
                          <Cite ids={CITES.faq[idx]} className="mt-2" />
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="no-print mt-8 flex flex-wrap items-center gap-x-7 gap-y-1">
                <p className="mr-auto text-base text-[#535862]">{ui.faq.shareTitle}</p>
                <button type="button" onClick={handleCopyLink} className="inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-[#007A3D] transition hover:text-[#00A854]">
                  {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                  {copied ? ui.faq.copied : ui.faq.copyLink}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClickSfx(muted)
                    window.print()
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-[#007A3D] transition hover:text-[#00A854]"
                >
                  <Printer className="h-4 w-4" />
                  {ui.faq.printPdf}
                </button>
              </div>
            </Reveal>
          </div>
        </StackPanel>

        <StackPanel id="rujukan" scrollBoxRef={scrollBoxRef} className="bg-[#ECFDF3]">
          <SourcesSection lang={lang} />
        </StackPanel>

        <TimSection lang={lang} scrollBoxRef={scrollBoxRef} />
      </div>

      <SiteFooter
        lang={lang}
        muted={muted}
        scrollBoxRef={scrollBoxRef}
        onJump={(id) => scrollToSection(id, 'smooth')}
        onOpenTour={onOpenTour}
        onOpenMateri={onOpenMateri}
      />
        </div>
      </div>

      {/* Custom Clinical Medical Ruler Scrollbar (Desktop & Tablet md+) */}
      <PageScrollbar
        scrollBoxRef={scrollBoxRef}
        scrollContentRef={scrollContentRef}
        lenisRef={lenisRef}
        sections={rulerSections}
        lang={lang}
      />
    </>
  )
}
