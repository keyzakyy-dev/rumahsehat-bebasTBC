import React, { useEffect, useRef, useState, useCallback } from 'react'

// 41 clinical ruler ticks (every 2.5% from 0% to 100%)
const TICKS = Array.from({ length: 41 }, (_, i) => {
  const pct = (i / 40) * 100
  const isMajor = i % 4 === 0 // every 10%
  const isMid = !isMajor && i % 2 === 0 // every 5%
  const isAnchor = i === 0 || i === 20 || i === 40 // 0%, 50%, 100%
  return { i, pct, isMajor, isMid, isAnchor }
})

export default function MedicalRulerScrollbar({
  scrollBoxRef,
  scrollContentRef,
  lenisRef,
  sections = [],
  lang = 'id',
}) {
  const trackRef = useRef(null)
  const fillLayerRef = useRef(null)
  const spineFillRef = useRef(null)
  const pointerRef = useRef(null)
  const readoutPctRef = useRef(null)
  const readoutLabelRef = useRef(null)
  const hideTimerRef = useRef(null)
  const draggingRef = useRef(false)
  const progressRef = useRef(0)
  const markersRef = useRef([])

  const [hovered, setHovered] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [scrolling, setScrolling] = useState(false)
  const [markers, setMarkers] = useState([])
  const [ariaPct, setAriaPct] = useState(0)

  const computeMarkers = useCallback(() => {
    const box = scrollBoxRef?.current
    if (!box) return
    const maxScroll = Math.max(1, box.scrollHeight - box.clientHeight)
    const computed = sections
      .map((sec, idx) => {
        if (idx === 0 && !sec.id) {
          return { id: 'top', label: sec.label, ratio: 0 }
        }
        const el = sec.id ? box.querySelector(`#${sec.id}`) : null
        if (!el) {
          return idx === 0 ? { id: sec.id || 'top', label: sec.label, ratio: 0 } : null
        }
        const top = Math.max(0, el.offsetTop - 72)
        return {
          id: sec.id,
          label: sec.label,
          ratio: Math.max(0, Math.min(1, top / maxScroll)),
        }
      })
      .filter(Boolean)

    markersRef.current = computed
    setMarkers(computed)
  }, [scrollBoxRef, sections])

  const paintProgress = useCallback((ratio) => {
    const clamped = Math.max(0, Math.min(1, ratio))
    progressRef.current = clamped
    const pct = clamped * 100
    const intPct = Math.round(pct)

    if (fillLayerRef.current) {
      fillLayerRef.current.style.clipPath = `inset(0 0 ${(100 - pct).toFixed(2)}% 0)`
    }
    if (spineFillRef.current) {
      spineFillRef.current.style.height = `${pct.toFixed(2)}%`
    }
    if (pointerRef.current && trackRef.current) {
      const trackH = trackRef.current.clientHeight || 1
      const y = clamped * trackH
      pointerRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`
    }
    if (readoutPctRef.current) {
      readoutPctRef.current.textContent = `${intPct}%`
    }
    if (readoutLabelRef.current) {
      const list = markersRef.current
      let activeLabel = list[0]?.label || ''
      for (let i = 0; i < list.length; i++) {
        if (clamped + 0.015 >= list[i].ratio) {
          activeLabel = list[i].label
        }
      }
      readoutLabelRef.current.textContent = activeLabel
    }
    setAriaPct((prev) => (prev === intPct ? prev : intPct))
  }, [])

  // Sync visual ruler with container scroll (zero React re-renders during smooth scroll)
  useEffect(() => {
    const box = scrollBoxRef?.current
    if (!box) return

    let rafId = 0
    const syncNow = () => {
      const maxScroll = Math.max(1, box.scrollHeight - box.clientHeight)
      paintProgress(box.scrollTop / maxScroll)
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0
          syncNow()
        })
      }
      setScrolling(true)
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
      hideTimerRef.current = setTimeout(() => {
        setScrolling(false)
      }, 1100)
    }

    computeMarkers()
    syncNow()

    box.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', computeMarkers, { passive: true })

    let ro = null
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        computeMarkers()
        syncNow()
      })
      ro.observe(box)
      if (scrollContentRef?.current) {
        ro.observe(scrollContentRef.current)
      }
    }

    return () => {
      box.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', computeMarkers)
      if (rafId) window.cancelAnimationFrame(rafId)
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
      if (ro) ro.disconnect()
    }
  }, [scrollBoxRef, scrollContentRef, computeMarkers, paintProgress])

  const scrollToRatio = useCallback(
    (ratio, immediate = false) => {
      const box = scrollBoxRef?.current
      if (!box) return
      const clamped = Math.max(0, Math.min(1, ratio))
      const maxScroll = Math.max(0, box.scrollHeight - box.clientHeight)
      const targetTop = clamped * maxScroll
      const lenis = lenisRef?.current

      if (lenis) {
        lenis.scrollTo(targetTop, immediate ? { immediate: true } : { duration: 0.85 })
      } else {
        box.scrollTo({ top: targetTop, behavior: immediate ? 'auto' : 'smooth' })
      }
      paintProgress(clamped)
    },
    [scrollBoxRef, lenisRef, paintProgress]
  )

  const ratioFromClientY = (clientY) => {
    const track = trackRef.current
    if (!track) return 0
    const rect = track.getBoundingClientRect()
    return Math.max(0, Math.min(1, (clientY - rect.top) / Math.max(1, rect.height)))
  }

  const handlePointerDown = (e) => {
    if (e.button !== 0) return
    e.preventDefault()
    const track = trackRef.current
    if (track?.setPointerCapture) {
      try {
        track.setPointerCapture(e.pointerId)
      } catch {
        // ignore capture errors
      }
    }
    draggingRef.current = true
    setDragging(true)
    const nextRatio = ratioFromClientY(e.clientY)
    // Smooth jump on initial tap/click, then 1:1 immediate scrub while dragging
    scrollToRatio(nextRatio, false)
  }

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return
    e.preventDefault()
    scrollToRatio(ratioFromClientY(e.clientY), true)
  }

  const endDrag = (e) => {
    if (!draggingRef.current) return
    draggingRef.current = false
    setDragging(false)
    const track = trackRef.current
    if (track?.releasePointerCapture && e?.pointerId !== undefined) {
      try {
        track.releasePointerCapture(e.pointerId)
      } catch {
        // ignore release errors
      }
    }
  }

  const handleKeyDown = (e) => {
    const step = 0.08
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault()
      scrollToRatio(progressRef.current + (e.key === 'PageDown' ? 0.2 : step), false)
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault()
      scrollToRatio(progressRef.current - (e.key === 'PageUp' ? 0.2 : step), false)
    } else if (e.key === 'Home') {
      e.preventDefault()
      scrollToRatio(0, false)
    } else if (e.key === 'End') {
      e.preventDefault()
      scrollToRatio(1, false)
    }
  }

  const showReadout = hovered || dragging || scrolling

  return (
    <aside
      aria-label={lang === 'su' ? 'Panggaris gulung kasehatan' : 'Penggaris scroll kesehatan'}
      className="no-print pointer-events-none fixed right-1.5 top-[82px] bottom-[92px] z-[46] hidden select-none md:flex items-stretch lg:right-2.5"
    >
      {/* Interactive Clinical Ruler Track */}
      <div
        ref={trackRef}
        role="scrollbar"
        tabIndex={0}
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={ariaPct}
        aria-label={lang === 'su' ? 'Posisi baca halaman' : 'Posisi gulir halaman'}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => {
          setHovered(false)
          if (!draggingRef.current) setDragging(false)
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={handleKeyDown}
        className={`pointer-events-auto relative h-full w-7 rounded-full outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#00C763]/40 ${
          dragging ? 'cursor-grabbing' : 'cursor-pointer'
        }`}
      >
        {/* Subtle translucent glass rail only on hover/drag for precision feel */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-[-6px] right-0 w-6 rounded-full border transition-all duration-300 ${
            hovered || dragging
              ? 'border-[#EAECF0] bg-white/85 shadow-[0_8px_24px_rgba(16,24,40,0.08)] backdrop-blur-sm'
              : 'border-transparent bg-transparent'
          }`}
        />

        {/* Right Vertical Calibration Spine (Background + Live Emerald Fill) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[5px] top-0 bottom-0 w-[1.5px] rounded-full bg-[#EAECF0]"
        />
        <div
          ref={spineFillRef}
          aria-hidden="true"
          style={{ height: '0%' }}
          className="pointer-events-none absolute right-[5px] top-0 w-[2px] rounded-full bg-gradient-to-b from-[#01EA75] via-[#00C763] to-[#009E4F]"
        />

        {/* Base Ruler Tick Layer (Inactive Clinical Slate) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {TICKS.map((t) => (
            <span
              key={`base-${t.i}`}
              style={{ top: `${t.pct}%` }}
              className={`absolute right-[6px] -translate-y-1/2 rounded-l-full transition-opacity duration-200 ${
                t.isAnchor
                  ? 'h-[1.5px] w-[14px] bg-[#98A2B3]'
                  : t.isMajor
                  ? 'h-[1.5px] w-[11px] bg-[#C0C6D0]'
                  : t.isMid
                  ? 'h-[1px] w-[7.5px] bg-[#D5D7DA]'
                  : 'h-[1px] w-[4.5px] bg-[#E2E5EA]'
              }`}
            />
          ))}
        </div>

        {/* Active Ruler Tick Layer (Clipped by Scroll Progress -> Vibrant Health Mint/Emerald) */}
        <div
          ref={fillLayerRef}
          aria-hidden="true"
          style={{ clipPath: 'inset(0 0 100% 0)' }}
          className="pointer-events-none absolute inset-0"
        >
          {TICKS.map((t) => (
            <span
              key={`fill-${t.i}`}
              style={{ top: `${t.pct}%` }}
              className={`absolute right-[6px] -translate-y-1/2 rounded-l-full ${
                t.isAnchor
                  ? 'h-[2px] w-[14px] bg-[#009E4F]'
                  : t.isMajor
                  ? 'h-[1.5px] w-[11px] bg-[#00C763]'
                  : t.isMid
                  ? 'h-[1.5px] w-[7.5px] bg-[#34D382]'
                  : 'h-[1px] w-[4.5px] bg-[#86EFAC]'
              }`}
            />
          ))}
        </div>

        {/* Subtle Section Calibration Dots along Left Edge of Ruler */}
        {markers.map((m) => (
          <button
            key={`${m.id}-${m.label}`}
            type="button"
            tabIndex={-1}
            title={m.label}
            aria-label={m.label}
            onPointerDown={(e) => {
              e.stopPropagation()
            }}
            onClick={(e) => {
              e.stopPropagation()
              scrollToRatio(m.ratio, false)
            }}
            style={{ top: `${(m.ratio * 100).toFixed(2)}%` }}
            className={`group absolute right-[20px] -translate-y-1/2 flex h-3 w-3 items-center justify-center rounded-full transition-all duration-200 ${
              hovered || dragging ? 'opacity-100' : 'opacity-45'
            }`}
          >
            <span className="h-[4px] w-[4px] rounded-full bg-[#00172F]/45 transition-all duration-200 group-hover:scale-150 group-hover:bg-[#00C763]" />
          </button>
        ))}

        {/* Draggable Medical Gauge Pointer Needle + Floating Readout Capsule */}
        <div
          ref={pointerRef}
          style={{ transform: 'translate3d(0, 0px, 0)', willChange: 'transform' }}
          className="pointer-events-none absolute right-0 top-0"
        >
          {/* Pointer Needle + Tiny Medical Cross Emblem */}
          <div
            className={`relative -translate-y-1/2 flex items-center justify-end transition-transform duration-150 ${
              dragging ? 'scale-110' : hovered ? 'scale-105' : 'scale-100'
            }`}
          >
            {/* Clinical Medical Plus Pill Indicator */}
            <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-white bg-[#00172F] shadow-[0_4px_12px_rgba(0,23,47,0.28)]">
              <svg
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
                className="h-2.5 w-2.5 text-[#01EA75]"
              >
                <path
                  d="M6 2.2V9.8M2.2 6H9.8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            {/* Fine Calibration Needle touching the right spine */}
            <span className="h-[2px] w-[6px] rounded-r-full bg-[#00172F]" />
          </div>

          {/* Floating Clinical Readout Pill (Section Name + Live Percentage) */}
          <div
            className={`absolute right-[32px] top-0 -translate-y-1/2 flex items-center gap-2 whitespace-nowrap rounded-full border border-[#EAECF0] bg-white/95 px-2.5 py-1 shadow-[0_10px_28px_rgba(16,24,40,0.12)] backdrop-blur-md transition-all duration-200 ${
              showReadout
                ? 'translate-x-0 opacity-100'
                : 'translate-x-2 opacity-0'
            }`}
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#01EA75]" />
            <span
              ref={readoutLabelRef}
              className="text-[11px] font-medium text-[#00172F]"
            >
              {markers[0]?.label || ''}
            </span>
            <span className="h-2.5 w-px bg-[#EAECF0]" aria-hidden="true" />
            <span
              ref={readoutPctRef}
              className="font-display text-[11px] font-medium tabular-nums text-[#009E4F]"
            >
              0%
            </span>
          </div>
        </div>
      </div>
    </aside>
  )
}
