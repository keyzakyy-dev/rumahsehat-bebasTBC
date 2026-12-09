import React, { useState, useRef, useEffect, useCallback, lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import BrandLogo from './components/BrandLogo'
import EditorialAfterSection from './components/EditorialAfterSection'
import MateriTbcPage from './components/MateriTbcPage'
import { stopSpeaking } from './utils/sound'
import { getUiCopy } from './data/contentSu'

const loadScrollytellingStage = () => import('./components/ScrollytellingStage')
const ScrollytellingStage = lazy(loadScrollytellingStage)

const IDLE_TRANSITION = { active: false, direction: 'to-tour', phase: 'idle' }

function getInitialPageMode() {
  if (typeof window === 'undefined') return 'landing'
  return window.location.hash === '#materi' ? 'materi' : 'landing'
}

export default function App() {
  const [lang, setLang] = useState('id')
  const [muted, setMuted] = useState(false)
  const [pageMode, setPageMode] = useState(getInitialPageMode) // 'landing' | 'materi' | 'tour'
  const [tourEntranceActive, setTourEntranceActive] = useState(false)
  const [activeSection, setActiveSection] = useState('ringkasan')
  const [scrollRequest, setScrollRequest] = useState({ id: 'ringkasan', seq: 0 })
  const [transition, setTransition] = useState(IDLE_TRANSITION)

  const isTourMode = pageMode === 'tour'
  const isMateriMode = pageMode === 'materi'

  const timersRef = useRef([])
  const sceneReadyRef = useRef(false)
  const minHoldDoneRef = useRef(false)
  const revealStartedRef = useRef(false)

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id))
    timersRef.current = []
  }, [])

  const schedule = useCallback((fn, delay) => {
    const id = setTimeout(fn, delay)
    timersRef.current.push(id)
    return id
  }, [])

  useEffect(() => () => clearTimers(), [clearTimers])

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'su' ? 'su' : 'id'
    }
  }, [lang])

  // Sync browser Back/Forward with #materi hash
  useEffect(() => {
    const syncFromHash = () => {
      stopSpeaking()
      if (window.location.hash === '#materi') {
        setPageMode('materi')
        setTourEntranceActive(false)
      } else if (pageMode === 'materi') {
        setPageMode('landing')
        setActiveSection('ringkasan')
      }
    }
    window.addEventListener('hashchange', syncFromHash)
    window.addEventListener('popstate', syncFromHash)
    return () => {
      window.removeEventListener('hashchange', syncFromHash)
      window.removeEventListener('popstate', syncFromHash)
    }
  }, [pageMode])

  const syncUrlHash = useCallback((nextHash) => {
    if (typeof window === 'undefined') return
    const target = nextHash || ''
    if (window.location.hash !== target) {
      const url = target ? `${window.location.pathname}${window.location.search}${target}` : `${window.location.pathname}${window.location.search}`
      window.history.pushState(null, '', url)
    }
  }, [])

  const startTourReveal = useCallback(() => {
    if (revealStartedRef.current) return
    revealStartedRef.current = true
    setTourEntranceActive(true)
    setTransition((prev) => (prev.active ? { ...prev, phase: 'reveal' } : prev))
    schedule(() => {
      setTransition(IDLE_TRANSITION)
    }, 700)
  }, [schedule])

  const handleTourSceneReady = useCallback(() => {
    sceneReadyRef.current = true
    if (minHoldDoneRef.current) {
      startTourReveal()
    }
  }, [startTourReveal])

  const openTourWithTransition = useCallback(() => {
    if (isTourMode || transition.active) return
    stopSpeaking()
    syncUrlHash('')

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setPageMode('tour')
      setTourEntranceActive(true)
      return
    }

    clearTimers()
    // Preload lazy 3D chunk immediately as the transition veil starts covering
    loadScrollytellingStage()
    sceneReadyRef.current = false
    minHoldDoneRef.current = false
    revealStartedRef.current = false
    setTourEntranceActive(false)
    setTransition({ active: true, direction: 'to-tour', phase: 'entering' })

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTransition((prev) => (prev.active ? { ...prev, phase: 'cover' } : prev))
      })
    })

    // Mount 3D scene silently once twilight curtain fully covers the previous page
    schedule(() => {
      setPageMode('tour')

      schedule(() => {
        minHoldDoneRef.current = true
        if (sceneReadyRef.current) {
          startTourReveal()
        }
      }, 340)

      // Safety fallback if lazy chunk download + WebGL init takes longer on mobile networks/GPUs
      schedule(() => {
        startTourReveal()
      }, 2800)
    }, 390)
  }, [isTourMode, transition.active, clearTimers, schedule, startTourReveal, syncUrlHash])

  const openNonTourPageWithTransition = useCallback(
    (nextMode, targetSectionId = 'ringkasan') => {
      if (nextMode === 'landing' && pageMode === 'landing') {
        setActiveSection(targetSectionId)
        setScrollRequest((prev) => ({ id: targetSectionId, seq: prev.seq + 1 }))
        return
      }
      if (nextMode === 'materi' && pageMode === 'materi') {
        return
      }
      if (transition.active) return

      stopSpeaking()
      syncUrlHash(nextMode === 'materi' ? '#materi' : '')

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

      if (prefersReduced || !isTourMode) {
        setPageMode(nextMode)
        setTourEntranceActive(false)
        if (nextMode === 'landing') {
          setActiveSection(targetSectionId)
          setScrollRequest((prev) => ({ id: targetSectionId, seq: prev.seq + 1 }))
        }
        return
      }

      clearTimers()
      setTransition({ active: true, direction: 'to-landing', phase: 'entering' })

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransition((prev) => (prev.active ? { ...prev, phase: 'cover' } : prev))
        })
      })

      schedule(() => {
        setPageMode(nextMode)
        setTourEntranceActive(false)
        if (nextMode === 'landing') {
          setActiveSection(targetSectionId)
          setScrollRequest((prev) => ({ id: targetSectionId, seq: prev.seq + 1 }))
        }

        schedule(() => {
          setTransition((prev) => (prev.active ? { ...prev, phase: 'reveal' } : prev))
        }, 70)

        schedule(() => {
          setTransition(IDLE_TRANSITION)
        }, 510)
      }, 260)
    },
    [pageMode, isTourMode, transition.active, clearTimers, schedule, syncUrlHash]
  )

  const handleOpenView = (id) => {
    if (id === 'tour') {
      openTourWithTransition()
      return
    }
    if (id === 'materi') {
      openNonTourPageWithTransition('materi')
      return
    }
    openNonTourPageWithTransition('landing', id || 'ringkasan')
  }

  const isCoveringToTour =
    transition.active && transition.direction === 'to-tour' && transition.phase === 'cover'

  const ui = getUiCopy(lang)
  const navbarViewMode = isTourMode ? 'tour' : isMateriMode ? 'materi' : activeSection

  return (
    <div
      className={`h-dvh-safe flex flex-col overflow-hidden font-sans text-slate-800 ${
        isTourMode ? 'bg-[#131632]' : 'bg-white'
      }`}
    >
      <Navbar
        lang={lang}
        setLang={setLang}
        muted={muted}
        setMuted={setMuted}
        viewMode={navbarViewMode}
        onOpenView={handleOpenView}
      />
      <main
        className={`relative flex-1 overflow-hidden transition-[transform,opacity] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          !isTourMode && isCoveringToTour ? 'scale-[0.985] opacity-75' : 'scale-100 opacity-100'
        }`}
      >
        {isTourMode ? (
          /* Full-Viewport No-Scroll 3D Guided POV Tour with Floating Navigation Arrows (Lazy-loaded chunk) */
          <Suspense
            fallback={
              <div className="h-dvh-safe flex w-full flex-col items-center justify-center bg-[#131632] px-6 text-center text-white">
                <div className="h-7 w-7 animate-spin rounded-full border-2 border-white/20 border-t-[#01EA75]" />
                <p className="mt-3 text-xs font-medium text-white/80">{ui.app.loading3d}</p>
              </div>
            }
          >
            <ScrollytellingStage
              lang={lang}
              muted={muted}
              entranceActive={tourEntranceActive}
              onSceneReady={handleTourSceneReady}
              onOpenEditorial={(sec) => handleOpenView(sec || 'ringkasan')}
            />
          </Suspense>
        ) : isMateriMode ? (
          /* Dedicated Post Page: 2 Materi Teks + 2 Video Animasi Karakter */
          <MateriTbcPage lang={lang} muted={muted} onOpenView={handleOpenView} />
        ) : (
          /* Primary VIDA-Style Landing Page with automatic scroll-spy */
          <EditorialAfterSection
            lang={lang}
            muted={muted}
            scrollRequest={scrollRequest}
            onVisibleSectionChange={setActiveSection}
            onOpenTour={openTourWithTransition}
            onOpenMateri={() => handleOpenView('materi')}
          />
        )}
      </main>

      {/* Cinematic Portal Transition Overlay (Twilight Dusk Veil -> 3D Tour, Clean Light Veil -> Landing) */}
      {transition.active && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-[70] flex items-center justify-center transition-all ${
            transition.direction === 'to-tour'
              ? transition.phase === 'reveal'
                ? 'pointer-events-none scale-[1.03] opacity-0 duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
                : transition.phase === 'cover'
                ? 'scale-100 opacity-100 duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
                : 'scale-[1.015] opacity-0 duration-150'
              : transition.phase === 'reveal'
              ? 'pointer-events-none opacity-0 duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
              : transition.phase === 'cover'
              ? 'opacity-100 duration-[240ms] ease-out'
              : 'opacity-0 duration-150'
          }`}
          style={
            transition.direction === 'to-tour'
              ? {
                  backgroundColor: '#FFFFFF',
                }
              : {
                  backgroundColor: '#FFFFFF',
                }
          }
        >
          {transition.direction === 'to-tour' && (
            <div className="flex flex-col items-center px-6 text-center">
              <div className="scale-110 sm:scale-125">
                <BrandLogo variant="light" />
              </div>

              <div className="mt-7 h-[2px] w-36 overflow-hidden rounded-full bg-[#EAECF0]">
                <div className="portal-shimmer-bar h-full w-16 rounded-full bg-[#01EA75]" />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
