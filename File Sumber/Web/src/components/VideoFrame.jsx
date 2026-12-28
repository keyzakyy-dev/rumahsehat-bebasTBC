import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { getUiCopy } from '../data/contentSu'
import { playClickSfx } from '../utils/sound'
import './videoFrame.css'

const clock = (sec) => {
  const s = Math.max(0, Math.floor(sec || 0))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

const glyph = { viewBox: '0 0 24 24', 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' }
const PlayGlyph = () => <svg {...glyph} fill="currentColor"><path d="M8 5.6v12.8L18.4 12z" /></svg>
const PauseGlyph = () => <svg {...glyph} strokeWidth={4.4}><path d="M8.5 6.500v11M15.5 6.500v11" /></svg>
const GrowGlyph = () => <svg {...glyph}><path d="M14 4.500h5.500V10M10 19.500H4.500V14" /></svg>
const CloseGlyph = () => <svg {...glyph}><path d="M6.5 6.500l11 11M17.5 6.500l-11 11" /></svg>

/**
 * Bingkai semua video: gambar tampil utuh, tombol putar menempati sudut bingkai,
 * takarir dibaca di bingkai, dan garis waktu terbagi per bab.
 * video: { src, poster, vtt, title, seconds, chapters: [{ start, label }] }
 */
export default function VideoFrame({ video, muted, lang = 'id', onPlayStart }) {
  const ui = getUiCopy(lang).video
  const inlineRef = useRef(null)
  const bigRef = useRef(null)
  const closeRef = useRef(null)
  const openerRef = useRef(null)
  const syncRef = useRef({ time: 0, play: false })
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(video.seconds)
  const [captions, setCaptions] = useState(true)
  const [cue, setCue] = useState(null)
  const [big, setBig] = useState(false)
  const frameRef = useRef(null)
  const [near, setNear] = useState(false)
  // Layar kecil cukup poster 960 px, sudah menutup seluruh piksel yang tampil
  const [poster] = useState(() => (window.innerWidth * (window.devicePixelRatio || 1) <= 1100 ? video.poster.replace('.webp', '_960.webp') : video.poster))

  // Berkas video baru disentuh saat bingkainya hampir terlihat
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      setNear(true)
      io.disconnect()
    }, { rootMargin: '300px 0px' })
    io.observe(frameRef.current)
    return () => io.disconnect()
  }, [])

  const active = () => (big ? bigRef.current : inlineRef.current)
  const ended = time >= duration - 0.3
  const started = time > 0.2

  useEffect(() => {
    for (const r of [inlineRef, bigRef]) if (r.current) r.current.muted = muted
  }, [muted, big])

  // Waktu disegarkan tiap frame supaya sorotan kata dan garis waktu berjalan halus
  useEffect(() => {
    if (!playing) return undefined
    let raf = 0
    const tick = () => {
      const vid = active()
      if (vid && !vid.paused) setTime(vid.currentTime)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, big])

  // Takarir bawaan peramban disembunyikan; teksnya ditampilkan di bingkai
  useEffect(() => {
    const vid = active()
    const track = vid?.textTracks?.[0]
    if (!track) return undefined
    const hide = () => {
      if (track.mode !== 'hidden') track.mode = 'hidden'
    }
    const read = () => {
      const c = track.activeCues?.[0]
      if (c?.text) setCue({ words: c.text.trim().split(/\s+/), start: c.startTime, end: c.endTime })
    }
    hide()
    read()
    track.addEventListener('cuechange', read)
    vid.textTracks.addEventListener?.('change', hide)
    return () => {
      track.removeEventListener('cuechange', read)
      vid.textTracks.removeEventListener?.('change', hide)
    }
  }, [big])

  const start = (vid) => {
    onPlayStart?.()
    vid.play().catch(() => {})
  }
  const toggle = () => {
    playClickSfx(muted)
    const vid = active()
    if (!vid) return
    if (!vid.paused && !vid.ended) return vid.pause()
    if (vid.ended || ended) vid.currentTime = 0
    start(vid)
  }
  const seek = (sec, play) => {
    const vid = active()
    if (!vid) return
    vid.currentTime = sec
    setTime(sec)
    if (play && vid.paused) start(vid)
  }
  const openBig = () => {
    playClickSfx(muted)
    const vid = inlineRef.current
    syncRef.current = { time: vid.currentTime, play: !vid.paused && !vid.ended }
    vid.pause()
    setBig(true)
  }
  const closeBig = () => {
    playClickSfx(muted)
    const vid = bigRef.current
    const at = vid ? vid.currentTime : time
    const resume = Boolean(vid && !vid.paused && !vid.ended)
    vid?.pause()
    setBig(false)
    setPlaying(false)
    inlineRef.current.currentTime = at
    setTime(at)
    if (resume) inlineRef.current.play().catch(() => {})
    openerRef.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!big) return undefined
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') closeBig()
      if (e.key !== 'Tab') return
      const items = [...closeRef.current.closest('[role=dialog]').querySelectorAll('button, input')].filter((el) => !el.closest('[inert]'))
      const edge = e.shiftKey ? items[0] : items[items.length - 1]
      if (document.activeElement === edge) {
        e.preventDefault()
        ;(e.shiftKey ? items[items.length - 1] : items[0]).focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [big])

  const chapters = video.chapters.map((c, i) => ({ ...c, end: video.chapters[i + 1]?.start ?? duration }))
  const current = Math.max(0, chapters.findLastIndex((c) => time >= c.start))
  const spoken = cue ? ((time - cue.start) / Math.max(0.25, cue.end - cue.start)) * cue.words.length : 0
  const showCue = captions && cue && started && !ended

  const frame = (isBig) => (
    <div ref={isBig ? undefined : frameRef} className={`vf ${isBig ? 'vf-big' : ''}`}>
      <div className="vf-view">
        <video
          ref={isBig ? bigRef : inlineRef}
          src={video.src}
          poster={isBig ? video.poster : near ? poster : undefined}
          playsInline
          preload={near || isBig ? 'metadata' : 'none'}
          onClick={toggle}
          onPlay={(e) => {
            // Hanya satu video yang berbunyi pada satu waktu
            document.querySelectorAll('.vf video').forEach((v) => v !== e.currentTarget && v.pause())
            setPlaying(true)
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onLoadedMetadata={(e) => {
            const vid = e.currentTarget
            if (Number.isFinite(vid.duration)) setDuration(vid.duration)
            if (!isBig) return
            vid.muted = muted
            vid.currentTime = syncRef.current.time
            if (syncRef.current.play) start(vid)
          }}
          onTimeUpdate={(e) => {
            if (isBig === big) setTime(e.currentTarget.currentTime)
          }}
          className="custom-subtitles"
        >
          <track kind="subtitles" src={video.vtt} srcLang="id" label="Bahasa Indonesia" />
        </video>

        <div className="vf-notch" data-away={playing || undefined} inert={playing ? '' : undefined}>
          <button type="button" onClick={toggle} aria-label={`${ended ? ui.again : started ? ui.resume : ui.start}: ${video.title}`}>
            <span className="vf-go"><PlayGlyph /></span>
            <span className="vf-go-text">{ended ? ui.again : started ? ui.resume : ui.start}</span>
          </button>
        </div>
      </div>

      <div className="vf-panel">
        <button type="button" onClick={toggle} aria-label={playing ? ui.pauseAria : ui.playBtnAria} className="vf-btn vf-toggle">
          {playing ? <PauseGlyph /> : <PlayGlyph />}
        </button>

        <p className="vf-text">
          {showCue
            ? cue.words.map((w, i) => (
                <React.Fragment key={i}>
                  <span className={i <= spoken ? 'is-said' : undefined}>{w}</span>{' '}
                </React.Fragment>
              ))
            : <span className="is-said">{video.title}</span>}
        </p>

        <div className="vf-tools">
          <span className="vf-time">{clock(time)} / {clock(duration)}</span>
          <button type="button" aria-pressed={captions} aria-label={ui.captionsAria} title={ui.captionsAria} onClick={() => { playClickSfx(muted); setCaptions((v) => !v) }} className="vf-btn vf-cc">
            CC
          </button>
          <button
            ref={isBig ? closeRef : openerRef}
            type="button"
            onClick={isBig ? closeBig : openBig}
            aria-label={isBig ? ui.closeCinemaAria : ui.openCinemaAria}
            title={isBig ? ui.closeCinemaTitle : ui.openCinemaTitle}
            className="vf-btn"
          >
            {isBig ? <CloseGlyph /> : <GrowGlyph />}
          </button>
        </div>

        <div className="vf-line">
          <div className="vf-rail">
            {chapters.map((c) => (
              <span key={c.start} style={{ flexGrow: c.end - c.start }}>
                <i style={{ transform: `scaleX(${Math.min(1, Math.max(0, (time - c.start) / (c.end - c.start)))})` }} />
              </span>
            ))}
            <input
              type="range"
              min={0}
              max={duration}
              step={0.1}
              value={Math.min(time, duration)}
              onChange={(e) => seek(parseFloat(e.target.value))}
              aria-label={ui.progressAria}
              aria-valuetext={`${clock(time)}, ${chapters[current].label}`}
            />
          </div>
          <div className="vf-chapters">
            {chapters.map((c, i) => (
              <button
                key={c.start}
                type="button"
                style={{ flexGrow: c.end - c.start }}
                aria-current={i === current ? 'true' : undefined}
                onClick={() => { playClickSfx(muted); seek(c.start + 0.05, true) }}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {frame(false)}
      {big &&
        createPortal(
          <div role="dialog" aria-modal="true" aria-label={video.title} onClick={closeBig} className="vida-panel-in vf-stage">
            <div onClick={(e) => e.stopPropagation()} className="vf-stage-in">{frame(true)}</div>
          </div>,
          document.body
        )}
    </>
  )
}
