import React, { useState, useEffect, useRef, Suspense } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  Move3d,
  Eye,
  Sparkles,
  Wind,
  Sun,
  ShieldCheck,
  CigaretteOff,
  Heart,
  AlertCircle,
  Check,
  X,
  RotateCcw,
} from 'lucide-react'
import HouseDiorama3D from './scene3d/HouseDiorama3D'
import { SCROLL_STEPS } from '../data/content'
import {
  getUiCopy,
  getExploreFilters,
  getRoomTooltips,
  STAGE_LABELS_SU,
  HEALTH_PILLARS_SU,
  POV_BUBBLE_META_SU,
} from '../data/contentSu'
import {
  playClickSfx,
  playMessagePopSfx,
  playFixSfx,
  playNarration,
  resolveVoiceoverUrl,
  speakText,
  stopSpeaking,
} from '../utils/sound'

const HEALTH_PILLARS = [
  { id: 1, label: 'Ventilasi Silang', Icon: Wind },
  { id: 2, label: 'Cahaya Matahari', Icon: Sun },
  { id: 3, label: 'Etika Batuk & Masker', Icon: ShieldCheck },
  { id: 4, label: 'Bebas Asap Rokok', Icon: CigaretteOff },
  { id: 5, label: 'Dukungan Tanpa Stigma', Icon: Heart },
]

const POV_BUBBLE_META = {
  1: { label: 'Ruang Tertutup', beforeLabel: 'Ruang Tertutup', Icon: AlertCircle },
  2: { label: 'Ventilasi Silang', beforeLabel: 'Jendela Tertutup', Icon: Wind },
  3: { label: 'Sinar Matahari', beforeLabel: 'Ruang Gelap & Lembap', Icon: Sun },
  4: { label: 'Etika Batuk & Masker', beforeLabel: 'Tanpa Pelindung', Icon: ShieldCheck },
  5: { label: 'Kamar Bebas Asap', beforeLabel: 'Paparan Asap Rokok', Icon: CigaretteOff },
  6: { label: 'Dukungan Keluarga', beforeLabel: 'Stigma & Isolasi', Icon: Heart },
}

function formatStageLabel(raw = '') {
  return raw
    .toLowerCase()
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .replace(/\b3d\b/i, '3D')
    .replace(/\bTbc\b/i, 'TBC')
}

const INTRO_PULLBACK_CAM_POS = [0.58, 2.08, 6.95]

export default function ScrollytellingStage({
  lang,
  muted,
  onOpenEditorial,
  onSceneReady,
  entranceActive = true,
}) {
  const [activeStep, setActiveStep] = useState(0)
  const [previewBefore, setPreviewBefore] = useState(false)
  const [exploreFilterId, setExploreFilterId] = useState('all')
  const [selectedTooltip, setSelectedTooltip] = useState(null)
  const [speaking, setSpeaking] = useState(false)
  const [cameraSettled, setCameraSettled] = useState(false)
  const [typedCount, setTypedCount] = useState(0)
  const [cameraResetSeq, setCameraResetSeq] = useState(0)
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 720,
  }))

  const ui = getUiCopy(lang).tour
  const exploreFilters = getExploreFilters(lang)
  const roomTooltips = getRoomTooltips(lang)
  const isMobileViewport = viewport.w < 640
  const isShortLandscape = viewport.h < 500 && viewport.w > viewport.h
  const useDockedBubble = isMobileViewport || isShortLandscape
  const totalSteps = SCROLL_STEPS.length
  const currentStepData = SCROLL_STEPS[activeStep] || SCROLL_STEPS[0]
  const isExploreMode = activeStep === totalSteps - 1
  const isPovStep = activeStep >= 1 && activeStep <= 6
  const activeFilter = exploreFilters.find((f) => f.id === exploreFilterId) || exploreFilters[0]
  const activeMobileTooltip =
    isExploreMode && selectedTooltip
      ? roomTooltips.find((tip) => tip.id === selectedTooltip) || null
      : null

  const bubbleRef = useRef(null)
  const bubbleSizeRef = useRef({ w: 288, h: 104 })
  const bubblePosRef = useRef({ x: 0, y: 0, initialized: false })
  const onAnchorProjectRef = useRef(null)
  const skipTypingSyncRef = useRef(false)
  const touchStartRef = useRef(null)

  useEffect(() => {
    const onResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight })
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const goToStep = (nextIdx) => {
    stopSpeaking()
    setSpeaking(false)
    setSelectedTooltip(null)

    if (nextIdx >= totalSteps) {
      playClickSfx(muted)
      onOpenEditorial('ringkasan')
      return
    }
    const clamped = Math.max(0, Math.min(totalSteps - 1, nextIdx))
    const nextStepData = SCROLL_STEPS[clamped]
    // Always start each actionable POV (Steps 2-6) in the "Sebelum" state first so the user clicks "Terapkan Solusi"
    setPreviewBefore(Boolean(nextStepData?.hotspotId))

    if (clamped !== activeStep) {
      setCameraSettled(false)
      setTypedCount(0)
      bubblePosRef.current.initialized = false
    }
    playClickSfx(muted)
    setActiveStep(clamped)
  }

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'BUTTON'].includes(e.target.tagName)) return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        goToStep(activeStep + 1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        if (activeStep > 0) goToStep(activeStep - 1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeStep, muted])

  useEffect(() => {
    if (muted) {
      stopSpeaking()
      setSpeaking(false)
    }
  }, [muted])

  useEffect(() => {
    stopSpeaking()
    setSpeaking(false)
  }, [lang])

  useEffect(() => {
    return () => stopSpeaking()
  }, [])

  let activeFixedMap = isExploreMode ? activeFilter.state : currentStepData.fixedState
  if (!isExploreMode && previewBefore && currentStepData.hotspotId) {
    activeFixedMap = { ...currentStepData.fixedState, [currentStepData.hotspotId]: false }
  }

  const activeCamPos = isExploreMode
    ? activeFilter.cam.pos
    : activeStep === 0 && !entranceActive
    ? INTRO_PULLBACK_CAM_POS
    : currentStepData.camPos
  const activeCamTarget = isExploreMode ? activeFilter.cam.target : currentStepData.camTarget
  const activeFov = isExploreMode
    ? exploreFilterId === 'all' || exploreFilterId === 'risk'
      ? 40
      : 50
    : activeStep === 0 && !entranceActive
    ? 48
    : currentStepData.fov || 46

  const activeMobileCamPos = isExploreMode
    ? exploreFilterId === 'all' || exploreFilterId === 'risk'
      ? currentStepData.mobileCamPos
      : undefined
    : activeStep === 0 && !entranceActive
    ? INTRO_PULLBACK_CAM_POS
    : currentStepData.mobileCamPos
  const activeMobileCamTarget = isExploreMode
    ? exploreFilterId === 'all' || exploreFilterId === 'risk'
      ? currentStepData.mobileCamTarget
      : undefined
    : currentStepData.mobileCamTarget
  const activeMobileFov = isExploreMode
    ? exploreFilterId === 'all' || exploreFilterId === 'risk'
      ? currentStepData.mobileFov
      : undefined
    : activeStep === 0 && !entranceActive
    ? 52
    : currentStepData.mobileFov

  const fixedCount = Object.values(activeFixedMap).filter(Boolean).length
  const liveScore = Math.round((fixedCount / 5) * 100)

  const activeAnchor3D = isPovStep
    ? (previewBefore && currentStepData.anchor3DBefore) || currentStepData.anchor3D || null
    : null
  const isRiskBubble = isPovStep && (activeStep === 1 || previewBefore)

  const showPovBubble = isPovStep && cameraSettled
  const bubbleBodyText = isPovStep
    ? (previewBefore && currentStepData.bodyBefore?.[lang]) || currentStepData.body[lang] || ''
    : ''
  const activeNarrationText = isPovStep ? bubbleBodyText : currentStepData.body[lang] || ''
  const activeVoiceover =
    isPovStep && previewBefore && currentStepData.voiceoverBefore
      ? currentStepData.voiceoverBefore
      : currentStepData.voiceover || null
  const activeVoiceoverUrl = resolveVoiceoverUrl(activeVoiceover, lang)
  const isTyping = showPovBubble && typedCount < bubbleBodyText.length

  // Hide bubble during 3D camera transition; show only once 3D camera has settled at the new POV
  useEffect(() => {
    setCameraSettled(false)
    setTypedCount(0)
    bubblePosRef.current.initialized = false

    if (!isPovStep) return
    const fallbackTimer = setTimeout(() => {
      setCameraSettled(true)
    }, 1500)
    return () => clearTimeout(fallbackTimer)
  }, [activeStep, isPovStep])

  const mutedRef = useRef(muted)
  mutedRef.current = muted

  // Play crisp iMessage-style pop chime whenever a POV dialogue bubble appears
  useEffect(() => {
    if (!showPovBubble) return
    playMessagePopSfx(mutedRef.current)
  }, [showPovBubble, activeStep, previewBefore])

  // Start typewriter (or lock it to recorded voiceover progress when an audio file is configured)
  useEffect(() => {
    if (!showPovBubble) {
      setTypedCount(0)
      return
    }
    skipTypingSyncRef.current = false
    setTypedCount(0)

    if (activeVoiceoverUrl && !muted) {
      const startAudioDelay = setTimeout(() => {
        setSpeaking(true)
        playNarration({
          voiceover: activeVoiceover,
          text: bubbleBodyText,
          lang,
          muted,
          onProgress: (ratio) => {
            if (!skipTypingSyncRef.current) {
              setTypedCount(Math.round(ratio * bubbleBodyText.length))
            }
          },
          onEnd: () => {
            setSpeaking(false)
            setTypedCount(bubbleBodyText.length)
          },
        })
      }, 180)

      return () => {
        clearTimeout(startAudioDelay)
        stopSpeaking()
        setSpeaking(false)
      }
    }

    let intervalId = null
    const startDelay = setTimeout(() => {
      intervalId = setInterval(() => {
        setTypedCount((prev) => {
          if (prev >= bubbleBodyText.length) {
            clearInterval(intervalId)
            return prev
          }
          return prev + 1
        })
      }, 20)
    }, 240)

    return () => {
      clearTimeout(startDelay)
      if (intervalId) clearInterval(intervalId)
    }
  }, [showPovBubble, activeStep, previewBefore, lang, bubbleBodyText, activeVoiceoverUrl, muted])

  // Auto-play recorded voiceover on Step 0 (opening) & Step 7 (explore) once audio files are attached
  useEffect(() => {
    const canPlayFullScene = (activeStep === 0 && entranceActive) || isExploreMode
    if (!canPlayFullScene || !activeVoiceoverUrl || muted) return

    const timer = setTimeout(() => {
      setSpeaking(true)
      playNarration({
        voiceover: activeVoiceover,
        text: activeNarrationText,
        lang,
        muted,
        onEnd: () => setSpeaking(false),
      })
    }, 320)

    return () => {
      clearTimeout(timer)
      stopSpeaking()
      setSpeaking(false)
    }
  }, [activeStep, entranceActive, isExploreMode, activeVoiceoverUrl, activeNarrationText, lang, muted])

  // Measure floating speech bubble size via ResizeObserver (avoids 60fps layout thrashing in useFrame)
  useEffect(() => {
    if (!showPovBubble || useDockedBubble) return
    const el = bubbleRef.current
    if (!el) return
    const updateSize = () => {
      bubbleSizeRef.current = {
        w: el.offsetWidth || 288,
        h: el.offsetHeight || 104,
      }
    }
    updateSize()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(updateSize)
    ro.observe(el)
    return () => ro.disconnect()
  }, [showPovBubble, useDockedBubble, activeStep, previewBefore, lang])

  // Real-time 60fps 3D-to-2D positioning for desktop/tablet floating POV speech bubble
  onAnchorProjectRef.current = ({ x: ax, y: ay, width: vw, height: vh }) => {
    if (useDockedBubble) return
    const bubbleEl = bubbleRef.current
    if (!showPovBubble || !bubbleEl || !vw || !vh) return

    const clamp = (val, lo, hi) => Math.max(lo, Math.min(hi, val))
    const bw = bubbleSizeRef.current.w
    const bh = bubbleSizeRef.current.h
    const isShort = vh < 540

    const marginX = vw < 900 ? 68 : 88
    const minX = marginX
    const maxX = Math.max(minX, vw - bw - marginX)
    const minY = isShort ? 68 : 144
    const baseMaxY = Math.max(minY, vh - bh - (isShort ? 62 : 84))

    const offset = currentStepData.bubbleOffset || { side: 'right', gap: 56, shiftX: 0, shiftY: 0 }
    const clampedAx = clamp(ax, 32, vw - 32)
    const clampedAy = clamp(ay, 78, vh - 56)

    const gap = offset.gap || 56
    const shiftX = offset.shiftX || 0
    const shiftY = offset.shiftY || 0

    let targetBx = (vw - bw) / 2
    let targetBy = minY

    if (offset.side === 'right') {
      targetBx = clampedAx + gap + shiftX
      targetBy = clampedAy - bh * 0.5 + shiftY
    } else if (offset.side === 'left') {
      targetBx = clampedAx - bw - gap + shiftX
      targetBy = clampedAy - bh * 0.5 + shiftY
    } else if (offset.side === 'bottom') {
      targetBx = clampedAx - bw * 0.5 + shiftX
      targetBy = clampedAy + gap + shiftY
    } else {
      targetBx = clampedAx - bw * 0.5 + shiftX
      targetBy = clampedAy - bh - gap + shiftY
    }

    targetBx = clamp(targetBx, minX, maxX)
    // Keep white speech bubble safely clear of the bottom-left storyboard title & action pills
    const bottomReserve = isShort ? 156 : 252
    const effectiveMaxY = targetBx < 480 ? Math.max(minY, vh - bh - bottomReserve) : baseMaxY
    targetBy = clamp(targetBy, minY, effectiveMaxY)

    if (!bubblePosRef.current.initialized) {
      bubblePosRef.current = { x: targetBx, y: targetBy, initialized: true }
    } else {
      bubblePosRef.current.x += (targetBx - bubblePosRef.current.x) * 0.18
      bubblePosRef.current.y += (targetBy - bubblePosRef.current.y) * 0.18
    }

    const bx = bubblePosRef.current.x
    const by = bubblePosRef.current.y
    bubbleEl.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 0)`
    bubbleEl.style.opacity = '1'
  }

  const handleTouchStart = (e) => {
    if (isExploreMode || e.touches.length !== 1) return
    if (e.target.closest('button, [data-no-swipe]')) return
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    }
  }

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || isExploreMode || e.changedTouches.length !== 1) {
      touchStartRef.current = null
      return
    }
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y
    touchStartRef.current = null

    if (Math.abs(dx) >= 54 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (dx < 0) {
        goToStep(activeStep + 1)
      } else if (activeStep > 0) {
        goToStep(activeStep - 1)
      }
    }
  }

  const handleNarrate = () => {
    if (speaking) {
      stopSpeaking()
      setSpeaking(false)
      return
    }
    if (activeVoiceoverUrl && isPovStep) {
      skipTypingSyncRef.current = false
      setTypedCount(0)
    }
    setSpeaking(true)
    playNarration({
      voiceover: activeVoiceover,
      text: activeNarrationText,
      lang,
      muted,
      onProgress:
        activeVoiceoverUrl && isPovStep
          ? (ratio) => {
              if (!skipTypingSyncRef.current) {
                setTypedCount(Math.round(ratio * bubbleBodyText.length))
              }
            }
          : undefined,
      onEnd: () => {
        setSpeaking(false)
        if (activeVoiceoverUrl && isPovStep) {
          setTypedCount(bubbleBodyText.length)
        }
      },
    })
  }

  const handleNarrateTooltip = (tip) => {
    setSpeaking(true)
    speakText(`${tip.name}. ${tip.fact}`, muted, () => setSpeaking(false), lang)
  }

  const formatLocalizedStage = (raw = '') => {
    if (lang === 'su' && STAGE_LABELS_SU[raw]) return STAGE_LABELS_SU[raw]
    return formatStageLabel(raw)
  }

  const stageLabel = previewBefore
    ? ui.beforeStage
    : formatLocalizedStage(currentStepData.hud.stage || '')

  const statusCard = (
    <div
      className={`pointer-events-auto shrink-0 min-w-[144px] rounded-xl border bg-white/95 px-2.5 py-2 shadow-[0_8px_24px_rgba(16,24,40,0.10)] transition-colors duration-300 sm:min-w-[184px] sm:rounded-2xl sm:px-3.5 sm:py-2.5 sm:backdrop-blur-md ${
        previewBefore
          ? 'border-[#FECACA]'
          : liveScore === 100
          ? 'border-[#ABEFC6]'
          : 'border-[#EAECF0]'
      }`}
    >
      <div className="flex items-center justify-between gap-2.5 sm:gap-4">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300 sm:h-2 sm:w-2 ${
              previewBefore
                ? 'bg-[#D92D20]'
                : liveScore > 0
                ? 'bg-[#00C763]'
                : 'bg-[#D5D7DA]'
            }`}
          />
          <span className="whitespace-nowrap text-[11px] font-normal leading-none text-[#00172F] sm:text-xs">
            {stageLabel}
          </span>
        </div>
        <span className="font-display text-[11px] font-medium leading-none tabular-nums text-[#00172F] sm:text-xs">
          {liveScore}%
        </span>
      </div>

      <div
        className="mt-1.5 grid grid-cols-5 gap-1 sm:mt-2"
        aria-label={`Skor rumah sehat ${liveScore}% (${fixedCount} dari 5 pilar aktif)`}
      >
        {HEALTH_PILLARS.map(({ id, label }) => {
          const isActive = !!activeFixedMap[id]
          const isCurrentPillar = !isExploreMode && currentStepData.hotspotId === id
          const pillarLabel = lang === 'su' ? HEALTH_PILLARS_SU[id] || label : label
          return (
            <span
              key={id}
              title={`${id}. ${pillarLabel}: ${isActive ? ui.statusHealthy : ui.statusInitial}`}
              className={`h-1.5 rounded-full transition-colors duration-300 ${
                isActive
                  ? 'bg-[#01EA75]'
                  : isCurrentPillar && previewBefore
                  ? 'bg-[#D92D20]/70'
                  : 'bg-[#EAECF0]'
              }`}
            />
          )
        })}
      </div>
    </div>
  )

  return (
    <section
      id="act-scrollytelling"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="h-dvh-safe relative w-full overflow-hidden bg-[#131632] text-[#0A0D12] select-none"
    >
      {/* Full-Viewport 3D WebGL Canvas */}
      <div className="absolute inset-0 z-0">
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center bg-[#131632] text-sm font-medium text-white/75">
              {ui.loading}
            </div>
          }
        >
          <HouseDiorama3D
            lang={lang}
            fixedMap={activeFixedMap}
            camPos={activeCamPos}
            initialCamPos={INTRO_PULLBACK_CAM_POS}
            camTarget={activeCamTarget}
            fov={activeFov}
            mobileCamPos={activeMobileCamPos}
            mobileCamTarget={activeMobileCamTarget}
            mobileFov={activeMobileFov}
            cameraResetSeq={cameraResetSeq}
            interactive={isExploreMode}
            anchor3D={activeAnchor3D}
            projectAnchor={showPovBubble && !useDockedBubble}
            onAnchorProjectRef={onAnchorProjectRef}
            onCameraSettled={() => setCameraSettled(true)}
            onSceneReady={onSceneReady}
            selectedTooltip={selectedTooltip}
            onSelectTooltip={setSelectedTooltip}
            onNarrateTooltip={handleNarrateTooltip}
          />
        </Suspense>
      </div>

      {/* Whisper-Soft Twilight Atmospheric Veils ONLY Behind Boxless Film Typography */}
      {activeStep === 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[360px] sm:h-[330px]"
          style={{
            background:
              'linear-gradient(to top, rgba(16,18,40,0.82) 0%, rgba(22,24,50,0.44) 54%, rgba(22,24,50,0) 100%)',
          }}
        />
      )}
      {isPovStep && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[250px] sm:hidden"
            style={{
              background:
                'linear-gradient(to top, rgba(16,18,40,0.84) 0%, rgba(20,22,46,0.42) 56%, rgba(20,22,46,0) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden h-[270px] sm:block"
            style={{
              background:
                'radial-gradient(ellipse 64% 92% at 10% 100%, rgba(16,18,40,0.74) 0%, rgba(20,22,46,0.38) 46%, rgba(20,22,46,0) 80%)',
            }}
          />
        </>
      )}
      {isExploreMode && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-10 h-[190px] w-[280px] sm:h-[200px] sm:w-[420px]"
            style={{
              background:
                'radial-gradient(ellipse 80% 80% at 0% 25%, rgba(16,18,40,0.65) 0%, rgba(16,18,40,0) 75%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[210px] sm:h-[175px]"
            style={{
              background:
                'linear-gradient(to top, rgba(16,18,40,0.78) 0%, rgba(20,22,46,0.32) 56%, rgba(20,22,46,0) 100%)',
            }}
          />
        </>
      )}

      {/* Fleeting Boxless Animated-Film Top-Center Chapter Intertitle (Fades out cleanly after camera settles) */}
      {activeStep > 0 && (
        <div
          key={`scene-slate-${activeStep}`}
          aria-hidden="true"
          className="story-slate-flash pointer-events-none absolute left-1/2 top-5 z-30 hidden items-center gap-3 md:flex"
        >
          <span className="h-px w-8 bg-gradient-to-l from-[#FDE68A]/85 to-transparent" />
          <span className="whitespace-nowrap font-display text-xs font-medium tracking-[0.14em] text-[#FDE68A] [text-shadow:0_2px_12px_rgba(12,15,36,0.9)]">
            {ui.sceneLabel} 0{activeStep}
            <span className="mx-2 text-white/50">·</span>
            <span className="text-white">{formatLocalizedStage(currentStepData.hud.stage)}</span>
          </span>
          <span className="h-px w-8 bg-gradient-to-r from-[#FDE68A]/85 to-transparent" />
        </div>
      )}

      {/* Sculpted Animated-Film Storybook Dialogue Bubble (3D-tracked on Desktop/Tablet, Cleanly Docked on Mobile/Short Landscape) */}
      {showPovBubble &&
        (() => {
          const rawCorner = currentStepData.tailCorner || 'bottom-left'
          const corner = useDockedBubble ? 'bottom-left' : rawCorner
          const tailClasses = {
            'bottom-left': '-left-[7px] bottom-0',
            'bottom-right': '-right-[7px] bottom-0 -scale-x-100',
            'top-left': '-left-[7px] top-0 -scale-y-100',
            'top-right': '-right-[7px] top-0 -scale-x-100 -scale-y-100',
          }[corner]
          const originStyle = useDockedBubble
            ? 'top center'
            : {
                'bottom-left': 'bottom left',
                'bottom-right': 'bottom right',
                'top-left': 'top left',
                'top-right': 'top right',
              }[corner]
          const tailFill = corner.startsWith('top') ? '#FFFFFF' : '#FFFDF7'
          const plaqueSideClass = corner === 'top-left' ? 'right-4' : 'left-4'
          const meta = POV_BUBBLE_META[activeStep] || POV_BUBBLE_META[1]
          const metaSu = POV_BUBBLE_META_SU[activeStep] || POV_BUBBLE_META_SU[1]
          const MetaIcon = meta.Icon
          const metaLabel =
            lang === 'su'
              ? previewBefore
                ? metaSu.beforeLabel
                : metaSu.label
              : previewBefore
              ? meta.beforeLabel
              : meta.label

          return (
            <div
              ref={bubbleRef}
              style={
                useDockedBubble
                  ? undefined
                  : {
                      opacity: 0,
                      willChange: 'transform',
                    }
              }
              className={
                useDockedBubble
                  ? isShortLandscape
                    ? 'pointer-events-auto absolute right-3 top-[62px] z-[25] w-[min(310px,46vw)]'
                    : 'pointer-events-auto absolute inset-x-3 top-[118px] z-[25] mx-auto w-auto max-w-[360px]'
                  : 'pointer-events-auto absolute left-0 top-0 z-[25] w-[min(324px,calc(100vw-136px))]'
              }
            >
              <div
                key={`${activeStep}-${lang}-${previewBefore ? 'before' : 'after'}`}
                onClick={() => {
                  if (isTyping) {
                    skipTypingSyncRef.current = true
                    setTypedCount(bubbleBodyText.length)
                  }
                }}
                style={{ transformOrigin: originStyle }}
                title={isTyping ? ui.skipTypingTitle : undefined}
                className={`bubble-pop-in story-dialogue-bubble relative rounded-[20px] px-3.5 pt-3.5 pb-2.5 text-left text-[#181D27] sm:rounded-[26px] sm:px-5 sm:pt-5 sm:pb-3.5 ${
                  isTyping ? 'cursor-pointer' : ''
                }`}
              >
                {/* Overhanging Animated-Film Speaker / Topic Plaque */}
                <div className={`absolute -top-3.5 ${plaqueSideClass}`}>
                  <span
                    className={`story-tag-pop inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10.5px] font-semibold shadow-[0_8px_18px_rgba(12,15,36,0.2)] transition-colors duration-300 sm:px-3 sm:text-[11px] ${
                      isRiskBubble
                        ? 'bg-[#C83226] text-white'
                        : 'bg-[#00172F] text-[#01EA75]'
                    }`}
                  >
                    <MetaIcon className="h-3 w-3 shrink-0" />
                    <span>{metaLabel}</span>
                  </span>
                </div>

                {/* Zero-Jump Typewriter Dialogue Body */}
                <div className="relative">
                  <p
                    aria-hidden="true"
                    className="invisible select-none text-[12px] leading-[1.52] sm:text-[13.5px] sm:leading-[1.62]"
                  >
                    {bubbleBodyText}
                  </p>
                  <p className="absolute inset-0 text-[12px] leading-[1.52] text-[#181D27] sm:text-[13.5px] sm:leading-[1.62]">
                    {bubbleBodyText.slice(0, typedCount)}
                    {isTyping && (
                      <span
                        aria-hidden="true"
                        className={`typing-caret ml-0.5 inline-block h-[1.05em] w-[2px] rounded-full align-[-0.14em] ${
                          isRiskBubble ? 'bg-[#D92D20]' : 'bg-[#00C763]'
                        }`}
                      />
                    )}
                  </p>
                </div>

                {/* Animated-Film Dialogue Footer: Typing Dots -> Interactive Bounce Continue/Fix Cue */}
                <div className="mt-1.5 flex items-center justify-between border-t border-[#EAECF0]/80 pt-1.5 sm:mt-2.5 sm:pt-2">
                  <span className="text-[10px] font-medium text-[#8E95A2] sm:text-[10.5px]">
                    {isTyping
                      ? speaking
                        ? ui.typingNarrating
                        : ui.typingShowing
                      : previewBefore && currentStepData.hotspotId
                      ? ui.cueTestChange
                      : ui.cueContinue}
                  </span>

                  {isTyping ? (
                    <span
                      className="flex shrink-0 items-center gap-[3.5px] pr-0.5"
                      aria-label="Sedang mengetik"
                    >
                      <span
                        className={`typing-dot-1 h-1.5 w-1.5 rounded-full ${
                          isRiskBubble ? 'bg-[#D92D20]' : 'bg-[#00C763]'
                        }`}
                      />
                      <span
                        className={`typing-dot-2 h-1.5 w-1.5 rounded-full ${
                          isRiskBubble ? 'bg-[#D92D20]' : 'bg-[#00C763]'
                        }`}
                      />
                      <span
                        className={`typing-dot-3 h-1.5 w-1.5 rounded-full ${
                          isRiskBubble ? 'bg-[#D92D20]' : 'bg-[#00C763]'
                        }`}
                      />
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        if (previewBefore && currentStepData.hotspotId) {
                          stopSpeaking()
                          setSpeaking(false)
                          playFixSfx(muted)
                          setPreviewBefore(false)
                        } else {
                          goToStep(activeStep + 1)
                        }
                      }}
                      title={
                        previewBefore && currentStepData.hotspotId
                          ? ui.applySolutionBtn
                          : ui.nextStepAria
                      }
                      className={`story-cue-bounce inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                        isRiskBubble && currentStepData.hotspotId
                          ? 'bg-[#FEF3F2] text-[#B42318] hover:bg-[#FEE4E2]'
                          : 'bg-[#ECFDF3] text-[#009E4F] hover:bg-[#D1FADF]'
                      }`}
                    >
                      <span>{previewBefore && currentStepData.hotspotId ? ui.cueFixBtn : ui.cueNextBtn}</span>
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  )}
                </div>

                {/* Sculpted Storybook Curved Tail (Desktop/Tablet floating bubble only) */}
                {!useDockedBubble && (
                  <svg
                    className={`pointer-events-none absolute h-[20px] w-[22px] sm:h-[22px] sm:w-[24px] ${tailClasses}`}
                    viewBox="0 0 24 22"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 7 0 L 7 7 C 7 14, 4.2 18.8, 0 21.6 C 5.8 21.4, 11.4 19.6, 15.6 16.8 L 24 14 L 24 0 Z"
                      fill={tailFill}
                    />
                  </svg>
                )}
              </div>
            </div>
          )
        })()}

      {/* FLOATING LEFT & RIGHT NAVIGATION ARROWS (Tablet & Desktop; on mobile arrows sit in bottom thumb bar) */}
      <button
        type="button"
        onClick={() => goToStep(activeStep - 1)}
        disabled={activeStep === 0}
        aria-label={ui.prevStepAria}
        title={ui.prevStepAria}
        className={`group absolute left-4 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 sm:flex lg:left-6 ${
          activeStep === 0
            ? 'cursor-not-allowed border-[#EAECF0]/80 bg-white/75 text-[#B8BEC8]'
            : 'border-[#EAECF0] bg-white/95 text-[#00172F] shadow-[0_8px_24px_rgba(16,24,40,0.12)] hover:scale-105 hover:border-[#00C763] hover:bg-[#ECFDF3] hover:text-[#009E4F]'
        }`}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={() => goToStep(activeStep + 1)}
        aria-label={isExploreMode ? ui.openSummaryAria : ui.nextStepAria}
        title={isExploreMode ? ui.openSummaryAria : ui.nextStepAria}
        className="group absolute right-4 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#EAECF0] bg-white/95 text-[#00172F] shadow-[0_8px_24px_rgba(16,24,40,0.12)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#00C763] hover:bg-[#01EA75] hover:text-[#00172F] sm:flex lg:right-6"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* LANDING-MATCHED LIGHT EDITORIAL HUD OVERLAY (Full-Frame with Floating Corner Pills) */}
      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between pt-[60px] pb-3.5 sm:pt-[76px] sm:pb-6">
        {/* Top Row: Optional Explore Hint Card (Left) + Simplified Status Card (Right) */}
        <div className="mx-auto flex w-full max-w-[1280px] items-start justify-between gap-2.5 px-3 sm:gap-4 sm:px-7">
          <div className="min-w-0">
            {isExploreMode && (
              <div key={`explore-title-${lang}`} className="max-w-[200px] pt-0.5 text-left sm:max-w-sm sm:pt-1">
                <div className="mb-1 flex items-center gap-2 sm:mb-1.5 sm:gap-2.5">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#01EA75]" />
                  <span className="story-film-overline-in text-[10px] font-medium text-[#FDE68A] [text-shadow:0_2px_10px_rgba(12,15,36,0.85)] sm:text-[11px]">
                    {ui.exploreOverline}
                  </span>
                  <span
                    aria-hidden="true"
                    className="story-film-rule-in hidden h-px w-8 origin-left bg-gradient-to-r from-[#FDE68A]/75 to-transparent sm:block"
                  />
                </div>
                <div className="overflow-hidden">
                  <h2
                    className="story-film-title-in font-display text-[15.5px] font-normal leading-tight tracking-[-0.015em] text-white [text-shadow:0_4px_18px_rgba(12,15,36,0.85)] sm:text-2xl"
                    style={{ '--line-delay': '90ms' }}
                  >
                    {currentStepData.title[lang]}
                  </h2>
                </div>
                <p
                  className="story-line-reveal mt-1 flex items-center gap-1.5 text-[11px] text-white/80 [text-shadow:0_2px_10px_rgba(12,15,36,0.9)] sm:mt-1.5 sm:text-xs"
                  style={{ '--line-delay': '200ms' }}
                >
                  <Move3d className="h-3.5 w-3.5 shrink-0 text-[#01EA75]" />
                  <span className="sm:hidden">{ui.exploreHintMobile}</span>
                  <span className="hidden sm:inline">{ui.exploreHintDesktop}</span>
                </p>
                <div className="story-line-reveal mt-2 flex flex-wrap items-center gap-1.5 sm:mt-2.5 sm:gap-2" style={{ '--line-delay': '280ms' }}>
                  <button
                    type="button"
                    onClick={handleNarrate}
                    className={`pointer-events-auto inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium shadow-[0_8px_22px_rgba(12,15,36,0.18)] transition active:scale-[0.97] sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[11.5px] sm:backdrop-blur-md ${
                      speaking
                        ? 'border-[#ABEFC6] bg-[#ECFDF3] text-[#009E4F]'
                        : 'border-white/75 bg-white/95 text-[#181D27] hover:bg-white hover:text-[#00172F]'
                    }`}
                  >
                    {speaking ? (
                      <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                        <span
                          className="story-wave-bar h-3 w-[2.5px] rounded-full bg-[#00C763]"
                          style={{ '--bar-delay': '0ms' }}
                        />
                        <span
                          className="story-wave-bar h-3.5 w-[2.5px] rounded-full bg-[#00C763]"
                          style={{ '--bar-delay': '140ms' }}
                        />
                        <span
                          className="story-wave-bar h-2.5 w-[2.5px] rounded-full bg-[#00C763]"
                          style={{ '--bar-delay': '280ms' }}
                        />
                      </span>
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" />
                    )}
                    <span>{speaking ? ui.stopAudioBtn : ui.closingNarrationBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playClickSfx(muted)
                      setSelectedTooltip(null)
                      setCameraResetSeq((n) => n + 1)
                    }}
                    title={ui.resetCameraTitle}
                    className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/75 bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#181D27] shadow-[0_8px_22px_rgba(12,15,36,0.18)] transition hover:bg-white hover:text-[#00172F] active:scale-[0.97] sm:px-3 sm:py-1.5 sm:text-[11.5px] sm:backdrop-blur-md"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>{ui.resetCameraBtn}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className={isExploreMode ? 'block' : 'md:hidden'}>{statusCard}</div>
        </div>

        {/* Bottom Stack: Animated-Film Storyboard Typography + Docked Mobile Tooltip + Step Bar */}
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-2.5 px-3 sm:gap-3 sm:px-7">
          {/* Step 0: Boxless Sculpted Animated-Film Opening Title Typography (Reveals right as portal lifts) */}
          {activeStep === 0 && entranceActive && (
            <div
              key={`opening-title-${lang}`}
              className="pointer-events-auto mx-auto w-full max-w-3xl pb-0.5 text-center sm:pb-1"
            >
              {/* Delicate Animated-Film Chapter Line with Expanding Hairline Rules */}
              <div className="mb-2 flex items-center justify-center gap-2 sm:mb-3 sm:gap-3">
                <span
                  aria-hidden="true"
                  className="story-film-rule-in h-px w-5 origin-right bg-gradient-to-l from-[#FDE68A]/85 to-transparent sm:w-12"
                />
                <span className="story-film-overline-in text-[10.5px] font-medium text-[#FDE68A] [text-shadow:0_2px_12px_rgba(12,14,32,0.8)] sm:text-xs">
                  {lang === 'su' ? 'Adegan Bubuka · Teras Sonten' : 'Adegan Pembuka · Teras Senja'}
                </span>
                <span
                  aria-hidden="true"
                  className="story-film-rule-in h-px w-5 origin-left bg-gradient-to-r from-[#FDE68A]/85 to-transparent sm:w-12"
                />
              </div>

              {/* Expressive 2-Tier Animated-Film Display Typography */}
              <h1 className="font-display [text-shadow:0_6px_28px_rgba(12,15,36,0.68)]">
                <span className="block overflow-hidden">
                  <span
                    className="story-film-title-in block text-[19px] font-light leading-[1.2] tracking-[-0.015em] text-white/95 sm:text-[30px] lg:text-[32px]"
                    style={{ '--line-delay': '110ms' }}
                  >
                    {lang === 'su' ? 'Sakumaha Aman Hawa' : 'Seberapa Aman Udara'}
                  </span>
                </span>
                <span className="mt-0.5 block overflow-hidden pb-1">
                  <span
                    className="story-film-title-in block text-[28px] font-medium leading-[1.08] tracking-[-0.025em] text-white sm:text-[46px] lg:text-[52px]"
                    style={{ '--line-delay': '250ms' }}
                  >
                    {lang === 'su' ? 'di Jero Imah Urang tina ' : 'di Rumah Kita dari '}
                    <span className="bg-gradient-to-r from-[#01EA75] via-[#86EFAC] to-[#FDE68A] bg-clip-text text-transparent [text-shadow:none]">
                      TBC?
                    </span>
                  </span>
                </span>
              </h1>

              {/* Poetic Floating Movie Subtitle Caption */}
              <div className="overflow-hidden">
                <p
                  className="story-line-reveal mx-auto mt-2 max-w-md px-1 text-[12px] font-normal leading-relaxed text-white/85 [text-shadow:0_2px_14px_rgba(12,15,36,0.85)] sm:mt-2.5 sm:max-w-xl sm:text-[14.5px]"
                  style={{ '--line-delay': '400ms' }}
                >
                  {currentStepData.body[lang]}
                </p>
              </div>

              {/* Floating Tactile Primary CTA Pill + Opening Narration Trigger */}
              <div className="mt-4 overflow-hidden py-1 sm:mt-5">
                <div
                  className="story-line-reveal flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
                  style={{ '--line-delay': '520ms' }}
                >
                  <button
                    type="button"
                    onClick={() => goToStep(1)}
                    className="group inline-flex items-center gap-1.5 rounded-full bg-[#01EA75] px-4 py-2 text-xs font-medium text-[#00172F] shadow-[0_12px_32px_rgba(1,234,117,0.34)] transition hover:brightness-95 active:scale-[0.97] sm:gap-2 sm:px-6 sm:py-2.5 sm:text-sm"
                  >
                    <span>{ui.enterHouseBtn}</span>
                    <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNarrate}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium shadow-[0_8px_22px_rgba(12,15,36,0.2)] transition active:scale-[0.97] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm sm:backdrop-blur-md ${
                      speaking
                        ? 'border-[#ABEFC6] bg-[#ECFDF3] text-[#009E4F]'
                        : 'border-white/75 bg-white/95 text-[#181D27] hover:bg-white hover:text-[#00172F]'
                    }`}
                  >
                    {speaking ? (
                      <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                        <span
                          className="story-wave-bar h-3 w-[2.5px] rounded-full bg-[#00C763]"
                          style={{ '--bar-delay': '0ms' }}
                        />
                        <span
                          className="story-wave-bar h-3.5 w-[2.5px] rounded-full bg-[#00C763]"
                          style={{ '--bar-delay': '140ms' }}
                        />
                        <span
                          className="story-wave-bar h-2.5 w-[2.5px] rounded-full bg-[#00C763]"
                          style={{ '--bar-delay': '280ms' }}
                        />
                      </span>
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" />
                    )}
                    <span>{speaking ? ui.stopAudioBtn : ui.narrationBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Steps 1-6: Boxless Animated-Film Corner Scene Typography + Crisp Floating Pills */}
          {isPovStep &&
            (() => {
              const stepMeta = POV_BUBBLE_META[activeStep] || POV_BUBBLE_META[1]
              const stepMetaSu = POV_BUBBLE_META_SU[activeStep] || POV_BUBBLE_META_SU[1]
              const beforeText = lang === 'su' ? stepMetaSu.beforeLabel : stepMeta.beforeLabel
              const isSolved = Boolean(currentStepData.hotspotId && !previewBefore)

              return (
                <div
                  key={`pov-scene-${activeStep}-${lang}`}
                  className="pointer-events-auto w-full max-w-[460px] pb-0.5 text-left sm:pb-1"
                >
                  {/* Animated-Film Chapter Line with Expanding Hairline Accent */}
                  <div className="mb-1.5 flex items-center gap-2 sm:mb-2 sm:gap-2.5">
                    <span
                      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        isSolved
                          ? 'bg-[#01EA75] text-[#00172F]'
                          : 'bg-[#FCA5A5]/25 text-[#FCA5A5] ring-1 ring-[#FCA5A5]/60'
                      }`}
                    >
                      {isSolved ? (
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      ) : (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FCA5A5]" />
                      )}
                    </span>
                    <span
                      className={`story-film-overline-in text-[10.5px] font-medium [text-shadow:0_2px_12px_rgba(12,15,36,0.9)] sm:text-xs ${
                        isSolved ? 'text-[#86EFAC]' : 'text-[#FDE68A]'
                      }`}
                    >
                      {ui.sceneLabel} 0{activeStep} · {isSolved ? ui.pillarActive : beforeText}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`story-film-rule-in h-px w-6 origin-left sm:w-10 ${
                        isSolved
                          ? 'bg-gradient-to-r from-[#01EA75]/80 to-transparent'
                          : 'bg-gradient-to-r from-[#FDE68A]/80 to-transparent'
                      }`}
                    />
                  </div>

                  {/* Masked-Rise Sculpted Animated-Film Scene Title */}
                  <div className="overflow-hidden pb-0.5">
                    <h2
                      className="story-film-title-in font-display text-[18px] font-normal leading-[1.22] tracking-[-0.02em] text-white [text-shadow:0_4px_22px_rgba(12,15,36,0.88)] sm:text-[24px] lg:text-[27px]"
                      style={{ '--line-delay': '100ms' }}
                    >
                      {currentStepData.title[lang]}
                    </h2>
                  </div>

                  {/* Tactile Floating Action Pills (No Outer Box) */}
                  <div className="mt-2.5 overflow-hidden py-0.5 sm:mt-3.5 sm:py-1">
                    <div
                      className="story-line-reveal flex flex-wrap items-center gap-2 sm:gap-2.5"
                      style={{ '--line-delay': '230ms' }}
                    >
                      {currentStepData.hotspotId && (
                        <button
                          type="button"
                          onClick={() => {
                            stopSpeaking()
                            setSpeaking(false)
                            if (previewBefore) {
                              playFixSfx(muted)
                            } else {
                              playClickSfx(muted)
                            }
                            setPreviewBefore((v) => !v)
                          }}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition active:scale-[0.97] sm:px-4 ${
                            previewBefore
                              ? 'bg-[#01EA75] text-[#00172F] shadow-[0_10px_26px_rgba(1,234,117,0.34)] hover:brightness-95'
                              : 'border border-white/80 bg-white/95 text-[#00172F] shadow-[0_8px_22px_rgba(12,15,36,0.22)] hover:border-[#00C763] hover:text-[#009E4F] sm:backdrop-blur-md'
                          }`}
                        >
                          {previewBefore ? (
                            <Sparkles className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                          <span>{previewBefore ? ui.applySolutionBtn : ui.viewBeforeBtn}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={handleNarrate}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium shadow-[0_8px_22px_rgba(12,15,36,0.18)] transition active:scale-[0.97] sm:gap-2 sm:backdrop-blur-md ${
                          speaking
                            ? 'border-[#ABEFC6] bg-[#ECFDF3] text-[#009E4F]'
                            : 'border-white/75 bg-white/95 text-[#181D27] hover:bg-white hover:text-[#00172F]'
                        }`}
                      >
                        {speaking ? (
                          <span
                            className="flex h-3.5 items-end gap-[2px]"
                            aria-hidden="true"
                          >
                            <span
                              className="story-wave-bar h-3 w-[2.5px] rounded-full bg-[#00C763]"
                              style={{ '--bar-delay': '0ms' }}
                            />
                            <span
                              className="story-wave-bar h-3.5 w-[2.5px] rounded-full bg-[#00C763]"
                              style={{ '--bar-delay': '140ms' }}
                            />
                            <span
                              className="story-wave-bar h-2.5 w-[2.5px] rounded-full bg-[#00C763]"
                              style={{ '--bar-delay': '280ms' }}
                            />
                          </span>
                        ) : (
                          <Volume2 className="h-3.5 w-3.5" />
                        )}
                        <span>{speaking ? ui.stopAudioBtn : ui.narrationBtn}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )
            })()}

          {/* Mobile & Tablet Docked Room Tooltip Card in Explore Mode (Never clips or collides with pins/arrows) */}
          {activeMobileTooltip && (
            <div className="vida-panel-in pointer-events-auto mx-auto w-full max-w-sm rounded-2xl border border-[#EAECF0] bg-white/95 p-3.5 text-left text-[#181D27] shadow-[0_14px_34px_rgba(12,15,36,0.28)] sm:max-w-md sm:p-4 sm:backdrop-blur-md lg:hidden">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10.5px] font-normal text-[#009E4F]">
                    {activeMobileTooltip.area}
                  </p>
                  <p className="mt-0.5 font-display text-sm font-normal text-[#0A0D12]">
                    {activeMobileTooltip.name}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTooltip(null)}
                  aria-label={ui.closeTooltipAria}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#EAECF0] bg-white text-[#535862]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-1.5 text-xs font-normal leading-relaxed text-[#535862]">
                {activeMobileTooltip.fact}
              </p>
              <div className="mt-2.5 flex items-center justify-between border-t border-[#EAECF0] pt-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-normal ${
                    activeFixedMap[activeMobileTooltip.id]
                      ? 'bg-[#ECFDF3] text-[#009E4F]'
                      : 'bg-[#FAFAFA] text-[#535862]'
                  }`}
                >
                  {activeFixedMap[activeMobileTooltip.id] ? ui.statusHealthy : ui.statusInitial}
                </span>
                <button
                  type="button"
                  onClick={() => handleNarrateTooltip(activeMobileTooltip)}
                  className="text-[11px] font-medium text-[#009E4F]"
                >
                  {ui.playAudioShort}
                </button>
              </div>
            </div>
          )}

          {/* Step 7: Single-Row Sleek Explore Filter Strip (Clean touch horizontal scroll, no scrollbar clutter) */}
          {isExploreMode && (
            <div
              data-no-swipe
              className="no-scrollbar pointer-events-auto mx-auto flex max-w-full items-center gap-1.5 overflow-x-auto px-0.5 py-0.5 lg:justify-center"
            >
              {exploreFilters.map((f) => {
                const isActive = exploreFilterId === f.id
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      playClickSfx(muted)
                      setExploreFilterId(f.id)
                      setSelectedTooltip(null)
                    }}
                    className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 text-[11px] shadow-[0_6px_16px_rgba(12,15,36,0.16)] transition active:scale-[0.97] sm:text-[11.5px] sm:backdrop-blur-md ${
                      isActive
                        ? 'border-[#01EA75] bg-[#01EA75] font-medium text-[#00172F]'
                        : 'border-white/75 bg-white/95 font-normal text-[#181D27] hover:bg-white hover:text-[#00172F]'
                    }`}
                  >
                    {f.label}
                  </button>
                )
              })}
            </div>
          )}

          {/* Bottom Baseline Row: Balanced 3-Column Layout on md+, Compact Mobile Action Row on < md */}
          {isExploreMode ? (
            <div className="flex flex-col gap-2 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-3">
              <p className="pointer-events-auto mx-auto max-w-md line-clamp-2 text-center text-[11.5px] font-normal leading-snug text-white/85 [text-shadow:0_2px_12px_rgba(12,15,36,0.9)] md:mx-0 md:line-clamp-none md:justify-self-start md:text-left md:text-xs">
                {activeFilter.summary}
              </p>

              <div className="flex items-center justify-between gap-2 md:contents">
                <div className="flex items-center gap-1.5 md:justify-self-center">
                  <button
                    type="button"
                    onClick={() => goToStep(activeStep - 1)}
                    aria-label={ui.prevStepAria}
                    className="pointer-events-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#EAECF0] bg-white/95 text-[#00172F] shadow-[0_6px_16px_rgba(16,24,40,0.12)] transition active:scale-95 sm:hidden"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-[#EAECF0] bg-white/95 px-2.5 py-1.5 shadow-[0_6px_18px_rgba(16,24,40,0.10)] sm:gap-2 sm:px-3.5 sm:py-2 sm:backdrop-blur-md">
                    {SCROLL_STEPS.map((s) => {
                      const isCurr = activeStep === s.step
                      return (
                        <button
                          key={s.step}
                          type="button"
                          onClick={() => goToStep(s.step)}
                          aria-label={`${ui.sceneLabel} ${s.step}`}
                          title={formatLocalizedStage(s.hud.stage)}
                          className="flex h-5 items-center justify-center px-0.5 sm:h-auto sm:px-0"
                        >
                          <span
                            className={`block h-1.5 rounded-full transition-all duration-300 ${
                              isCurr
                                ? 'w-5 bg-[#00C763] sm:w-6'
                                : 'w-1.5 bg-[#D5D7DA] hover:bg-[#8E95A2]'
                            }`}
                          />
                        </button>
                      )
                    })}
                    <span className="ml-1 text-[10.5px] font-normal tabular-nums text-[#535862] sm:ml-1.5 sm:text-[11px]">
                      {activeStep + 1} / {totalSteps}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playClickSfx(muted)
                    onOpenEditorial('ringkasan')
                  }}
                  className="group pointer-events-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-[#01EA75] px-3.5 py-2 text-[11.5px] font-medium text-[#00172F] shadow-[0_8px_22px_rgba(1,234,117,0.3)] transition hover:brightness-95 active:scale-[0.97] sm:gap-1.5 sm:px-4 sm:text-xs md:justify-self-end"
                >
                  <span className="sm:hidden">{ui.summaryBtnShort}</span>
                  <span className="hidden sm:inline">{ui.summaryBtnFull}</span>
                  <ChevronRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center md:grid md:grid-cols-[1fr_auto_1fr] md:items-end md:gap-3">
              {/* Desktop/Tablet Bottom-Left Status Card (keeps top HUD completely uncluttered) */}
              <div className="hidden md:block md:justify-self-start">{statusCard}</div>

              <div className="mx-auto flex items-center gap-2 md:justify-self-center">
                <button
                  type="button"
                  onClick={() => goToStep(activeStep - 1)}
                  disabled={activeStep === 0}
                  aria-label={ui.prevStepAria}
                  className={`pointer-events-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition active:scale-95 sm:hidden ${
                    activeStep === 0
                      ? 'cursor-not-allowed border-[#EAECF0]/70 bg-white/75 text-[#B8BEC8]'
                      : 'border-[#EAECF0] bg-white/95 text-[#00172F] shadow-[0_6px_16px_rgba(16,24,40,0.12)]'
                  }`}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-[#EAECF0] bg-white/95 px-2.5 py-1.5 shadow-[0_6px_18px_rgba(16,24,40,0.10)] sm:gap-2 sm:px-3.5 sm:py-2 sm:backdrop-blur-md">
                  {SCROLL_STEPS.map((s) => {
                    const isCurr = activeStep === s.step
                    return (
                      <button
                        key={s.step}
                        type="button"
                        onClick={() => goToStep(s.step)}
                        aria-label={`${ui.sceneLabel} ${s.step}`}
                        title={formatLocalizedStage(s.hud.stage)}
                        className="flex h-5 items-center justify-center px-0.5 sm:h-auto sm:px-0"
                      >
                        <span
                          className={`block h-1.5 rounded-full transition-all duration-300 ${
                            isCurr
                              ? 'w-5 bg-[#00C763] sm:w-6'
                              : 'w-1.5 bg-[#D5D7DA] hover:bg-[#8E95A2]'
                          }`}
                        />
                      </button>
                    )
                  })}
                  <span className="ml-1 text-[10.5px] font-medium tabular-nums text-[#535862] sm:ml-1.5 sm:text-[11px]">
                    {activeStep + 1} / {totalSteps}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => goToStep(activeStep + 1)}
                  aria-label={ui.nextStepAria}
                  className="pointer-events-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#01EA75] bg-[#01EA75] text-[#00172F] shadow-[0_6px_18px_rgba(1,234,117,0.3)] transition active:scale-95 sm:hidden"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
