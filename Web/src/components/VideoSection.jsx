import React, { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import {
  Play,
  Pause,
  RotateCcw,
  Subtitles,
  Wind,
  ShieldCheck,
  Hospital,
  Maximize2,
  X,
} from 'lucide-react'
import { getUiCopy, getVideoScenes } from '../data/contentSu'
import { playClickSfx } from '../utils/sound'
import Reveal from './Reveal'

const DEFAULT_DURATION = 58

function formatClock(sec) {
  const safe = Math.max(0, Math.floor(sec || 0))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function VideoSection({ lang = 'id', muted }) {
  const ui = getUiCopy(lang).video
  const scenes = getVideoScenes(lang)
  const videoRef = useRef(null)
  const cinemaVideoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(DEFAULT_DURATION)
  const [showCC, setShowCC] = useState(true)
  const [activeCue, setActiveCue] = useState(null)
  const [cinemaOpen, setCinemaOpen] = useState(false)
  const cinemaSyncRef = useRef({ time: 0, shouldPlay: false })

  const getActiveVideo = () => (cinemaOpen ? cinemaVideoRef.current : videoRef.current)

  const activeChapterIdx = (() => {
    if (time < scenes[1].start) return 0
    if (time < scenes[2].start) return 1
    return 2
  })()

  // Keep HTML5 video muted property synced with navbar audio toggle
  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = muted
    if (cinemaVideoRef.current) cinemaVideoRef.current.muted = muted
  }, [muted, cinemaOpen])

  // Close cinema lightbox on Escape
  useEffect(() => {
    if (!cinemaOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleCloseCinema()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [cinemaOpen])

  // Smooth 60fps time sync while playing for per-word subtitle highlight
  useEffect(() => {
    if (!playing) return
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
  }, [playing, cinemaOpen])

  // Sync WebVTT track cues cleanly into styled subtitle bar (hiding native browser duplicate overlay)
  useEffect(() => {
    const vid = cinemaOpen ? cinemaVideoRef.current : videoRef.current
    if (!vid) return

    const hideAllNativeTracks = () => {
      if (!vid.textTracks) return
      for (let i = 0; i < vid.textTracks.length; i++) {
        const t = vid.textTracks[i]
        if (t.mode !== 'hidden') {
          t.mode = 'hidden'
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
  }, [cinemaOpen])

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
      vid.play().catch(() => {})
      return
    }
    if (vid.paused) {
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
    vid.play().catch(() => {})
  }

  const handleSeek = (nextSec, autoPlay = false) => {
    const vid = getActiveVideo()
    if (!vid) return
    vid.currentTime = nextSec
    setTime(nextSec)
    if (autoPlay) {
      vid.play().catch(() => {})
    }
  }

  const icons = [Wind, ShieldCheck, Hospital]

  const renderPlayerCard = (isCinema = false) => (
    <div
      className={`vida-aurora-bg overflow-hidden border border-[#EAECF0] ${
        isCinema
          ? 'w-full max-w-[960px] rounded-[24px] shadow-[0_32px_90px_rgba(0,0,0,0.45)] sm:rounded-[32px]'
          : 'rounded-[22px] shadow-[0_20px_56px_rgba(16,24,40,0.08)] sm:rounded-[32px]'
      }`}
    >
      {/* 16:9 HTML5 Video Viewport */}
      <div className="relative aspect-video w-full overflow-hidden bg-white">
        <video
          ref={isCinema ? cinemaVideoRef : videoRef}
          src="/assets/video/video_edukasi_1080p.mp4"
          poster="/assets/video/video_poster.jpg"
          playsInline
          preload="metadata"
          onClick={handleTogglePlay}
          onPlay={() => setPlaying(true)}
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
          <track
            kind="subtitles"
            src="/assets/video/video_edukasi_id.vtt"
            srcLang="id"
            label="Bahasa Indonesia"
          />
        </video>

        {/* Minimalist Center Play CTA Overlay when paused */}
        {!playing && (
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={time > 0 && time < duration - 0.5 ? ui.resumeAria : ui.playAria}
            className="group absolute inset-0 flex items-center justify-center bg-[#00172F]/10 transition hover:bg-[#00172F]/15"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#00172F] shadow-[0_14px_34px_rgba(16,24,40,0.2)] transition group-hover:scale-105 sm:h-16 sm:w-16">
              <Play className="ml-0.5 h-5 w-5 fill-current sm:h-6 sm:w-6" />
            </span>
          </button>
        )}

        {/* Boxless Black-Text Subtitle Overlay with Per-Word Green Fill Highlight */}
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
                  {words.map((word, wIdx) => {
                    const isActiveWord = wIdx === activeWordIdx
                    return (
                      <span
                        key={`${wIdx}-${word}`}
                        className={`transition-colors duration-150 ${
                          isActiveWord ? 'text-[#00A854]' : 'text-[#0A0D12]'
                        }`}
                      >
                        {word}
                      </span>
                    )
                  })}
                </p>
              </div>
            )
          })()}
      </div>

      {/* Minimal Light Transport Controls Bar (2-row on mobile so scrubber is full width, single-row on sm+) */}
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2.5 border-t border-[#00172F]/10 bg-white/90 px-4 py-3 backdrop-blur sm:flex-nowrap sm:gap-3 sm:px-5 sm:py-3.5">
        <div className="flex items-center gap-2 sm:contents">
          <button
            type="button"
            onClick={handleTogglePlay}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4F5FB] text-[#00172F] transition hover:bg-[#EAECF0]"
            aria-label={playing ? ui.pauseAria : ui.playBtnAria}
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4F5FB] text-[#00172F] transition hover:bg-[#EAECF0]"
            aria-label={ui.restartAria}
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
          onChange={(e) => handleSeek(parseFloat(e.target.value), false)}
          aria-label={ui.progressAria}
          className="order-first h-1.5 w-full cursor-pointer accent-[#00C763] sm:order-none sm:w-auto sm:flex-1"
        />

        <div className="ml-auto flex items-center gap-2 sm:ml-0 sm:contents">
          <span className="shrink-0 font-mono text-[11.5px] font-normal tabular-nums text-[#414651] sm:text-xs">
            {formatClock(time)} / {formatClock(duration)}
          </span>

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

          <button
            type="button"
            onClick={isCinema ? handleCloseCinema : handleOpenCinema}
            aria-label={isCinema ? ui.closeCinemaAria : ui.openCinemaAria}
            title={isCinema ? ui.closeCinemaTitle : ui.openCinemaTitle}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F4F5FB] text-[#00172F] transition hover:bg-[#EAECF0]"
          >
            {isCinema ? <X className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <section
      id="video"
      className="scroll-mt-20 overflow-x-clip border-t border-[#EAECF0] bg-white py-12 sm:scroll-mt-24 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-7">
          {/* 1. Clean Typographic Header */}
          <Reveal variant="left" className="min-w-0 lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <h2 className="font-display text-[28px] font-normal leading-[1.16] tracking-[-0.02em] text-[#0A0D12] sm:text-[38px] lg:text-[40px]">
              {ui.headingPrefix}
              <span className="text-[#00C763]">{ui.headingAccent}</span>
              {ui.headingSuffix}
            </h2>
            <p className="mt-2.5 text-sm font-normal leading-relaxed text-[#535862] sm:mt-3">
              {ui.desc}
            </p>
          </Reveal>

          {/* 2. Real 1080p MP4 Video Player (Directly below title on mobile/tablet, Right Col on desktop) */}
          <Reveal
            variant="right"
            delay={180}
            className="min-w-0 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 lg:self-center"
          >
            {renderPlayerCard(false)}
          </Reveal>

          {/* 3. Hairline-Divided Chapter Playlist */}
          <Reveal
            variant="left"
            delay={100}
            className="min-w-0 lg:col-span-5 lg:col-start-1 lg:row-start-2"
          >
            <div className="divide-y divide-[#EAECF0] border-y border-[#EAECF0]">
              {scenes.map((sc, idx) => {
                const isActive = activeChapterIdx === idx
                const SceneIcon = icons[idx] || Wind
                return (
                  <button
                    key={sc.badge}
                    type="button"
                    onClick={() => {
                      playClickSfx(muted)
                      handleSeek(sc.start, true)
                    }}
                    className={`group flex w-full items-center justify-between gap-4 py-3.5 text-left transition sm:py-4 ${
                      isActive ? 'text-[#0A0D12]' : 'text-[#535862] hover:text-[#0A0D12]'
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-3.5">
                      <span
                        className={`mt-0.5 font-display text-xs font-medium tabular-nums ${
                          isActive ? 'text-[#00C763]' : 'text-[#8E95A2]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`font-display text-sm leading-snug ${
                            isActive ? 'font-medium text-[#00172F]' : 'font-normal text-[#181D27]'
                          }`}
                        >
                          {sc.badge}
                        </p>
                        <p className="mt-0.5 truncate text-xs font-normal tabular-nums text-[#535862]">
                          {formatClock(sc.start)} - {formatClock(sc.end)}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition ${
                        isActive
                          ? 'border-[#00C763]/40 bg-[#ECFDF3] text-[#009E4F]'
                          : 'border-[#EAECF0] bg-white text-[#8E95A2] group-hover:border-[#00C763] group-hover:text-[#009E4F]'
                      }`}
                    >
                      <SceneIcon className="h-3.5 w-3.5" />
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Centered Floating Cinema Lightbox Modal with Dark Blurred Backdrop */}
      {cinemaOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={ui.modalAria}
            onClick={handleCloseCinema}
            className="vida-panel-in fixed inset-0 z-[80] flex items-center justify-center bg-[#00172F]/80 p-3 backdrop-blur-md sm:p-8"
          >
            <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[960px]">
              {renderPlayerCard(true)}
            </div>
          </div>,
          document.body
        )}
    </section>
  )
}
