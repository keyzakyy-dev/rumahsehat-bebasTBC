import React, { useState, useEffect, useMemo, useRef, Suspense } from 'react'
import { ArrowRight, Eye, Square, Volume2 } from 'lucide-react'
import HouseDiorama3D from './scene3d/HouseDiorama3D'
import { PILLAR_ICONS, SignArrow, ToonButton, ToonIcon } from './ToonUI'
import TourEnding from './TourEnding'
import './tour.css'
import { SCROLL_STEPS } from '../data/content'
import { getUiCopy, getExploreFilters, getRoomTooltips } from '../data/contentSu'
import {
  playClickSfx,
  playMessagePopSfx,
  playFixSfx,
  playSuccessFanfare,
  duckBgm,
  playNarration,
  preloadNarration,
  resolveVoiceoverUrl,
  startBgm,
  stopBgm,
  speakText,
  stopSpeaking,
} from '../utils/sound'

const PILLAR_IDS = [1, 2, 3, 4, 5]
const LAST = SCROLL_STEPS.length - 1
const COMMIT = 0.55 // sejauh ini gulir dianggap benar-benar pindah ruangan

const INTRO_PULLBACK_CAM_POS = [0.58, 2.08, 6.95]
const poseOf = (step) => ({
  pos: step.camPos,
  target: step.camTarget,
  fov: step.fov || 46,
  mobilePos: step.mobileCamPos,
  mobileTarget: step.mobileCamTarget,
  mobileFov: step.mobileFov,
})
const POSES = SCROLL_STEPS.map(poseOf)
const INTRO_POSE = { ...POSES[0], pos: INTRO_PULLBACK_CAM_POS, fov: 48, mobilePos: INTRO_PULLBACK_CAM_POS, mobileFov: 52 }

export default function ScrollytellingStage({ lang, muted, onOpenEditorial, onSceneReady, entranceActive = true }) {
  const [activeStep, setActiveStep] = useState(0)
  const [previewBefore, setPreviewBefore] = useState(false)
  // Tindakan yang benar-benar sudah dilakukan pengguna; hanya ini yang menaikkan skor
  const [applied, setApplied] = useState({})
  const [closingOpen, setClosingOpen] = useState(false)
  const [exploreBefore, setExploreBefore] = useState(false)
  const [selectedTooltip, setSelectedTooltip] = useState(null)
  const [speaking, setSpeaking] = useState(false)
  const [cameraSettled, setCameraSettled] = useState(false)
  const [cameraMoved, setCameraMoved] = useState(false)
  const [cameraResetSeq, setCameraResetSeq] = useState(0)
  const [fullText, setFullText] = useState(false)
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 720,
  }))

  const ui = getUiCopy(lang).tour
  const appliedCount = PILLAR_IDS.filter((id) => applied[id]).length
  const allApplied = appliedCount === PILLAR_IDS.length
  const step = SCROLL_STEPS[activeStep]
  const pillar = step.hotspotId || null
  const isExploreMode = activeStep === LAST
  const isPovStep = activeStep >= 1 && activeStep < LAST
  const roomTips = getRoomTooltips(lang)
  const activeTip = isExploreMode && selectedTooltip ? roomTips.find((tip) => tip.id === selectedTooltip) : null
  const docked = viewport.w < 768 || viewport.h < 500

  const sectionRef = useRef(null)
  const bubbleRef = useRef(null)
  const bubbleSizeRef = useRef({ w: 320, h: 150 })
  const bubblePosRef = useRef({ x: 0, y: 0, initialized: false })
  const onAnchorProjectRef = useRef(null)
  const travel = useRef(0)
  const pull = useRef({})
  const grab = useRef(false)

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const hush = () => {
    stopSpeaking()
    setSpeaking(false)
  }

  const goToStep = (index) => {
    const next = Math.max(0, Math.min(LAST, index))
    hush()
    setSelectedTooltip(null)
    setFullText(false)
    travel.current = 0
    playClickSfx(muted)
    if (next === activeStep) return
    const to = SCROLL_STEPS[next]
    // Ruangan yang belum diperbaiki dibuka pada kondisi "sebelum"; yang sudah, tetap sehat
    setPreviewBefore(Boolean(to.hotspotId) && !applied[to.hotspotId])
    setClosingOpen(next === LAST)
    if (next === LAST) {
      setExploreBefore(false)
      setCameraMoved(false)
      if (allApplied) playSuccessFanfare(muted)
    }
    setCameraSettled(false)
    bubblePosRef.current.initialized = false
    setActiveStep(next)
  }

  const applySolution = () => {
    if (!pillar || !previewBefore) return
    hush()
    playFixSfx(muted)
    setFullText(false)
    setApplied((prev) => ({ ...prev, [pillar]: true }))
    setPreviewBefore(false)
  }

  // Gulir dan geser menggerakkan kamera sedikit demi sedikit ke ruangan sebelah, seperti berjalan
  const walk = useRef({})
  walk.current = { goToStep, activeStep, blocked: isExploreMode || !entranceActive }
  useEffect(() => {
    const el = sectionRef.current
    let lockUntil = 0
    let raf = 0
    let idle = 0
    let touch = null
    const limit = (t) => Math.max(walk.current.activeStep === 0 ? 0 : -1, Math.min(1, t))
    const springBack = () => {
      cancelAnimationFrame(raf)
      const tick = () => {
        travel.current *= 0.82
        if (Math.abs(travel.current) < 0.004) travel.current = 0
        else raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    const commit = (dir) => {
      cancelAnimationFrame(raf)
      clearTimeout(idle)
      lockUntil = performance.now() + 1000
      walk.current.goToStep(walk.current.activeStep + dir)
    }
    const onWheel = (e) => {
      if (walk.current.blocked) return
      e.preventDefault()
      if (performance.now() < lockUntil) return
      cancelAnimationFrame(raf)
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      travel.current = limit(travel.current + Math.max(-90, Math.min(90, d)) / 560)
      if (Math.abs(travel.current) >= COMMIT) return commit(Math.sign(travel.current))
      clearTimeout(idle)
      idle = setTimeout(springBack, 220)
    }
    const onStart = (e) => {
      if (walk.current.blocked || grab.current || e.touches.length !== 1 || e.target.closest('button, a, [role="dialog"]')) return
      cancelAnimationFrame(raf)
      touch = { x: e.touches[0].clientX, y: e.touches[0].clientY }
    }
    const onMove = (e) => {
      if (!touch) return
      const dx = touch.x - e.touches[0].clientX
      const dy = touch.y - e.touches[0].clientY
      travel.current = limit((Math.abs(dx) > Math.abs(dy) ? dx : dy) / 300)
    }
    const onEnd = () => {
      if (!touch) return
      touch = null
      if (Math.abs(travel.current) > 0.24) commit(Math.sign(travel.current))
      else springBack()
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('touchstart', onStart, { passive: true })
    el.addEventListener('touchmove', onMove, { passive: true })
    el.addEventListener('touchend', onEnd)
    el.addEventListener('touchcancel', onEnd)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(idle)
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('touchstart', onStart)
      el.removeEventListener('touchmove', onMove)
      el.removeEventListener('touchend', onEnd)
      el.removeEventListener('touchcancel', onEnd)
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setClosingOpen(false)
      if (e.target?.closest?.('input, textarea, [role="dialog"]')) return
      if (e.key === 'ArrowRight' && activeStep < LAST) goToStep(activeStep + 1)
      else if (e.key === 'ArrowLeft' && activeStep > 0) goToStep(activeStep - 1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeStep, muted, applied])

  useEffect(() => {
    hush()
  }, [lang, muted])
  useEffect(() => () => stopSpeaking(), [])

  // Adegan 0-1 selalu memperlihatkan rumah sebelum diperbaiki, sesuai ceritanya
  const exploreState = exploreBefore ? {} : applied
  const activeFixedMap = isExploreMode ? exploreState : pillar ? { ...applied, [pillar]: !previewBefore } : step.fixedState
  const scoreMap = isExploreMode ? exploreState : applied
  const score = PILLAR_IDS.filter((id) => scoreMap[id]).length * 20
  const dayLevel = activeStep < 2 ? 0 : score / 100

  const pose = useMemo(() => {
    if (activeStep === 0 && !entranceActive) return INTRO_POSE
    if (isExploreMode && selectedTooltip) {
      const { cam } = getExploreFilters('id').find((f) => f.id === `h${selectedTooltip}`)
      return { pos: cam.pos, target: cam.target, fov: 50 }
    }
    return POSES[activeStep]
  }, [activeStep, entranceActive, isExploreMode, selectedTooltip])

  const showBubble = isPovStep && cameraSettled
  const shortText = (previewBefore && step.shortBefore?.[lang]) || step.short?.[lang] || ''
  const longText = (previewBefore && step.bodyBefore?.[lang]) || step.body[lang]
  const voiceover = (previewBefore && step.voiceoverBefore) || step.voiceover || null
  const voiceUrl = resolveVoiceoverUrl(voiceover, lang)

  useEffect(() => {
    if (!isPovStep) return undefined
    const fallback = setTimeout(() => setCameraSettled(true), 1500)
    return () => clearTimeout(fallback)
  }, [activeStep, isPovStep])

  const speakScene = () => {
    setSpeaking(true)
    playNarration({ voiceover, text: longText, lang, muted, onEnd: () => setSpeaking(false) })
  }

  // Balon muncul bersama bunyi kecil, lalu narasi lengkapnya terdengar
  useEffect(() => {
    if (!showBubble) return undefined
    playMessagePopSfx(muted)
    if (muted || !voiceUrl) return undefined
    const timer = setTimeout(speakScene, 220)
    return () => {
      clearTimeout(timer)
      hush()
    }
  }, [showBubble, activeStep, previewBefore, lang, voiceUrl, muted])

  // Narasi pembuka dan penutup
  useEffect(() => {
    const ready = (activeStep === 0 && entranceActive) || (isExploreMode && allApplied)
    if (!ready || !voiceUrl || muted) return undefined
    const timer = setTimeout(speakScene, isExploreMode ? 1000 : 320) // beri jeda agar tidak menimpa bunyi selamat
    return () => {
      clearTimeout(timer)
      hush()
    }
  }, [activeStep, entranceActive, isExploreMode, voiceUrl, lang, muted])

  // Musik latar mengikuti tur dan tombol senyap, lalu mengecil saat narasi berbicara
  useEffect(() => {
    if (muted) return undefined
    startBgm()
    return () => stopBgm()
  }, [muted])
  useEffect(() => {
    duckBgm(speaking)
  }, [speaking])

  useEffect(() => {
    if (muted) return
    const next = SCROLL_STEPS[activeStep + 1]
    preloadNarration([
      resolveVoiceoverUrl(step.voiceover, lang),
      resolveVoiceoverUrl(next?.voiceoverBefore || next?.voiceover, lang),
    ])
  }, [activeStep, lang, muted])

  useEffect(() => {
    const el = bubbleRef.current
    if (!showBubble || docked || !el) return undefined
    const measure = () => {
      bubbleSizeRef.current = { w: el.offsetWidth || 320, h: el.offsetHeight || 150 }
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [showBubble, docked, activeStep, previewBefore, lang])

  // Balon mengikuti bendanya di layar lebar, dan memudar selama kamera berjalan
  onAnchorProjectRef.current = ({ x: ax, y: ay, width: vw, height: vh }) => {
    const el = bubbleRef.current
    if (docked || !showBubble || !el || !vw || !vh) return
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
    const { w: bw, h: bh } = bubbleSizeRef.current
    const o = step.bubbleOffset || { side: 'right' }
    const gap = o.gap || 56
    const x0 = clamp(ax, 32, vw - 32)
    const y0 = clamp(ay, 78, vh - 56)
    let bx = x0 - bw / 2
    let by = y0 - bh / 2
    if (o.side === 'right') bx = x0 + gap
    else if (o.side === 'left') bx = x0 - bw - gap
    else by = o.side === 'bottom' ? y0 + gap : y0 - bh - gap
    bx = clamp(bx + (o.shiftX || 0), 118, Math.max(118, vw - bw - 118))
    by = clamp(by + (o.shiftY || 0), 100, Math.max(100, vh - bh - 104))
    const pos = bubblePosRef.current
    if (!pos.initialized) bubblePosRef.current = { x: bx, y: by, initialized: true }
    else {
      pos.x += (bx - pos.x) * 0.18
      pos.y += (by - pos.y) * 0.18
    }
    el.style.transform = `translate3d(${bubblePosRef.current.x.toFixed(1)}px, ${bubblePosRef.current.y.toFixed(1)}px, 0)`
    el.style.opacity = clamp(1 - Math.abs(travel.current) * 3, 0, 1)
  }

  const listenLabel = speaking ? ui.stopAudioBtn : ui.narrationBtn
  const listen = () => {
    if (speaking) hush()
    else speakScene()
  }
  const canMoveOn = isPovStep && !previewBefore && showBubble

  const tail = step.tailCorner || 'bottom-left'
  const bubble = showBubble && (
    <div key={`${activeStep}-${previewBefore}-${lang}`} className="tour-card bubble-pop-in p-5 text-left sm:p-6">
      {!docked && <span aria-hidden="true" className={`tour-tail ${tail.startsWith('top') ? '-top-2' : '-bottom-2'} ${tail.endsWith('right') ? 'right-9' : 'left-9'}`} />}
      <p className="text-balance font-display text-[19px] font-semibold leading-[1.22] tracking-[-0.015em] sm:text-[23px]" aria-live="polite">
        {shortText}
      </p>
      {fullText && <p className="vida-panel-in mt-2.5 text-[15px] leading-relaxed text-[#414651]">{longText}</p>}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
        <span className="flex items-center gap-3 sm:gap-4">
          <button type="button" onClick={listen} aria-label={listenLabel} title={listenLabel} className="tour-quiet">
            {speaking ? <Square className="h-5 w-5 fill-current" /> : <Volume2 className="h-5 w-5" />}
          </button>
          <button type="button" onClick={() => setFullText((v) => !v)} aria-expanded={fullText} className="tour-quiet">
            {fullText ? ui.readShort : ui.readFull}
          </button>
          {pillar && !previewBefore && (
            <button
              type="button"
              onClick={() => {
                hush()
                playClickSfx(muted)
                setPreviewBefore(true)
              }}
              aria-label={ui.viewBeforeBtn}
              title={ui.viewBeforeBtn}
              className="tour-quiet"
            >
              <Eye className="h-5 w-5" />
            </button>
          )}
        </span>
        {pillar && previewBefore ? (
          // Cadangan bila bendanya belum disentuh setelah beberapa saat
          <button type="button" onClick={applySolution} className="tour-act tour-late">
            {ui.actions[pillar]}
          </button>
        ) : (
          <button type="button" onClick={() => goToStep(activeStep + 1)} className="tour-act">
            {ui.cueNextBtn}
            <ArrowRight className="h-[18px] w-[18px]" />
          </button>
        )}
      </div>
    </div>
  )

  return (
    <section ref={sectionRef} id="act-scrollytelling" className="toon h-dvh-safe relative w-full overflow-hidden bg-[#131632] select-none">
      <div className="absolute inset-0 z-0">
        <Suspense fallback={null}>
          <HouseDiorama3D
            calm={isExploreMode && closingOpen}
            lang={lang}
            fixedMap={activeFixedMap}
            dayLevel={dayLevel}
            pose={pose}
            prevPose={activeStep > 0 && !isExploreMode ? POSES[activeStep - 1] : null}
            nextPose={isExploreMode ? null : POSES[activeStep + 1]}
            travel={travel}
            initialCamPos={INTRO_PULLBACK_CAM_POS}
            cameraResetSeq={cameraResetSeq}
            interactive={isExploreMode}
            hotspot={showBubble && previewBefore ? pillar : null}
            hotspotLabel={pillar ? ui.actions[pillar] : ''}
            onHotspot={applySolution}
            pull={pull}
            grab={grab}
            anchor3D={isPovStep ? (previewBefore && step.anchor3DBefore) || step.anchor3D : null}
            projectAnchor={showBubble && !docked}
            onAnchorProjectRef={onAnchorProjectRef}
            onCameraSettled={() => setCameraSettled(true)}
            onUserMove={() => setCameraMoved(true)}
            onSceneReady={onSceneReady}
            selectedTooltip={selectedTooltip}
            onSelectTooltip={(id) => {
              if (id) playClickSfx(muted)
              else if (!selectedTooltip) return
              hush()
              setCameraMoved(false)
              setSelectedTooltip(id)
            }}
          />
        </Suspense>
      </div>

      {/* Layar lebar: balon menempel pada bendanya */}
      {bubble && !docked && (
        <div ref={bubbleRef} style={{ opacity: 0, willChange: 'transform' }} className="tour-clean absolute left-0 top-0 z-[25] w-[370px]">
          {bubble}
        </div>
      )}

      {/* Papan panah di tepi layar */}
      {!isExploreMode && !docked && (
        <>
          <SignArrow dir="prev" onClick={() => goToStep(activeStep - 1)} disabled={activeStep === 0} aria-label={ui.prevStepAria} title={ui.prevStepAria} className="absolute left-4 top-1/2 z-30 -mt-8 w-[80px]" />
          <SignArrow dir="next" onClick={() => goToStep(activeStep + 1)} aria-label={ui.nextStepAria} title={ui.nextStepAria} className={`absolute right-4 top-1/2 z-30 -mt-8 w-[80px] ${canMoveOn ? 'toon-beckon' : ''}`} />
        </>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 px-3 pb-3 sm:px-6 sm:pb-6 [&>*]:pointer-events-auto">
        {/* Pembuka: papan judul kayu */}
        {activeStep === 0 && entranceActive && (
          <div key={`opening-${lang}`} className="toon-pop w-full max-w-[760px] text-center">
            <div className="toon-wood px-3 pb-9 pt-2.5 sm:px-8 sm:pb-11 sm:pt-4">
              <h1 className="toon-title text-[20px] sm:text-[31px]">
                {ui.openingLine1} {ui.openingLine2}
                <em>TBC?</em>
              </h1>
              <p className="mx-auto mt-1.5 max-w-[52ch] text-balance text-[14.5px] font-bold leading-[1.3] sm:mt-2 sm:text-[18px]">{ui.missionShort}</p>
            </div>
            <div className="relative -mt-8 flex items-start justify-center gap-2.5 sm:-mt-9 sm:gap-4">
              <ToonButton tone="leaf" size="lg" icon="door" onClick={() => goToStep(1)}>
                {ui.enterHouseBtn}
              </ToonButton>
              <ToonButton size="lg" iconOnly tone={speaking ? 'tomato' : undefined} icon={speaking ? 'stop' : 'speaker'} aria-label={listenLabel} title={listenLabel} onClick={listen} />
            </div>
          </div>
        )}

        {/* Ponsel: balon di bawah, dekat ibu jari */}
        {bubble && docked && <div className={`tour-clean w-full ${viewport.h < 500 ? 'max-w-[290px] self-start' : 'max-w-[460px]'}`}>{bubble}</div>}

        {/* Jelajah: satu kartu fakta untuk ruangan yang dipilih */}
        {activeTip && (
          <div key={activeTip.id} className="tour-clean tour-card vida-panel-in w-full max-w-[460px] p-5 sm:p-6">
            <p className="font-display text-[19px] font-semibold leading-tight tracking-[-0.015em] sm:text-[22px]">{activeTip.name}</p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[#414651] sm:text-base">{activeTip.fact}</p>
            <div className="mt-1.5 flex gap-5">
              <button
                type="button"
                onClick={() => {
                  if (speaking) return hush()
                  setSpeaking(true)
                  speakText(`${activeTip.name}. ${activeTip.fact}`, muted, () => setSpeaking(false), lang)
                }}
                className="tour-quiet"
              >
                {speaking ? <Square className="h-5 w-5 fill-current" /> : <Volume2 className="h-5 w-5" />}
                {speaking ? ui.stopAudioBtn : ui.playAudioShort}
              </button>
              <button
                type="button"
                onClick={() => {
                  hush()
                  setSelectedTooltip(null)
                }}
                className="tour-quiet"
              >
                {ui.closeCard}
              </button>
            </div>
          </div>
        )}

        <div className={`tour-clean flex w-full max-w-[1400px] flex-wrap items-center justify-center gap-2.5 ${isExploreMode ? 'md:justify-between' : ''}`}>
          {isExploreMode && (
            <div className="flex items-center gap-2">
              <div role="group" className="flex rounded-full bg-white/95 p-1">
                {[true, false].map((before) => (
                  <button
                    key={`${before}`}
                    type="button"
                    aria-pressed={exploreBefore === before}
                    onClick={() => {
                      playClickSfx(muted)
                      setExploreBefore(before)
                    }}
                    className="min-h-[40px] rounded-full px-3 text-[15px] sm:min-h-[44px] font-semibold text-[#535862] transition-colors aria-pressed:bg-[#01EA75] aria-pressed:text-[#00172F] sm:px-5"
                  >
                    {before ? ui.before : ui.after}
                  </button>
                ))}
              </div>
              {cameraMoved && (
                <button
                  type="button"
                  onClick={() => {
                    playClickSfx(muted)
                    setCameraMoved(false)
                    setSelectedTooltip(null)
                    setCameraResetSeq((n) => n + 1)
                  }}
                  aria-label={ui.resetCameraBtn}
                  title={ui.resetCameraTitle}
                  className="tour-chip tour-icon"
                >
                  <ToonIcon name="camera" className="h-6 w-6" />
                </button>
              )}
            </div>
          )}

          <div className={`flex items-center gap-1 ${isExploreMode ? 'max-md:order-first max-md:w-full max-md:justify-center' : ''}`}>
            {!isExploreMode && docked && (
              <SignArrow dir="prev" onClick={() => goToStep(activeStep - 1)} disabled={activeStep === 0} aria-label={ui.prevStepAria} className="w-[46px] shrink-0" />
            )}
            {/* Skor dan jejak misi jadi satu: ketuk ikon untuk langsung ke ruangannya */}
            <nav aria-label={`${ui.scoreLabel} ${score}%`} className="tour-bar">
              {PILLAR_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  data-done={Boolean(scoreMap[id])}
                  aria-current={(isExploreMode ? selectedTooltip === id : pillar === id) ? 'step' : undefined}
                  aria-label={`${ui.pillars[id]}: ${scoreMap[id] ? ui.statusHealthy : ui.statusInitial}`}
                  title={ui.pillars[id]}
                  onClick={() => {
                    if (!isExploreMode) return goToStep(id + 1)
                    playClickSfx(muted)
                    hush()
                    setSelectedTooltip((cur) => (cur === id ? null : id))
                  }}
                  className="tour-step"
                >
                  <ToonIcon name={PILLAR_ICONS[id]} />
                </button>
              ))}
              <span className="ml-0.5 min-w-[40px] text-right font-display text-[16px] sm:ml-1 sm:min-w-[46px] sm:text-[17px] font-semibold tabular-nums">{score}%</span>
            </nav>
            {!isExploreMode && docked && (
              <SignArrow dir="next" onClick={() => goToStep(activeStep + 1)} aria-label={ui.nextStepAria} className={`w-[46px] shrink-0 ${canMoveOn ? 'toon-beckon' : ''}`} />
            )}
          </div>

          {isExploreMode && (
            <button type="button" onClick={() => { playClickSfx(muted); setClosingOpen(true) }} className="tour-act">
              {ui.endOpenBtn}
              <ArrowRight className="hidden h-[18px] w-[18px] sm:block" />
            </button>
          )}
        </div>
      </div>

      {isExploreMode && closingOpen && (
        <TourEnding
          ui={ui}
          applied={applied}
          muted={muted}
          onGo={(id) => goToStep(id + 1)}
          onCheck={() => {
            playClickSfx(muted)
            onOpenEditorial('cek-rumah')
          }}
          onClose={() => {
            playClickSfx(muted)
            setClosingOpen(false)
          }}
        />
      )}
    </section>
  )
}
