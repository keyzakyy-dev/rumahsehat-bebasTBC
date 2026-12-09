import React, { useState, useEffect, useRef, useMemo } from 'react'
import { createPortal } from 'react-dom'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Clapperboard,
  Film,
  Hospital,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Subtitles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { getMateriPosts, getUiCopy } from '../data/contentSu'
import { playClickSfx, speakText, stopSpeaking } from '../utils/sound'
import BrandLogo from './BrandLogo'
import Reveal from './Reveal'
import MedicalRulerScrollbar from './MedicalRulerScrollbar'
import logoItg from '../assets/logo-itg.png'

function formatClock(sec) {
  const safe = Math.max(0, Math.floor(sec || 0))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function renderHighlightedTitle(title, highlightWord) {
  if (!highlightWord || !title.includes(highlightWord)) return title
  const parts = title.split(highlightWord)
  return (
    <>
      {parts[0]}
      <span className="text-[#00C763]">{highlightWord}</span>
      {parts.slice(1).join(highlightWord)}
    </>
  )
}

/**
 * Reusable 16:9 Character Animation Video Player for each post.
 * - When `video.src` is set: full HTML5 1080p MP4 player + custom WebVTT subtitle bar + cinema modal.
 * - When `video.src` is null: clean editorial character-animation storyboard preview (interactive scenes 01-04).
 */
function CharacterVideoPlayer({ video, postNumber, muted, onPlayStart, lang = 'id' }) {
  const ui = getUiCopy(lang)
  const videoRef = useRef(null)
  const cinemaVideoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(55)
  const [showCC, setShowCC] = useState(true)
  const [activeCue, setActiveCue] = useState(null)
  const [cinemaOpen, setCinemaOpen] = useState(false)
  const [activeSceneIdx, setActiveSceneIdx] = useState(0)
  const cinemaSyncRef = useRef({ time: 0, shouldPlay: false })

  const hasVideoSource = Boolean(video?.src)
  const getActiveVideo = () => (cinemaOpen ? cinemaVideoRef.current : videoRef.current)

  useEffect(() => {
    if (!hasVideoSource) return
    if (videoRef.current) videoRef.current.muted = muted
    if (cinemaVideoRef.current) cinemaVideoRef.current.muted = muted
  }, [muted, cinemaOpen, hasVideoSource])

  useEffect(() => {
    if (!cinemaOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleCloseCinema()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [cinemaOpen])

  useEffect(() => {
    if (!hasVideoSource || !playing) return
    let rafId = 0
    const tick = () => {
      const vid = cinemaOpen ? cinemaVideoRef.current : videoRef.current
      if (vid && !vid.paused) {
        setTime(vid.currentTime)
        rafId = window.requestAnimationFrame(tick)
      }
    }
    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [playing, cinemaOpen, hasVideoSource])

  useEffect(() => {
    if (!hasVideoSource) return
    const vid = cinemaOpen ? cinemaVideoRef.current : videoRef.current
    if (!vid) return

    const hideAllNativeTracks = () => {
      if (!vid.textTracks) return
      for (let i = 0; i < vid.textTracks.length; i++) {
        const trackItem = vid.textTracks[i]
        if (trackItem.mode !== 'hidden') {
          trackItem.mode = 'hidden'
        }
      }
    }

    const bindTrack = () => {
      hideAllNativeTracks()
      const track = vid.textTracks && vid.textTracks[0]
      if (!track) return
      track.mode = 'hidden'
      const onCueChange = () => {
        hideAllNativeTracks()
        const active = track.activeCues && track.activeCues[0]
        const text = active ? String(active.text || '').trim() : ''
        setActiveCue(
          text
            ? {
                text,
                startTime: Number.isFinite(active.startTime) ? active.startTime : 0,
                endTime: Number.isFinite(active.endTime) ? active.endTime : 0,
              }
            : null
        )
      }
      track.addEventListener('cuechange', onCueChange)
      onCueChange()
      return () => track.removeEventListener('cuechange', onCueChange)
    }

    let cleanup = bindTrack()
    const rebind = () => {
      if (cleanup) cleanup()
      cleanup = bindTrack()
    }
    vid.addEventListener('loadedmetadata', rebind)
    vid.addEventListener('play', hideAllNativeTracks)
    vid.textTracks?.addEventListener?.('addtrack', rebind)
    vid.textTracks?.addEventListener?.('change', hideAllNativeTracks)
    return () => {
      vid.removeEventListener('loadedmetadata', rebind)
      vid.removeEventListener('play', hideAllNativeTracks)
      vid.textTracks?.removeEventListener?.('addtrack', rebind)
      vid.textTracks?.removeEventListener?.('change', hideAllNativeTracks)
      if (cleanup) cleanup()
    }
  }, [cinemaOpen, hasVideoSource])

  const handleOpenCinema = () => {
    playClickSfx(muted)
    const inlineVid = videoRef.current
    const wasPlaying = Boolean(inlineVid && !inlineVid.paused && !inlineVid.ended)
    const currentPos = inlineVid ? inlineVid.currentTime : time
    if (inlineVid && !inlineVid.paused) inlineVid.pause()
    cinemaSyncRef.current = { time: currentPos, shouldPlay: wasPlaying }
    setCinemaOpen(true)
  }

  const handleCloseCinema = () => {
    playClickSfx(muted)
    const modalVid = cinemaVideoRef.current
    const inlineVid = videoRef.current
    const modalPlaying = Boolean(modalVid && !modalVid.paused && !modalVid.ended)
    const currentPos = modalVid ? modalVid.currentTime : time
    if (modalVid && !modalVid.paused) modalVid.pause()
    setCinemaOpen(false)
    if (inlineVid) {
      inlineVid.currentTime = currentPos
      setTime(currentPos)
      if (modalPlaying) inlineVid.play().catch(() => {})
    }
  }

  const handleTogglePlay = () => {
    playClickSfx(muted)
    const vid = getActiveVideo()
    if (!vid) return
    if (vid.ended || vid.currentTime >= duration - 0.1) {
      vid.currentTime = 0
      onPlayStart?.()
      vid.play().catch(() => {})
      return
    }
    if (vid.paused) {
      onPlayStart?.()
      vid.play().catch(() => {})
    } else {
      vid.pause()
    }
  }

  const handleRestart = () => {
    playClickSfx(muted)
    const vid = getActiveVideo()
    if (!vid) return
    vid.currentTime = 0
    onPlayStart?.()
    vid.play().catch(() => {})
  }

  const handleSeek = (nextSec) => {
    const vid = getActiveVideo()
    if (!vid) return
    vid.currentTime = nextSec
    setTime(nextSec)
  }

  // Fallback Editorial Storyboard Preview while final character MP4 is in production
  if (!hasVideoSource) {
    const scenes = video.scenes || []
    const currentScene = scenes[activeSceneIdx] || scenes[0]

    return (
      <div className="overflow-hidden rounded-[22px] border border-[#EAECF0] bg-white shadow-[0_20px_56px_rgba(16,24,40,0.06)] sm:rounded-[30px]">
        {/* 16:9 Studio Stage Preview */}
        <div className="vida-aurora-bg relative flex aspect-video w-full flex-col justify-between overflow-hidden p-5 sm:p-8 lg:p-10">
          {/* Subtle Architectural Grid Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(0,23,47,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,23,47,0.04) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          {/* Top Bar: Animation Slot Metadata */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-medium text-[#00172F] shadow-[0_4px_14px_rgba(16,24,40,0.06)] backdrop-blur-sm sm:text-xs">
              <Clapperboard className="h-3.5 w-3.5 text-[#00C763]" />
              <span>Video Animasi Karakter {postNumber}</span>
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-normal text-[#414651] backdrop-blur-sm">
              <Film className="h-3.5 w-3.5 text-[#009E4F]" />
              <span>{video.durationLabel}</span>
            </span>
          </div>

          {/* Center Visual Stage: Clean White Play Badge + Active Storyboard Beat */}
          <div className="relative z-10 my-auto flex flex-col items-center py-4 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#00172F] shadow-[0_14px_34px_rgba(16,24,40,0.14)] sm:h-16 sm:w-16">
              <Play className="ml-0.5 h-5 w-5 fill-current text-[#00172F] sm:h-6 sm:w-6" />
            </div>

            <h3 className="mt-4 max-w-xl font-display text-lg font-normal leading-snug tracking-[-0.015em] text-[#00172F] sm:text-2xl">
              {currentScene?.label}
            </h3>
            <p className="mt-1.5 max-w-lg text-xs font-normal leading-relaxed text-[#414651] sm:text-sm">
              {currentScene?.desc}
            </p>
          </div>

          {/* Bottom Bar: Interactive Storyboard Scene Selector (01-04) */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#00172F]/10 pt-3.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {scenes.map((scene, idx) => {
                const isActive = idx === activeSceneIdx
                return (
                  <button
                    key={scene.code}
                    type="button"
                    onClick={() => {
                      playClickSfx(muted)
                      setActiveSceneIdx(idx)
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] transition sm:text-xs ${
                      isActive
                        ? 'bg-[#00172F] font-medium text-white'
                        : 'bg-white/85 font-normal text-[#414651] hover:bg-white hover:text-[#00172F]'
                    }`}
                  >
                    <span className="font-display tabular-nums opacity-75">{scene.code}</span>
                    <span className="hidden sm:inline">{scene.label}</span>
                  </button>
                )
              })}
            </div>

            <span className="hidden font-mono text-[11px] text-[#535862] md:inline">
              {video.targetFile}
            </span>
          </div>
        </div>

        {/* Clean Concept Strip below Video Frame */}
        <div className="flex flex-col justify-between gap-2 border-t border-[#EAECF0] bg-white px-5 py-3.5 text-xs leading-relaxed text-[#535862] sm:flex-row sm:items-center sm:px-6">
          <p className="max-w-3xl">
            <strong className="font-medium text-[#00172F]">{ui.materi.conceptLabel}</strong> {video.concept}
          </p>
          <span className="shrink-0 rounded-full bg-[#ECFDF3] px-3 py-1 text-[11px] font-medium text-[#009E4F]">
            {ui.materi.subtitleRequired}
          </span>
        </div>
      </div>
    )
  }

  // Real HTML5 1080p MP4 Player (activates automatically once `video.src` is provided)
  const renderPlayerCard = (isCinema = false) => (
    <div
      className={`vida-aurora-bg overflow-hidden border border-[#EAECF0] ${
        isCinema
          ? 'w-full max-w-[960px] rounded-[24px] shadow-[0_32px_90px_rgba(0,0,0,0.45)] sm:rounded-[32px]'
          : 'rounded-[22px] shadow-[0_20px_56px_rgba(16,24,40,0.08)] sm:rounded-[30px]'
      }`}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-white">
        <video
          ref={isCinema ? cinemaVideoRef : videoRef}
          src={video.src}
          poster={video.poster || undefined}
          playsInline
          preload="metadata"
          onClick={handleTogglePlay}
          onPlay={() => {
            onPlayStart?.()
            setPlaying(true)
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onLoadedMetadata={(e) => {
            const vid = e.currentTarget
            if (vid.duration && Number.isFinite(vid.duration)) {
              setDuration(Math.round(vid.duration))
            }
            if (isCinema) {
              vid.muted = muted
              vid.currentTime = cinemaSyncRef.current.time || 0
              if (cinemaSyncRef.current.shouldPlay) {
                vid.play().catch(() => {})
              }
            }
          }}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          className="custom-subtitles h-full w-full cursor-pointer object-cover"
        >
          {video.vtt && (
            <track kind="subtitles" src={video.vtt} srcLang="id" label="Bahasa Indonesia" />
          )}
        </video>

        {!playing && (
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={time > 0 && time < duration - 0.5 ? ui.video.resumeAria : `${ui.video.playBtnAria} ${video.title}`}
            className="group absolute inset-0 flex items-center justify-center bg-[#00172F]/10 transition hover:bg-[#00172F]/15"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#00172F] shadow-[0_14px_34px_rgba(16,24,40,0.2)] transition group-hover:scale-105 sm:h-16 sm:w-16">
              <Play className="ml-0.5 h-5 w-5 fill-current sm:h-6 sm:w-6" />
            </span>
          </button>
        )}

        {showCC &&
          activeCue?.text &&
          (() => {
            const words = activeCue.text.split(/\s+/).filter(Boolean)
            const cueDur = Math.max(0.25, (activeCue.endTime || 0) - (activeCue.startTime || 0))
            const progress = Math.min(1, Math.max(0, (time - (activeCue.startTime || 0)) / cueDur))
            const activeWordIdx = Math.min(words.length - 1, Math.floor(progress * words.length))

            return (
              <div className="pointer-events-none absolute inset-x-3 bottom-2.5 flex justify-center sm:inset-x-6 sm:bottom-4">
                <p
                  className={`flex max-w-[92%] flex-wrap items-center justify-center gap-x-1 gap-y-0.5 text-center font-display font-medium leading-snug text-[#0A0D12] [text-shadow:0_1px_10px_rgba(255,255,255,0.95)] ${
                    isCinema ? 'text-[13px] sm:text-[17px]' : 'text-[11.5px] sm:text-[14px]'
                  }`}
                >
                  {words.map((word, wIdx) => (
                    <span
                      key={`${wIdx}-${word}`}
                      className={`transition-colors duration-150 ${
                        wIdx === activeWordIdx ? 'text-[#00A854]' : 'text-[#0A0D12]'
                      }`}
                    >
                      {word}
                    </span>
                  ))}
                </p>
              </div>
            )
          })()}
      </div>

      {/* Borderless Light Transport Bar */}
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2.5 border-t border-[#00172F]/10 bg-white/90 px-4 py-3 backdrop-blur sm:flex-nowrap sm:gap-3 sm:px-5 sm:py-3.5">
        <div className="flex items-center gap-2 sm:contents">
          <button
            type="button"
            onClick={handleTogglePlay}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4F5FB] text-[#00172F] transition hover:bg-[#EAECF0]"
            aria-label={playing ? ui.video.pauseAria : ui.video.playBtnAria}
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4F5FB] text-[#00172F] transition hover:bg-[#EAECF0]"
            aria-label={ui.video.restartAria}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        <input
          type="range"
          min={0}
          max={duration}
          step={0.1}
          value={Math.min(time, duration)}
          onChange={(e) => handleSeek(parseFloat(e.target.value))}
          aria-label={ui.video.progressAria}
          className="order-first h-1.5 w-full cursor-pointer accent-[#00C763] sm:order-none sm:w-auto sm:flex-1"
        />

        <div className="ml-auto flex items-center gap-2 sm:ml-0 sm:contents">
          <span className="shrink-0 font-mono text-[11.5px] font-normal tabular-nums text-[#414651] sm:text-xs">
            {formatClock(time)} / {formatClock(duration)}
          </span>

          {video.vtt && (
            <button
              type="button"
              onClick={() => {
                playClickSfx(muted)
                setShowCC((v) => !v)
              }}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] transition ${
                showCC
                  ? 'bg-[#ECFDF3] font-medium text-[#00172F] hover:bg-[#D1FADF]/70'
                  : 'bg-[#F4F5FB] font-normal text-[#535862] hover:bg-[#EAECF0] hover:text-[#00172F]'
              }`}
            >
              <Subtitles className={`h-3.5 w-3.5 ${showCC ? 'text-[#009E4F]' : 'text-[#8E95A2]'}`} />
              <span>CC ID</span>
            </button>
          )}

          <button
            type="button"
            onClick={isCinema ? handleCloseCinema : handleOpenCinema}
            aria-label={isCinema ? ui.video.closeCinemaAria : ui.video.openCinemaAria}
            title={isCinema ? ui.video.closeCinemaTitle : ui.video.openCinemaTitle}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F4F5FB] text-[#00172F] transition hover:bg-[#EAECF0]"
          >
            {isCinema ? <X className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {renderPlayerCard(false)}
      {cinemaOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={video.title}
            onClick={handleCloseCinema}
            className="vida-panel-in fixed inset-0 z-[80] flex items-center justify-center bg-[#00172F]/80 p-3 backdrop-blur-md sm:p-8"
          >
            <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[960px]">
              {renderPlayerCard(true)}
            </div>
          </div>,
          document.body
        )}
    </>
  )
}

export default function MateriTbcPage({ lang = 'id', muted, onOpenView }) {
  const ui = getUiCopy(lang)
  const posts = getMateriPosts(lang)
  const scrollBoxRef = useRef(null)
  const scrollContentRef = useRef(null)
  const lenisRef = useRef(null)
  const [showBackToTop, setShowBackToTop] = useState(false)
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
    const box = scrollBoxRef.current
    if (!box) return
    const update = () => setShowBackToTop(box.scrollTop > 420)
    update()
    box.addEventListener('scroll', update, { passive: true })
    return () => box.removeEventListener('scroll', update)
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
    setSpeakingPostId(post.id)
    speakText(
      post.narrationText,
      muted,
      () => {
        setSpeakingPostId((curr) => (curr === post.id ? null : curr))
      },
      lang
    )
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

  return (
    <>
      <div
        ref={scrollBoxRef}
        id="materi-page"
        className="custom-ruler-scroll vida-panel-in fixed inset-0 z-40 overflow-x-hidden overflow-y-auto overscroll-contain bg-white pt-[60px] text-[#181D27] sm:pt-[68px]"
      >
        <div ref={scrollContentRef}>
          {/* === SINGLE EDITORIAL POST SECTION (NO BENTO BOXES) === */}
          <section className="overflow-x-clip bg-white pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
            <div className="mx-auto max-w-[920px] px-4 sm:px-8">
              {/* Top Breadcrumb */}
              <div className="vida-hero-in flex items-center" style={{ '--hero-delay': '0ms' }}>
                <button
                  type="button"
                  onClick={() => navigateAway('ringkasan')}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#F4F5FB] px-3.5 py-1.5 text-xs font-medium text-[#00172F] transition hover:bg-[#ECFDF3] hover:text-[#009E4F]"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-[#00C763] transition-transform duration-200 group-hover:-translate-x-0.5" />
                  <span>{ui.materi.backHome}</span>
                </button>
              </div>

              {/* Page Title & Simple Flat Jump Links */}
              <div className="mt-7 sm:mt-9">
                <h1
                  className="vida-hero-in font-display text-[32px] font-medium leading-[1.14] tracking-[-0.02em] text-[#0A0D12] sm:text-[42px] lg:text-[48px]"
                  style={{ '--hero-delay': '100ms' }}
                >
                  {ui.materi.h1Part1}
                  <span className="text-[#00C763]">{ui.materi.h1Accent1}</span>
                  {ui.materi.h1Part2}
                  <span className="text-[#00C763]">{ui.materi.h1Accent2}</span>
                  {ui.materi.h1Part3}
                </h1>
                <p
                  className="vida-hero-in mt-4 max-w-2xl text-[15px] font-normal leading-[1.68] text-[#535862] sm:text-[17px]"
                  style={{ '--hero-delay': '200ms' }}
                >
                  {ui.materi.introDesc}
                </p>

                <div
                  className="vida-hero-in mt-6 flex flex-wrap items-center gap-2.5"
                  style={{ '--hero-delay': '280ms' }}
                >
                  {posts.map((post) => (
                    <button
                      key={post.id}
                      type="button"
                      onClick={() => {
                        playClickSfx(muted)
                        scrollToAnchor(post.id)
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F4F5FB] px-4 py-2 text-xs font-medium text-[#00172F] transition hover:bg-[#ECFDF3] hover:text-[#009E4F] sm:text-[13px]"
                    >
                      <span className="font-display tabular-nums text-[#009E4F]">{post.number}</span>
                      <span>{post.category}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2 Materi Posts flowing linearly in 1 clean editorial column */}
              <div className="mt-12 divide-y divide-[#EAECF0] border-t border-[#EAECF0] sm:mt-14">
                {posts.map((post) => {
                  const isSpeaking = speakingPostId === post.id

                  return (
                    <article
                      key={post.id}
                      id={post.id}
                      className="scroll-mt-20 py-10 first:pt-10 last:pb-2 sm:scroll-mt-24 sm:py-14"
                    >
                      {/* Post Header Row */}
                      <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div className="max-w-2xl">
                          <div className="flex flex-wrap items-center gap-2.5 text-xs">
                            <span className="inline-flex items-center rounded-full bg-[#ECFDF3] px-3 py-1 font-display font-medium tabular-nums text-[#009E4F]">
                              {ui.materi.materiBadge} {post.number}
                            </span>
                            <span className="font-medium text-[#535862]">{post.category}</span>
                            <span className="text-[#D5D7DA]">·</span>
                            <span className="text-[#8E95A2]">{post.readTime}</span>
                          </div>

                          <h2 className="mt-3.5 font-display text-[26px] font-normal leading-[1.18] tracking-[-0.02em] text-[#0A0D12] sm:text-[34px] lg:text-[38px]">
                            {renderHighlightedTitle(post.title, post.highlightWord)}
                          </h2>
                          <p className="mt-3 text-sm font-normal leading-relaxed text-[#535862] sm:text-base">
                            {post.subtitle}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleToggleNarration(post)}
                          disabled={muted}
                          title={muted ? ui.materi.mutedTooltip : ui.materi.listenTooltip}
                          className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium transition ${
                            muted
                              ? 'cursor-not-allowed bg-[#F2F4F7] text-[#98A2B3]'
                              : isSpeaking
                              ? 'bg-[#00172F] text-[#01EA75]'
                              : 'bg-[#F4F5FB] text-[#00172F] hover:bg-[#ECFDF3] hover:text-[#009E4F]'
                          }`}
                        >
                          {muted ? (
                            <VolumeX className="h-3.5 w-3.5" />
                          ) : (
                            <Volume2 className="h-3.5 w-3.5 text-[#00C763]" />
                          )}
                          <span>{isSpeaking ? ui.materi.stopAudio : ui.materi.listenAudio}</span>
                        </button>
                      </Reveal>

                      {/* Character Animation Video Player */}
                      <Reveal variant="scale" delay={100} className="mt-7 sm:mt-8">
                        <CharacterVideoPlayer
                          video={post.video}
                          postNumber={post.number}
                          muted={muted}
                          lang={lang}
                          onPlayStart={handleVideoPlayStart}
                        />
                      </Reveal>

                      {/* Single-Flow Editorial Body (No Bento Cards) */}
                      <Reveal delay={140} className="mt-8 space-y-8 sm:mt-10">
                        <p className="text-[15px] font-normal leading-[1.8] text-[#414651] sm:text-[16px]">
                          {post.intro}
                        </p>

                        <div className="border-t border-[#EAECF0] pt-7">
                          <h3 className="font-display text-lg font-medium tracking-[-0.015em] text-[#00172F] sm:text-xl">
                            {post.pointsHeading}
                          </h3>

                          <div className="mt-4 divide-y divide-[#EAECF0]">
                            {post.points.map((pt) => (
                              <div key={pt.num} className="flex items-start gap-3.5 py-4 first:pt-2 last:pb-0">
                                <span
                                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-xs font-medium tabular-nums ${
                                    pt.isPrimary
                                      ? 'bg-[#01EA75] text-[#00172F]'
                                      : 'bg-[#F4F5FB] text-[#009E4F]'
                                  }`}
                                >
                                  {pt.num}
                                </span>
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <h4 className="font-display text-[15px] font-medium leading-snug text-[#0A0D12] sm:text-base">
                                      {pt.title}
                                    </h4>
                                    {pt.isPrimary && (
                                      <span className="rounded-full bg-[#FEF3F2] px-2.5 py-0.5 text-[10.5px] font-medium text-[#D92D20]">
                                        {pt.badge}
                                      </span>
                                    )}
                                  </div>
                                  <p className="mt-1 text-[13.5px] font-normal leading-relaxed text-[#535862] sm:text-sm">
                                    {pt.desc}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {post.comparison && (
                          <div className="grid grid-cols-1 gap-6 border-t border-[#EAECF0] pt-7 sm:grid-cols-2 sm:gap-8">
                            <div>
                              <p className="text-xs font-medium text-[#D92D20]">
                                {post.comparison.wrongTitle}
                              </p>
                              <ul className="mt-3 space-y-2.5 text-[13.5px] leading-relaxed text-[#535862] sm:text-sm">
                                {post.comparison.wrongItems.map((item) => (
                                  <li key={item} className="flex items-start gap-2.5">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D92D20]" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <p className="text-xs font-medium text-[#009E4F]">
                                {post.comparison.rightTitle}
                              </p>
                              <ul className="mt-3 space-y-2.5 text-[13.5px] leading-relaxed text-[#181D27] sm:text-sm">
                                {post.comparison.rightItems.map((item) => (
                                  <li key={item} className="flex items-start gap-2.5">
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00C763]" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}

                        <div className="border-t border-[#EAECF0] pt-7">
                          <h3 className="font-display text-lg font-medium tracking-[-0.015em] text-[#00172F] sm:text-xl">
                            {post.keyActionsHeading}
                          </h3>
                          <ul className="mt-4 space-y-2.5 text-[14px] font-normal leading-relaxed text-[#414651] sm:text-[15px]">
                            {post.keyActions.map((action) => (
                              <li key={action} className="flex items-start gap-2.5">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00C763]" />
                                <span>{action}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="border-l-2 border-[#00C763] pl-4 sm:pl-5">
                          <div className="flex items-center gap-2 text-sm font-medium text-[#00172F]">
                            <Hospital className="h-4 w-4 shrink-0 text-[#009E4F]" />
                            <span>{post.ethicalNote.title}</span>
                          </div>
                          <p className="mt-1.5 text-[13px] font-normal leading-relaxed text-[#535862] sm:text-sm">
                            {post.ethicalNote.body}
                          </p>
                        </div>
                      </Reveal>
                    </article>
                  )
                })}
              </div>

              {/* Clean Bottom CTA inside the same single section */}
              <div className="mt-12 flex flex-col justify-between gap-5 border-t border-[#EAECF0] pt-10 sm:mt-14 lg:flex-row lg:items-center">
                <div className="max-w-lg">
                  <h2 className="font-display text-2xl font-normal leading-[1.22] tracking-[-0.02em] text-[#00172F] sm:text-[28px]">
                    {ui.materi.ctaHeading}
                  </h2>
                  <p className="mt-2 text-sm font-normal leading-relaxed text-[#535862]">
                    {ui.materi.ctaDesc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigateAway('tour')}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#01EA75] px-6 py-3 text-sm font-medium text-[#00172F] transition hover:brightness-95"
                  >
                    <span>{ui.materi.ctaTour}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAway('cek-rumah')}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F4F5FB] px-5 py-3 text-sm font-medium text-[#00172F] transition hover:bg-[#ECFDF3] hover:text-[#009E4F]"
                  >
                    <span>{ui.materi.ctaCek}</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Clean Light Footer matching Landing Page */}
          <footer className="overflow-x-clip border-t border-[#EAECF0] bg-white pt-10 pb-20 text-[#181D27] sm:pt-12 sm:pb-10">
            <div className="mx-auto max-w-[920px] px-4 sm:px-8">
              <div className="grid grid-cols-1 gap-8 border-b border-[#EAECF0] pb-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => navigateAway('ringkasan')}
                      aria-label={ui.materi.backHome}
                      className="inline-flex items-center transition hover:opacity-90"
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
                  <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#8E95A2]">
                    {ui.materi.footerDisclaimer}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <p className="font-display text-sm font-medium text-[#00172F]">
                    {ui.materi.refHeading}
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-3 border-t border-[#EAECF0] pt-3.5 text-xs sm:grid-cols-3">
                    {ui.footer.refs.map((ref) => (
                      <div key={ref.num}>
                        <p className="font-medium text-[#0A0D12]">{ref.org}</p>
                        <p className="mt-0.5 text-[#535862]">{ref.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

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

      {/* Borderless Back-to-top floating button matching landing page */}
      <button
        type="button"
        onClick={() => {
          playClickSfx(muted)
          scrollToAnchor('top')
        }}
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
