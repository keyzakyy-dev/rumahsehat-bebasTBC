import React, { useState, useEffect, useRef, useMemo } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { ArrowDown, ArrowLeft, Check, Volume2, VolumeX, X } from 'lucide-react'
import { getMateriPosts, getUiCopy } from '../data/contentSu'
import { playClickSfx, playNarration, stopSpeaking } from '../utils/sound'
import { clamp01, smooth, usePinned, useScrollFrame } from '../utils/scrollScene'
import VideoFrame from './VideoFrame'
import LessonStage from './LessonStage'
import PageScrollbar from './PageScrollbar'
import Reveal from './Reveal'
import { pillOutline, Words } from './SectionHead'
import SiteFooter from './SiteFooter'
import { SourceList } from './SourcesSection'
import { CITES } from '../data/references'

/** Judul dengan bagian penting berwarna hijau. */
function Accent({ text, word }) {
  if (!word || !text.includes(word)) return <Words>{text}</Words>
  const at = text.indexOf(word)
  // Tanda baca tepat setelah kata sorotan ikut menempel supaya tidak jatuh ke awal baris
  const mark = text.slice(at + word.length).match(/^[^\s\w]*/)[0]
  return (
    <Words>
      {text.slice(0, at)}
      <span className="text-[#007A3D]">{word + mark}</span>
      {text.slice(at + word.length + mark.length)}
    </Words>
  )
}

/** Paragraf besar yang kata-katanya menyala mengikuti scroll, seperti sedang dibacakan. */
function ReadAlong({ text, scrollBoxRef }) {
  const ref = useRef(null)
  const pinned = usePinned()
  const words = text.split(' ')
  useScrollFrame(
    scrollBoxRef,
    ref,
    ({ rect, vh }) => {
      const p = clamp01((vh * 0.84 - rect.top) / (rect.height + vh * 0.3))
      const at = p * (words.length + 6)
      for (let i = 0; i < words.length; i++) ref.current.children[i].style.opacity = 0.2 + 0.8 * clamp01((at - i) / 6)
    },
    pinned
  )
  return (
    <p ref={ref} className="text-pretty font-display text-[23px] font-medium leading-[1.36] tracking-[-0.018em] text-[#00172F] sm:text-[32px] lg:text-[clamp(32px,2.9vw,44px)]">
      {words.map((w, i) => (
        <span key={i}>{w} </span>
      ))}
    </p>
  )
}

/** Video membesar dari kecil ke ukuran penuh saat mendekati tengah layar. */
function GrowOnScroll({ scrollBoxRef, children }) {
  const ref = useRef(null)
  const inner = useRef(null)
  const pinned = usePinned()
  useScrollFrame(
    scrollBoxRef,
    ref,
    ({ rect, vh }) => {
      const e = smooth((vh - rect.top) / (vh * 0.85))
      inner.current.style.transform = e < 1 ? `translate3d(0,${((1 - e) * 60).toFixed(1)}px,0) scale(${(0.7 + e * 0.3).toFixed(4)})` : ''
    },
    pinned
  )
  return (
    <div ref={ref}>
      <div ref={inner} className="origin-top">{children}</div>
    </div>
  )
}

export default function MateriTbcPage({ lang = 'id', muted, onOpenView }) {
  const ui = getUiCopy(lang)
  const posts = getMateriPosts(lang)
  const scrollBoxRef = useRef(null)
  const scrollContentRef = useRef(null)
  const lenisRef = useRef(null)
  const [speakingPostId, setSpeakingPostId] = useState(null)

  const rulerSections = useMemo(
    () => [
      { id: '', label: ui.nav.materi },
      ...posts.map((p) => ({ id: p.id, label: `${ui.materi.materiBadge} ${p.number}` })),
    ],
    [lang]
  )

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

  useEffect(() => {
    if (muted) {
      stopSpeaking()
      setSpeakingPostId(null)
    }
  }, [muted])

  useEffect(() => {
    stopSpeaking()
    setSpeakingPostId(null)
  }, [lang])

  useEffect(() => {
    return () => stopSpeaking()
  }, [])

  const scrollToAnchor = (anchorId) => {
    const box = scrollBoxRef.current
    if (!box) return
    const lenis = lenisRef.current

    if (!anchorId || anchorId === 'top') {
      if (lenis) lenis.scrollTo(0, { duration: 1.1 })
      else box.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const target = box.querySelector(`#${anchorId}`)
    if (!target) return
    if (lenis) lenis.scrollTo(target, { duration: 1.15 })
    else target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleToggleNarration = (post) => {
    if (speakingPostId === post.id) {
      stopSpeaking()
      setSpeakingPostId(null)
      return
    }
    playClickSfx(muted)
    if (muted) return
    scrollBoxRef.current?.querySelectorAll('video').forEach((v) => v.pause())
    setSpeakingPostId(post.id)
    playNarration({
      // Bahasa yang belum punya rekaman dibacakan suara peramban, bukan rekaman bahasa lain
      voiceover: post.voiceover?.file[lang] ? post.voiceover : null,
      text: post.narrationText,
      lang,
      muted,
      onEnd: () => setSpeakingPostId((curr) => (curr === post.id ? null : curr)),
    })
  }

  const handleVideoPlayStart = () => {
    if (speakingPostId) {
      stopSpeaking()
      setSpeakingPostId(null)
    }
  }

  const navigateAway = (viewId) => {
    stopSpeaking()
    setSpeakingPostId(null)
    playClickSfx(muted)
    onOpenView(viewId)
  }

  const heroRef = useRef(null)
  const cardsRef = useRef(null)
  const pinned = usePinned()

  // Dua poster di pembuka: mulai miring bertumpuk, lalu merapikan diri saat digulir
  useScrollFrame(
    scrollBoxRef,
    heroRef,
    ({ rect, vh, vw }) => {
      const e = smooth(-rect.top / (vh * 0.42))
      const wide = vw >= 768
      ;[...cardsRef.current.children].forEach((c, i) => {
        const side = i ? 1 : -1
        c.style.transform = wide && e < 1 ? `translate3d(${(-side * (1 - e) * vw * 0.045).toFixed(1)}px,${((1 - e) * (i ? 34 : 0)).toFixed(1)}px,0) rotate(${(side * (1 - e) * 4.5).toFixed(2)}deg)` : ''
      })
    },
    pinned
  )

  return (
    <>
      <div
        ref={scrollBoxRef}
        id="materi-page"
        className="custom-ruler-scroll vida-panel-in fixed inset-0 z-40 overflow-x-hidden overflow-y-auto overscroll-contain bg-white text-[#181D27]"
      >
        <div ref={scrollContentRef}>
          {/* === PEMBUKA === */}
          <section ref={heroRef} className="vida-grid-bg relative overflow-hidden pb-28 pt-[92px] sm:pb-36 sm:pt-[116px]">
            <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
              <button
                type="button"
                onClick={() => navigateAway('ringkasan')}
                className="vida-hero-in group -ml-1 inline-flex min-h-[44px] items-center gap-2 text-base font-medium text-[#007A3D] transition hover:text-[#00A854]"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                {ui.materi.backHome}
              </button>

              <Reveal variant="none" className="mt-4 grid grid-cols-1 items-end gap-x-14 gap-y-6 lg:grid-cols-12">
                <h1 className="font-display text-[42px] font-semibold leading-[1.02] tracking-[-0.04em] text-[#00172F] sm:text-[64px] lg:col-span-8 lg:text-[clamp(64px,6.2vw,96px)]">
                  <Words>
                    {ui.materi.h1Part1}
                    <span className="text-[#00A854]">{ui.materi.h1Accent1}</span>
                    {ui.materi.h1Part2}
                    <span className="text-[#00A854]">{ui.materi.h1Accent2}</span>
                    {ui.materi.h1Part3}
                  </Words>
                </h1>
                <p className="word-after max-w-[46ch] text-base leading-relaxed text-[#414651] sm:text-lg lg:col-span-4 lg:pb-3">{ui.materi.introDesc}</p>
              </Reveal>

              <div ref={cardsRef} className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 md:grid-cols-2 md:gap-7">
                {posts.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => {
                      playClickSfx(muted)
                      scrollToAnchor(post.id)
                    }}
                    className="group overflow-hidden rounded-[28px] border border-[#CFE9DA] bg-white text-left sm:rounded-[36px]"
                  >
                    <span className="block aspect-[16/9] overflow-hidden bg-[#ECFDF3]">
                      <img src={post.video.poster} srcSet={`${post.video.poster.replace('.webp', '_960.webp')} 960w, ${post.video.poster} 1920w`} sizes="(min-width: 768px) 46vw, 90vw" decoding="async" alt="" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                    </span>
                    <span className="flex items-center justify-between gap-4 p-5 sm:p-7">
                      <span>
                        <span className="block font-display text-[21px] font-semibold leading-tight tracking-[-0.02em] text-[#00172F] sm:text-[27px]">{post.category}</span>
                        <span className="mt-1 block text-[15px] text-[#667085]">{post.readTime}</span>
                      </span>
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#01EA75] text-[#00172F] transition-transform group-hover:translate-y-1">
                        <ArrowDown className="h-5 w-5" />
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* === DUA MATERI === */}
          <div className="relative z-10">
            {/* warna footer di balik sudut bawah materi terakhir */}
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-[#007A3D]" />
            {posts.map((post, pIdx) => {
              const isSpeaking = speakingPostId === post.id
              const last = pIdx === posts.length - 1
              return (
                <article
                  key={post.id}
                  id={post.id}
                  className={`relative -mt-12 rounded-t-[36px] sm:rounded-t-[56px] ${pIdx % 2 ? 'bg-white' : 'bg-[#DDF8E8]'} ${last ? 'rounded-b-[36px] sm:rounded-b-[56px]' : 'pb-12'}`}
                >
                  <div className="mx-auto max-w-[1280px] px-6 pt-[104px] sm:px-10 sm:pt-[140px]">
                    <Reveal variant="none" className="mx-auto max-w-[1000px] text-center">
                      <h2 className="text-balance font-display text-[36px] font-semibold leading-[1.05] tracking-[-0.035em] text-[#00172F] sm:text-[56px] lg:text-[72px]">
                        <Accent text={post.title} word={post.highlightWord} />
                      </h2>
                      <p className="word-after mx-auto mt-5 max-w-[58ch] text-base leading-relaxed text-[#414651] sm:text-lg">{post.subtitle}</p>
                    </Reveal>

                    <div className="mt-7 flex justify-center">
                      <button
                        type="button"
                        onClick={() => handleToggleNarration(post)}
                        disabled={muted}
                        aria-pressed={isSpeaking}
                        title={muted ? ui.materi.mutedTooltip : ui.materi.listenTooltip}
                        className={`${pillOutline} aria-pressed:border-[#00C763] aria-pressed:bg-[#D5F9E3] disabled:cursor-not-allowed disabled:opacity-60`}
                      >
                        {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5 text-[#007A3D]" />}
                        {isSpeaking ? ui.materi.stopAudio : ui.materi.listenAudio}
                      </button>
                    </div>

                    <div className="mx-auto mt-10 max-w-[1120px] sm:mt-14">
                      <GrowOnScroll scrollBoxRef={scrollBoxRef}>
                        <VideoFrame video={post.video} muted={muted} lang={lang} onPlayStart={handleVideoPlayStart} />
                      </GrowOnScroll>
                    </div>

                    <div className="mx-auto max-w-[1060px] py-20 sm:py-32">
                      <ReadAlong text={post.intro} scrollBoxRef={scrollBoxRef} />
                    </div>
                  </div>

                  <LessonStage kind={pIdx ? 'etika' : 'gejala'} heading={post.pointsHeading} points={post.points} muted={muted} scrollBoxRef={scrollBoxRef} />

                  <div className="mx-auto max-w-[1280px] space-y-20 px-6 pb-24 pt-20 sm:space-y-28 sm:px-10 sm:pb-36 sm:pt-28">
                    {post.comparison && (
                      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
                        {[
                          [post.comparison.wrongTitle, post.comparison.wrongItems, false],
                          [post.comparison.rightTitle, post.comparison.rightItems, true],
                        ].map(([title, list, good]) => (
                          <Reveal key={title} delay={good ? 140 : 0}>
                            <h3 className={`font-display text-[28px] font-semibold leading-tight tracking-[-0.03em] sm:text-[38px] ${good ? 'text-[#007A3D]' : 'text-[#B0412A]'}`}>{title}</h3>
                            <List items={list} good={good} />
                          </Reveal>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
                      <Reveal variant="none" className="lg:col-span-5">
                        <h3 className="text-balance font-display text-[30px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#00172F] sm:text-[44px]">
                          <Words>{post.keyActionsHeading}</Words>
                        </h3>
                      </Reveal>
                      <Reveal delay={100} className="lg:col-span-7">
                        <List items={post.keyActions} good />
                        <div className="mt-8 rounded-[24px] bg-[#007A3D] p-6 text-[#E3FBEC] sm:rounded-[32px] sm:p-8">
                          <p className="font-display text-xl font-semibold leading-snug tracking-[-0.015em] text-white sm:text-2xl">{post.ethicalNote.title}</p>
                          <p className="mt-2 text-base leading-relaxed sm:text-[17px]">{post.ethicalNote.body}</p>
                        </div>
                      </Reveal>
                    </div>

                    <Reveal className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-14">
                      <h3 className="font-display text-[24px] font-semibold leading-tight tracking-[-0.02em] text-[#00172F] sm:text-[30px] lg:col-span-5">
                        {ui.sources.headingAccent}{ui.sources.headingSuffix}
                      </h3>
                      <SourceList ids={CITES.materi[post.id]} lang={lang} className="lg:col-span-7" />
                    </Reveal>
                  </div>
                </article>
              )
            })}
          </div>

          <SiteFooter
            lang={lang}
            muted={muted}
            scrollBoxRef={scrollBoxRef}
            onJump={navigateAway}
            onOpenTour={() => navigateAway('tour')}
            second={{ label: ui.materi.ctaCek, onClick: () => navigateAway('cek-rumah') }}
          />
        </div>
      </div>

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

function List({ items, good }) {
  const Icon = good ? Check : X
  return (
    <ul className="mt-2 divide-y divide-[#00172F]/10">
      {items.map((item) => (
        <li key={item} className="flex gap-4 py-4 text-base leading-relaxed text-[#2B3A48] sm:text-lg">
          <Icon className={`mt-1.5 h-5 w-5 shrink-0 ${good ? 'text-[#00A854]' : 'text-[#D9573B]'}`} strokeWidth={3} />
          {item}
        </li>
      ))}
    </ul>
  )
}
