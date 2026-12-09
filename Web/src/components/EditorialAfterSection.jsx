import React, { useState, useEffect, useRef, useMemo } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Printer,
  Link2,
  Check,
  ShieldCheck,
  ArrowRight,
  Wind,
  Sun,
  CigaretteOff,
  Heart,
  CheckCircle2,
  ArrowUp,
} from 'lucide-react'
import {
  getUiCopy,
  getEditorialKpis,
  getComparisonRows,
  getFaqItems,
  COMPARISON_DETAILS_SU,
  HERO_MOCKUP_NOTES_SU,
} from '../data/contentSu'
import MitosFaktaSection from './MitosFaktaSection'
import CekRumahSection from './CekRumahSection'
import VideoSection from './VideoSection'
import TimSection from './TimSection'
import MedicalRulerScrollbar from './MedicalRulerScrollbar'
import { playClickSfx } from '../utils/sound'
import BrandLogo from './BrandLogo'
import Reveal from './Reveal'
import CountUpStat from './CountUpStat'
import logoItg from '../assets/logo-itg.png'
import logoKemenkes from '../assets/refs/logo-kemenkes.svg'
import logoWho from '../assets/refs/logo-who.svg'
import logoPuskesmas from '../assets/refs/logo-puskesmas.svg'

const COMPARISON_ICONS = [Wind, Sun, ShieldCheck, CigaretteOff, Heart]
const COMPARISON_DETAILS = [
  {
    shortTab: 'Sirkulasi Udara',
    riskNote: 'Tanpa sirkulasi udara, droplet TBC bertahan lebih lama di ruangan tertutup.',
    actions: [
      'Buka jendela minimal 1-2 jam setiap pagi.',
      'Pastikan lubang ventilasi bebas dari perabot atau plastik.',
    ],
  },
  {
    shortTab: 'Pencahayaan',
    riskNote: 'Kuman TBC bertahan lebih lama di sudut ruangan yang gelap dan lembap.',
    actions: [
      'Buka tirai sejak pagi agar cahaya menyinari kamar.',
      'Gunakan genteng kaca di ruangan minim jendela.',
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
    id: 'puskesmas',
    alt: 'Puskesmas Kabupaten Garut',
    src: logoPuskesmas,
    imgClass: 'h-8 w-8',
    text: { title: 'Puskesmas', sub: 'Kab. Garut' },
  },
  {
    id: 'itg',
    alt: 'Institut Teknologi Garut',
    src: logoItg,
    imgClass: 'h-8 w-8',
    text: { title: 'ITG Garut', sub: 'Proyek A2' },
  },
]

const HERO_MOCKUP_FRAMES = [
  {
    activeCount: 3,
    scanningIdx: 3,
    score: 60,
    note: 'Sirkulasi, cahaya, dan etika batuk aktif menjaga udara bersih.',
  },
  {
    activeCount: 4,
    scanningIdx: 4,
    score: 80,
    note: 'Kualitas kamar terjaga bebas asap rokok dan tidak lembap.',
  },
  {
    activeCount: 5,
    scanningIdx: -1,
    score: 100,
    note: 'Seluruh 5 pilar aktif. Rumah aman dan optimal bebas TBC.',
  },
  {
    activeCount: 5,
    scanningIdx: -1,
    score: 100,
    note: 'Seluruh 5 pilar aktif. Rumah aman dan optimal bebas TBC.',
  },
  {
    activeCount: 2,
    scanningIdx: 2,
    score: 40,
    note: 'Menyelaraskan pilar harian untuk perlindungan rumah.',
  },
]

const LANDING_SECTION_IDS = ['perbandingan', 'mitos', 'cek-rumah', 'video', 'sumber', 'tim']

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
  const [activeCompareIdx, setActiveCompareIdx] = useState(0)
  const [mockupFrameIdx, setMockupFrameIdx] = useState(0)
  const scrollBoxRef = useRef(null)
  const scrollContentRef = useRef(null)
  const lenisRef = useRef(null)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const programmaticUntilRef = useRef(0)
  const lastReportedRef = useRef('ringkasan')

  const ui = getUiCopy(lang)
  const kpis = getEditorialKpis(lang)
  const comparisonRows = getComparisonRows(lang)
  const comparisonDetails = lang === 'su' ? COMPARISON_DETAILS_SU : COMPARISON_DETAILS
  const faqItems = getFaqItems(lang)
  const rawMockupFrame = HERO_MOCKUP_FRAMES[mockupFrameIdx] || HERO_MOCKUP_FRAMES[0]
  const mockupFrame =
    lang === 'su'
      ? {
          ...rawMockupFrame,
          note:
            mockupFrameIdx === 4
              ? 'Nyaluyukeun pilar sapopoe pikeun panangtayungan imah.'
              : HERO_MOCKUP_NOTES_SU[Math.min(mockupFrameIdx, HERO_MOCKUP_NOTES_SU.length - 1)] ||
                rawMockupFrame.note,
        }
      : rawMockupFrame

  const rulerSections = useMemo(
    () => [
      { id: '', label: ui.nav.ringkasan },
      { id: 'perbandingan', label: ui.nav.perbandingan },
      { id: 'mitos', label: ui.nav.mitos },
      { id: 'cek-rumah', label: ui.nav.cek },
      { id: 'video', label: ui.nav.video },
      { id: 'sumber', label: ui.footer.navFaq },
      { id: 'tim', label: ui.nav.tim },
    ],
    [lang]
  )

  // Idle autoplay showcase loop for the non-interactive hero preview mockup
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setMockupFrameIdx(2)
      return
    }
    const timer = window.setInterval(() => {
      setMockupFrameIdx((prev) => (prev + 1) % HERO_MOCKUP_FRAMES.length)
    }, 2100)
    return () => window.clearInterval(timer)
  }, [])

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

  const jumpToSection = (sectionId) => {
    playClickSfx(muted)
    scrollToSection(sectionId, 'smooth')
  }

  useEffect(() => {
    if (!scrollRequest || scrollRequest.seq === 0 || !scrollBoxRef.current) return
    scrollToSection(scrollRequest.id, 'smooth')
  }, [scrollRequest?.seq, scrollRequest?.id])

  // Back-to-top visibility: appears after scrolling past the hero
  useEffect(() => {
    const box = scrollBoxRef.current
    if (!box) return
    const update = () => setShowBackToTop(box.scrollTop > 480)
    update()
    box.addEventListener('scroll', update, { passive: true })
    return () => box.removeEventListener('scroll', update)
  }, [])

  const handleBackToTop = () => {
    playClickSfx(muted)
    scrollToSection('ringkasan', 'smooth')
  }

  // Automatic Scroll-Spy: keeps Navbar active item synchronized while manually scrolling
  useEffect(() => {
    const box = scrollBoxRef.current
    if (!box || !onVisibleSectionChange) return

    let rafId = null
    const detectVisibleSection = () => {
      rafId = null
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

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(detectVisibleSection)
      }
    }

    box.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      box.removeEventListener('scroll', handleScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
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
        className="custom-ruler-scroll fixed inset-0 z-40 overflow-x-hidden overflow-y-auto overscroll-contain bg-white pt-[60px] text-[#181D27] sm:pt-[68px]"
      >
        <div ref={scrollContentRef}>
          {/* === BAND 1: VIDA HERO WITH 64x64 ARCHITECTURAL HAIRLINE GRID === */}
      <section className="vida-grid-bg relative overflow-hidden border-b border-[#EAECF0]">
        {/* Soft radial white mask fading grid gently on left so right visual pops like VIDA */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 75% at 15% 45%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.25) 68%, rgba(255,255,255,0) 100%)',
          }}
        />
        {/* Faint floating mint accent square washes like VIDA's SVG checker */}
        <div className="vida-float-slow pointer-events-none absolute right-[12%] top-16 hidden h-16 w-16 bg-[#ECFDF3]/85 sm:block" />
        <div
          className="vida-float-slow pointer-events-none absolute right-[36%] bottom-16 hidden h-16 w-16 bg-[#ECFDF3]/75 sm:block"
          style={{ animationDelay: '1.8s' }}
        />

        <div className="relative mx-auto max-w-[1280px] px-4 pt-9 pb-12 sm:px-8 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: VIDA Staggered Headline + Bold Stats + Marquee + Primary 3D Tour CTA */}
            <div className="min-w-0 lg:col-span-6">
              <h1
                className="vida-hero-in font-display text-[36px] font-medium leading-[1.12] tracking-[-0.02em] text-[#0A0D12] sm:text-[48px] lg:text-[54px]"
                style={{ '--hero-delay': '0ms' }}
              >
                {ui.hero.titleLine1Prefix}
                <span className="text-[#00C763]">{ui.hero.titleLine1Accent}</span>,<br />
                {ui.hero.titleLine2Prefix}
                <span className="text-[#00C763]">{ui.hero.titleLine2Accent}</span>
              </h1>

              <p
                className="vida-hero-in mt-4 max-w-lg text-[16px] font-normal leading-[1.6] text-[#535862] sm:text-[17px]"
                style={{ '--hero-delay': '150ms' }}
              >
                {ui.hero.subtitle}
              </p>

              {/* VIDA 2-Column Clean Typographic Hero Metrics */}
              <div
                className="vida-hero-in mt-7 grid max-w-md grid-cols-2 gap-4 sm:mt-8 sm:gap-6"
                style={{ '--hero-delay': '300ms' }}
              >
                <div>
                  <p className="whitespace-nowrap font-display text-[32px] font-medium tracking-[-0.02em] tabular-nums text-[#00172F] sm:text-[38px] lg:text-[42px]">
                    <CountUpStat prefix="≥ " target={2} suffix={ui.hero.stat1Suffix} duration={850} delay={320} />
                  </p>
                  <p className="mt-1 text-[13px] font-normal leading-relaxed text-[#535862] sm:text-xs">
                    {ui.hero.stat1Desc}
                  </p>
                </div>
                <div>
                  <p className="whitespace-nowrap font-display text-[32px] font-medium tracking-[-0.02em] tabular-nums text-[#00172F] sm:text-[38px] lg:text-[42px]">
                    <CountUpStat target={5} suffix={ui.hero.stat2Suffix} duration={950} delay={420} />
                  </p>
                  <p className="mt-1 text-[13px] font-normal leading-relaxed text-[#535862] sm:text-xs">
                    {ui.hero.stat2Desc}
                  </p>
                </div>
              </div>

              {/* VIDA-Style Official Reference Logo Marquee with Edge Fade */}
              <div
                className="vida-hero-in mt-7 pt-5 sm:mt-8"
                style={{ '--hero-delay': '430ms' }}
              >
                <p className="text-[11.5px] font-normal uppercase tracking-[0.18em] text-[#535862] sm:text-[11px]">
                  {ui.hero.refLabel}
                </p>
                <div
                  className="vida-marquee-mask relative mt-3 w-full max-w-full overflow-hidden py-1"
                  aria-label="Logo instansi rujukan resmi"
                >
                  <div className="vida-marquee-track items-center">
                    {[0, 1].map((dupIdx) => (
                      <div
                        key={dupIdx}
                        aria-hidden={dupIdx === 1}
                        className="flex shrink-0 items-center gap-7 pr-7 sm:gap-9 sm:pr-9"
                      >
                        {REFERENCE_LOGOS.map((item) => (
                          <div
                            key={`${dupIdx}-${item.id}`}
                            title={item.alt}
                            className="flex shrink-0 items-center gap-2.5 opacity-90 transition-opacity duration-200 hover:opacity-100"
                          >
                            <img
                              src={item.src}
                              alt={dupIdx === 0 ? item.alt : ''}
                              className={`${item.imgClass} shrink-0 object-contain`}
                            />
                            {item.text && (
                              <span className="flex flex-col leading-tight">
                                <span className="font-display text-[13px] font-medium text-[#00172F]">
                                  {item.text.title}
                                </span>
                                <span className="text-[10.5px] font-normal text-[#535862]">
                                  {item.text.sub}
                                </span>
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* VIDA Signature Dual CTA Row: Highlights 3D Tour as Star Experience */}
              <div
                className="vida-hero-in no-print mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8 sm:gap-5"
                style={{ '--hero-delay': '560ms' }}
              >
                <button
                  type="button"
                  onClick={() => {
                    playClickSfx(muted)
                    onOpenTour()
                  }}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#01EA75] px-6 py-3.5 text-[15px] font-medium text-[#00172F] transition hover:brightness-95 sm:py-3 sm:text-sm"
                >
                  <span>{ui.hero.ctaTour}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Right Column: VIDA-Style Non-Interactive Idle-Animated macOS Preview Mockup */}
            <div
              aria-hidden="true"
              className="vida-hero-in pointer-events-none mx-auto w-full min-w-0 max-w-2xl select-none lg:col-span-6 lg:max-w-none"
              style={{ '--hero-delay': '240ms' }}
            >
              <div className="vida-mockup-float overflow-hidden rounded-[18px] border border-[#EAECF0] bg-white shadow-[0_24px_64px_rgba(16,24,40,0.12)]">
                {/* macOS Traffic Lights Top Chrome */}
                <div className="flex items-center justify-between gap-2 border-b border-[#EAECF0] bg-[#FAFAFA] px-3.5 py-2.5 sm:px-4 sm:py-3">
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="truncate text-[10.5px] font-normal text-[#535862] sm:text-[11px]">
                    {ui.hero.mockupBar}
                  </span>
                  <span className="hidden w-10 sm:block" />
                </div>

                {/* Inner Mint-Header Idle Showcase (Pure Animated Mockup with Per-Element Entrance) */}
                <div className="grid grid-cols-1 gap-3.5 p-3.5 sm:grid-cols-12 sm:gap-4 sm:p-5">
                  <div
                    className="vida-mockup-item-in min-w-0 rounded-2xl border border-[#EAECF0] bg-white p-3 sm:col-span-7 sm:p-3.5"
                    style={{ '--item-delay': '380ms' }}
                  >
                    <div
                      className="vida-mockup-item-in border-b border-[#EAECF0] px-1 pb-2.5"
                      style={{ '--item-delay': '520ms' }}
                    >
                      <p className="text-xs font-medium text-[#00172F]">{ui.hero.mockupListTitle}</p>
                      <p className="mt-0.5 text-[11px] font-normal text-[#535862]">
                        {ui.hero.mockupListDesc}
                      </p>
                    </div>

                    <div className="mt-2.5 space-y-1.5 sm:mt-3 sm:space-y-2">
                      {comparisonRows.map((row, idx) => {
                        const Icon = COMPARISON_ICONS[idx] || ShieldCheck
                        const active = idx < mockupFrame.activeCount
                        const isScanning = idx === mockupFrame.scanningIdx
                        return (
                          <div
                            key={row.aspect}
                            style={{ '--item-delay': `${680 + idx * 140}ms` }}
                            className={`vida-mockup-item-in flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 transition-colors duration-700 sm:py-2.5 ${
                              active
                                ? 'bg-[#ECFDF3]/55'
                                : isScanning
                                ? 'bg-[#F6FEF9]'
                                : 'bg-[#FAFAFA]'
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-2.5">
                              <Icon
                                className={`h-3.5 w-3.5 shrink-0 transition-colors duration-700 ${
                                  active
                                    ? 'text-[#00C763]'
                                    : isScanning
                                    ? 'text-[#009E4F]'
                                    : 'text-[#8E95A2]'
                                }`}
                              />
                              <span
                                className={`truncate text-xs transition-colors duration-700 ${
                                  active
                                    ? 'font-medium text-[#0A0D12]'
                                    : 'font-normal text-[#535862]'
                                }`}
                              >
                                {row.aspect}
                              </span>
                            </span>
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-colors duration-700 ${
                                active
                                  ? 'bg-[#01EA75] text-[#00172F]'
                                  : isScanning
                                  ? 'border border-[#00C763] bg-[#ECFDF3]'
                                  : 'border border-[#D5D7DA] bg-white'
                              }`}
                            >
                              {active ? (
                                <Check className="h-2.5 w-2.5 stroke-[3]" />
                              ) : isScanning ? (
                                <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#00C763]" />
                              ) : null}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Right Idle Animated Status Card inside macOS Preview */}
                  <div
                    className="vida-mockup-item-in flex min-w-0 flex-col justify-between rounded-2xl border border-[#EAECF0] bg-[#FAFAFA] p-3.5 sm:col-span-5 sm:p-4"
                    style={{ '--item-delay': '480ms' }}
                  >
                    <div>
                      <div
                        className="vida-mockup-item-in flex items-center justify-between gap-2"
                        style={{ '--item-delay': '720ms' }}
                      >
                        <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#535862]">
                          {ui.hero.mockupAirLabel}
                        </span>
                        <span className="inline-flex h-2 w-2 rounded-full bg-[#01EA75] animate-pulse" />
                      </div>
                      <p
                        className="vida-mockup-item-in mt-1 font-display text-3xl font-normal tracking-[-0.02em] tabular-nums text-[#00172F] transition-all duration-700 sm:text-4xl"
                        style={{ '--item-delay': '880ms' }}
                      >
                        {mockupFrame.score}%
                      </p>
                      <div
                        className="vida-mockup-item-in mt-2.5 h-2 overflow-hidden rounded-full bg-[#EAECF0] sm:mt-3"
                        style={{ '--item-delay': '1040ms' }}
                      >
                        <div
                          className={`h-full rounded-full transition-all duration-700 ease-out ${
                            mockupFrame.score === 100
                              ? 'bg-[#01EA75]'
                              : mockupFrame.score >= 60
                              ? 'bg-[#00C763]'
                              : 'bg-[#47D88A]'
                          }`}
                          style={{ width: `${mockupFrame.score}%` }}
                        />
                      </div>
                      <p
                        className="vida-mockup-item-in mt-2.5 text-[11px] font-normal leading-relaxed text-[#535862] transition-opacity duration-500 sm:mt-3 sm:min-h-[54px]"
                        style={{ '--item-delay': '1180ms' }}
                      >
                        {mockupFrame.note}
                      </p>
                    </div>

                    <div
                      style={{ '--item-delay': '1320ms' }}
                      className={`vida-mockup-item-in mt-3 flex items-center justify-center gap-2 rounded-full border px-3 py-2 text-[11px] font-normal transition-colors duration-700 sm:mt-4 ${
                        mockupFrame.score === 100
                          ? 'border-[#ABEFC6] bg-[#ECFDF3] text-[#009E4F]'
                          : 'border-[#EAECF0] bg-white text-[#535862]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${
                          mockupFrame.score === 100
                            ? 'bg-[#00C763]'
                            : 'animate-pulse bg-[#01EA75]'
                        }`}
                      />
                      <span>
                        {mockupFrame.score === 100 ? ui.hero.mockupOptimal : ui.hero.mockupSimulating}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === BAND 2: VIDA MINT-AURORA STATS BANNER (rounded-32px) === */}
      <section className="overflow-x-clip bg-white py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <Reveal
            variant="scale"
            className="vida-aurora-bg rounded-[24px] border border-[#EAECF0] p-6 sm:rounded-[32px] sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-6 lg:gap-8">
              {kpis.map((kpi, idx) => (
                <Reveal
                  key={kpi.value}
                  delay={160 + idx * 170}
                  className={
                    idx > 0
                      ? 'min-w-0 border-t border-[#00172F]/10 pt-6 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6 lg:pl-8'
                      : 'min-w-0'
                  }
                >
                  <p className="font-display text-[32px] font-normal tracking-[-0.02em] tabular-nums text-[#00172F] md:text-[38px] lg:text-[46px]">
                    {idx === 0 ? (
                      <CountUpStat prefix="≥ " target={2} suffix={ui.hero.kpi0Suffix} duration={900} delay={160} />
                    ) : idx === 1 ? (
                      <CountUpStat target={5} suffix={ui.hero.kpi1Suffix} duration={1050} delay={300} />
                    ) : (
                      <CountUpStat target={100} suffix={ui.hero.kpi2Suffix} duration={1250} delay={420} />
                    )}
                  </p>
                  <p className="mt-2 text-sm font-normal leading-relaxed text-[#535862] sm:mt-2.5">
                    {kpi.label}
                  </p>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* === BAND 3: VIDA COOL SLATE BAND (#F4F5FB) + SEGMENTED PILL TABS & 2-COLUMN SPLIT STAGE === */}
      <section
        id="perbandingan"
        className="scroll-mt-20 overflow-x-clip border-t border-[#EAECF0] bg-[#F4F5FB] py-12 sm:scroll-mt-24 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-[28px] font-normal leading-[1.16] tracking-[-0.02em] text-[#0A0D12] sm:text-[38px] lg:text-[40px]">
              {ui.compare.headingTop}
              <br />
              <span className="text-[#535862]">{ui.compare.headingVs}</span>
              <br />
              <span className="text-[#00C763]">{ui.compare.headingBottom}</span>
            </h2>

            {/* VIDA Signature Centered Segmented Pill Bar (Active: Crisp Elevated White + Mint Ring) */}
            <div className="no-print mt-6 inline-flex max-w-full flex-wrap justify-center gap-1 rounded-2xl border border-[#EAECF0] bg-[#EAECF0]/70 p-1.5 sm:mt-7 md:rounded-full">
              {comparisonRows.map((row, idx) => {
                const isActive = activeCompareIdx === idx
                return (
                  <button
                    key={row.aspect}
                    type="button"
                    onClick={() => {
                      playClickSfx(muted)
                      setActiveCompareIdx(idx)
                    }}
                    className={`rounded-xl px-3 py-1.5 text-xs transition-all duration-200 sm:px-3.5 sm:py-2 sm:text-[13px] md:rounded-full ${
                      isActive
                        ? 'bg-white font-medium text-[#009E4F] shadow-[0_2px_8px_rgba(16,24,40,0.08)] ring-1 ring-[#00C763]/30'
                        : 'font-normal text-[#535862] hover:text-[#0A0D12]'
                    }`}
                  >
                    {comparisonDetails[idx]?.shortTab || row.aspect}
                  </button>
                )
              })}
            </div>
          </Reveal>

          {/* Single Clean 32px-Radius VIDA 2-Column Split Showcase (Zero Nested Box Clutter) */}
          {(() => {
            const activeRow = comparisonRows[activeCompareIdx] || comparisonRows[0]
            const activeDetail = comparisonDetails[activeCompareIdx] || comparisonDetails[0]
            const ActiveIcon = COMPARISON_ICONS[activeCompareIdx] || ShieldCheck

            return (
              <Reveal
                variant="scale"
                delay={180}
                className="mt-7 overflow-hidden rounded-[24px] border border-[#EAECF0] bg-white shadow-[0_24px_64px_rgba(16,24,40,0.08)] sm:mt-9 sm:rounded-[32px]"
              >
                <div key={activeCompareIdx} className="vida-panel-in grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Column: Aspect Title + Kondisi Berisiko + Pager Controls */}
                  <div className="flex min-w-0 flex-col justify-between border-b border-[#EAECF0] bg-[#FAFAFA] p-5 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0 lg:p-10">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#EAECF0] bg-white text-[#00172F] sm:h-11 sm:w-11">
                          <ActiveIcon className="h-5 w-5" />
                        </span>
                        <h3 className="font-display text-xl font-normal tracking-[-0.015em] text-[#0A0D12] sm:text-2xl">
                          {activeRow.aspect}
                        </h3>
                      </div>

                      <div className="mt-6 border-t border-[#EAECF0] pt-5 sm:mt-8 sm:pt-6">
                        <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.02em] text-[#D92D20]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#D92D20]" />
                          <span>{ui.compare.riskBadge}</span>
                        </p>
                        <p className="mt-2.5 font-display text-base font-normal leading-snug tracking-[-0.01em] text-[#181D27] sm:mt-3 sm:text-lg">
                          {activeRow.bad}
                        </p>
                        <p className="mt-2 text-sm font-normal leading-relaxed text-[#535862] sm:mt-2.5">
                          {activeDetail.riskNote}
                        </p>
                      </div>
                    </div>

                    {/* VIDA Circular Arrow Controls + Minimal Counter */}
                    <div className="no-print mt-6 flex items-center justify-between border-t border-[#EAECF0] pt-4 sm:mt-8 sm:pt-5">
                      <span className="font-display text-xs font-normal tracking-[0.16em] tabular-nums text-[#535862]">
                        0{activeCompareIdx + 1} / 0{comparisonRows.length}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            playClickSfx(muted)
                            setActiveCompareIdx((i) => (i - 1 + comparisonRows.length) % comparisonRows.length)
                          }}
                          aria-label={ui.compare.prevAria}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D5D7DA] bg-white text-[#0A0D12] transition hover:border-[#00172F] hover:bg-[#F9FAFB]"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            playClickSfx(muted)
                            setActiveCompareIdx((i) => (i + 1) % comparisonRows.length)
                          }}
                          aria-label={ui.compare.nextAria}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D5D7DA] bg-white text-[#0A0D12] transition hover:border-[#00172F] hover:bg-[#F9FAFB]"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: VIDA Soft Mint-to-White Solution Stage */}
                  <div
                    className="flex min-w-0 flex-col justify-between p-5 sm:p-8 lg:col-span-7 lg:p-10"
                    style={{
                      background:
                        'linear-gradient(155deg, #ECFDF3 0%, rgba(236, 253, 243, 0.35) 45%, #FFFFFF 100%)',
                    }}
                  >
                    <div>
                      <p className="font-display text-xl font-normal leading-[1.28] tracking-[-0.015em] text-[#00172F] sm:text-[26px] lg:text-[28px]">
                        {activeRow.good}
                      </p>

                      <ul className="mt-5 space-y-3 border-t border-[#00172F]/10 pt-5 sm:mt-7 sm:space-y-3.5 sm:pt-6">
                        {activeDetail.actions.map((step) => (
                          <li key={step} className="flex items-start gap-3 text-sm font-normal leading-relaxed text-[#181D27]">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00C763]" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#00172F]/10 pt-4 sm:mt-8 sm:gap-4 sm:pt-5">
                      <button
                        type="button"
                        onClick={() => {
                          playClickSfx(muted)
                          onOpenTour()
                        }}
                        className="group inline-flex items-center gap-2 text-sm font-medium text-[#00C763] transition hover:text-[#009E4F]"
                      >
                        <span>{ui.compare.viewIn3d}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>

                      <span className="text-xs text-[#535862]">
                        {ui.compare.interactiveHint}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })()}
        </div>
      </section>

      {/* Interactive Mitos vs Fakta, Checklist, and Video */}
      <MitosFaktaSection lang={lang} muted={muted} />
      <CekRumahSection lang={lang} muted={muted} />
      <VideoSection lang={lang} muted={muted} />

      {/* === BAND 7: FAQ HAIRLINE CONTAINER + VIDA MINT-AURORA SHARE BANNER === */}
      <section
        id="sumber"
        className="scroll-mt-20 overflow-x-clip border-t border-[#EAECF0] bg-[#F4F5FB] py-12 sm:scroll-mt-24 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Sticky Editorial Header */}
            <Reveal variant="left" className="min-w-0 lg:col-span-4">
              <h2 className="font-display text-[28px] font-normal leading-[1.16] tracking-[-0.02em] text-[#0A0D12] sm:text-[36px] lg:text-[38px]">
                {ui.faq.headingPrefix}
                <span className="text-[#00C763]">{ui.faq.headingAccent}</span>
              </h2>
              <p className="mt-2.5 text-sm font-normal leading-relaxed text-[#535862] sm:mt-3">
                {ui.faq.desc}
              </p>
            </Reveal>

            {/* Right Column: Single Clean 32px-Radius Flat Hairline-Divided FAQ Card */}
            <Reveal
              variant="right"
              delay={180}
              className="min-w-0 overflow-hidden rounded-[24px] border border-[#EAECF0] bg-white px-4 py-1.5 shadow-[0_20px_56px_rgba(16,24,40,0.05)] sm:rounded-[32px] sm:px-8 sm:py-3 lg:col-span-8 lg:px-9"
            >
              <div className="divide-y divide-[#EAECF0]">
                {faqItems.map((item, idx) => {
                  const isOpen = openFaq === idx
                  return (
                    <div key={item.q} className="py-1">
                      <button
                        type="button"
                        onClick={() => {
                          playClickSfx(muted)
                          setOpenFaq(isOpen ? null : idx)
                        }}
                        className="group flex w-full items-start justify-between gap-3 py-3.5 text-left sm:gap-4 sm:py-4"
                      >
                        <span className="flex items-start gap-3 sm:gap-3.5">
                          <span
                            className={`mt-1 font-display text-xs font-medium tabular-nums transition ${
                              isOpen ? 'text-[#00C763]' : 'text-[#8E95A2]'
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span
                            className={`font-display text-[14.5px] leading-snug transition sm:text-base ${
                              isOpen
                                ? 'font-medium text-[#00172F]'
                                : 'font-normal text-[#0A0D12] group-hover:text-[#00172F]'
                            }`}
                          >
                            {item.q}
                          </span>
                        </span>

                        <span
                          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition ${
                            isOpen
                              ? 'border-[#00C763] bg-white text-[#009E4F] shadow-[0_2px_8px_rgba(0,199,99,0.15)]'
                              : 'border-[#EAECF0] bg-white text-[#535862] group-hover:border-[#00C763] group-hover:text-[#009E4F]'
                          }`}
                        >
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </button>

                      {isOpen && (
                        <div className="vida-panel-in pb-4 pl-6 pr-2 text-[13.5px] font-normal leading-relaxed text-[#535862] sm:pb-5 sm:pl-8 sm:pr-8 sm:text-sm">
                          {item.a}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </Reveal>
          </div>

          {/* === VIDA SOFT MINT-AURORA SHARE / PRINT BANNER (Matches Fakta Kunci & Mitos) === */}
          <Reveal
            variant="scale"
            delay={140}
            className="no-print vida-aurora-bg relative mt-10 overflow-hidden rounded-[24px] border border-[#EAECF0] p-5 text-[#0A0D12] shadow-[0_20px_56px_rgba(16,24,40,0.06)] sm:mt-14 sm:rounded-[32px] sm:p-9 lg:p-11"
          >
            <div className="relative flex flex-col justify-between gap-5 sm:gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h3 className="font-display text-xl font-normal leading-[1.24] tracking-[-0.018em] text-[#00172F] sm:text-3xl">
                  {ui.faq.shareTitle}
                </h3>
              </div>
              <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#ABEFC6] bg-white px-5 py-3 text-xs font-medium text-[#00172F] shadow-[0_6px_18px_rgba(16,24,40,0.07)] transition hover:border-[#00C763] hover:bg-[#ECFDF3]/40 sm:text-sm"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#009E4F]" />
                  ) : (
                    <Link2 className="h-4 w-4 text-[#009E4F]" />
                  )}
                  <span>{copied ? ui.faq.copied : ui.faq.copyLink}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClickSfx(muted)
                    window.print()
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D5D7DA] bg-white/80 px-5 py-3 text-xs font-normal text-[#414651] transition hover:border-[#00C763] hover:bg-white hover:text-[#00172F] sm:text-sm"
                >
                  <Printer className="h-4 w-4" />
                  <span>{ui.faq.printPdf}</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* === BAND 8: 6-ROLE TEAM MEMBERS SHOWCASE === */}
      <TimSection lang={lang} />

      {/* === CLEAN LIGHT EDITORIAL FOOTER (Matches Minimalist Landing Page System) === */}
      <footer className="overflow-x-clip border-t border-[#EAECF0] bg-white pt-12 pb-20 text-[#181D27] sm:pt-14 sm:pb-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-[#EAECF0] pb-9 sm:grid-cols-2 sm:gap-10 sm:pb-10 lg:grid-cols-12 lg:gap-12">
            {/* Col 1: Brand Logo & Ethical Statement */}
            <Reveal className="min-w-0 sm:col-span-2 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3 sm:gap-3.5">
                <button
                  type="button"
                  onClick={() => jumpToSection('ringkasan')}
                  aria-label={ui.footer.backToTop}
                  className="group inline-flex items-center transition hover:opacity-90"
                >
                  <BrandLogo variant="light" />
                </button>
                <span className="h-7 w-px bg-[#EAECF0]" aria-hidden="true" />
                <img
                  src={logoItg}
                  alt="Logo Institut Teknologi Garut"
                  className="h-8 w-8 object-contain opacity-90"
                />
              </div>

              <p className="mt-4 max-w-sm text-sm font-normal leading-relaxed text-[#535862]">
                {ui.footer.about}
              </p>

              <p className="mt-3 max-w-sm text-xs font-normal leading-relaxed text-[#8E95A2]">
                {ui.footer.disclaimer}
              </p>
            </Reveal>

            {/* Col 2: Quick Section Navigation */}
            <Reveal delay={150} className="no-print lg:col-span-2">
              <p className="font-display text-sm font-medium text-[#00172F]">{ui.footer.navTitle}</p>
              <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm font-normal text-[#535862] sm:block sm:space-y-2.5">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      playClickSfx(muted)
                      onOpenTour()
                    }}
                    className="group inline-flex items-center gap-1.5 font-medium text-[#009E4F] transition hover:text-[#00C763]"
                  >
                    <span>{ui.footer.navTour}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </li>
                {onOpenMateri && (
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        playClickSfx(muted)
                        onOpenMateri()
                      }}
                      className="transition hover:text-[#00172F]"
                    >
                      {ui.footer.navMateri}
                    </button>
                  </li>
                )}
                {[
                  { id: 'perbandingan', label: ui.footer.navCompare },
                  { id: 'mitos', label: ui.footer.navMitos },
                  { id: 'cek-rumah', label: ui.footer.navCek },
                  { id: 'video', label: ui.footer.navVideo },
                  { id: 'sumber', label: ui.footer.navFaq },
                  { id: 'tim', label: ui.footer.navTim },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => jumpToSection(link.id)}
                      className="transition hover:text-[#00172F]"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Col 3: Clean Hairline-Divided Official References */}
            <Reveal delay={300} className="lg:col-span-5">
              <p className="font-display text-sm font-medium text-[#00172F]">{ui.footer.refTitle}</p>
              <div className="mt-3.5 divide-y divide-[#EAECF0] border-t border-[#EAECF0]">
                {ui.footer.refs.map((ref) => (
                  <div key={ref.num} className="flex items-start gap-3 py-3">
                    <span className="mt-0.5 font-display text-xs font-medium tabular-nums text-[#00C763]">
                      {ref.num}
                    </span>
                    <div className="text-xs leading-relaxed">
                      <p className="font-medium text-[#0A0D12]">{ref.org}</p>
                      <p className="font-normal text-[#535862]">{ref.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-6 pr-14 sm:pr-0">
            <p className="text-xs leading-relaxed text-[#535862]">{ui.footer.copyright}</p>
          </div>
        </div>
      </footer>
        </div>
      </div>

      {/* Custom Clinical Medical Ruler Scrollbar (Desktop & Tablet md+) */}
      <MedicalRulerScrollbar
        scrollBoxRef={scrollBoxRef}
        scrollContentRef={scrollContentRef}
        lenisRef={lenisRef}
        sections={rulerSections}
        lang={lang}
      />

      {/* Back-to-top floating button (white, mint accent, matches site style) */}
      <button
        type="button"
        onClick={handleBackToTop}
        aria-label={ui.footer.backToTop}
        title={ui.footer.backToTop}
        tabIndex={showBackToTop ? 0 : -1}
        className={`no-print group fixed bottom-4 right-4 z-[45] flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#009E4F] shadow-[0_10px_28px_rgba(16,24,40,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ECFDF3] sm:bottom-8 sm:right-8 sm:h-12 sm:w-12 ${
          showBackToTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
      </button>
    </>
  )
}
