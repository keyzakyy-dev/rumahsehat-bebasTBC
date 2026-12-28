import React, { useCallback, useEffect, useRef, useState } from 'react'

/** Scrollbar halaman: alur tipis, satu kapsul mint, dan nama bagian saat disentuh kursor. */
export default function PageScrollbar({ scrollBoxRef, scrollContentRef, lenisRef, sections = [], lang = 'id' }) {
  const trackRef = useRef(null)
  const thumbRef = useRef(null)
  const drag = useRef(null)
  const ratioRef = useRef(0)
  const [marks, setMarks] = useState([])
  const [active, setActive] = useState(0)
  const [thumbH, setThumbH] = useState(60)
  const [busy, setBusy] = useState(false)
  const [pct, setPct] = useState(0)

  const paint = useCallback(() => {
    const box = scrollBoxRef?.current
    const track = trackRef.current
    // Di layar kecil scrollbar ini tidak tampil, jadi tidak perlu dihitung
    if (!box || !track?.clientHeight) return
    const max = Math.max(1, box.scrollHeight - box.clientHeight)
    const ratio = Math.min(1, Math.max(0, box.scrollTop / max))
    ratioRef.current = ratio
    const h = Math.max(44, (track.clientHeight * box.clientHeight) / box.scrollHeight)
    setThumbH(h)
    thumbRef.current.style.transform = `translateY(${ratio * (track.clientHeight - h)}px)`
    setPct(Math.round(ratio * 100))
  }, [scrollBoxRef])

  useEffect(() => {
    const box = scrollBoxRef?.current
    if (!box) return undefined
    const measure = () => {
      const max = Math.max(1, box.scrollHeight - box.clientHeight)
      const top0 = box.getBoundingClientRect().top - box.scrollTop
      setMarks(
        sections
          .map((sec, i) => {
            const el = sec.id ? box.querySelector(`#${sec.id}`) : null
            if (!el) return i === 0 ? { label: sec.label, ratio: 0 } : null
            return { label: sec.label, ratio: Math.min(1, Math.max(0, (el.getBoundingClientRect().top - top0 - 66) / max)) }
          })
          .filter(Boolean)
      )
      paint()
    }
    let raf = 0
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0
          paint()
        })
    }
    measure()
    box.addEventListener('scroll', onScroll, { passive: true })
    const ro = new ResizeObserver(measure)
    ro.observe(box)
    if (scrollContentRef?.current) ro.observe(scrollContentRef.current)
    return () => {
      box.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [scrollBoxRef, scrollContentRef, sections, paint])

  useEffect(() => {
    let at = 0
    marks.forEach((m, i) => {
      if (pct / 100 + 0.012 >= m.ratio) at = i
    })
    setActive(at)
  }, [marks, pct])

  const scrollTo = (ratio, immediate) => {
    const box = scrollBoxRef?.current
    if (!box) return
    const top = Math.min(1, Math.max(0, ratio)) * (box.scrollHeight - box.clientHeight)
    if (lenisRef?.current) lenisRef.current.scrollTo(top, immediate ? { immediate: true } : { duration: 0.85 })
    else box.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' })
  }

  const onPointerDown = (e) => {
    if (e.button !== 0) return
    e.preventDefault()
    const rect = trackRef.current.getBoundingClientRect()
    const room = rect.height - thumbH
    const thumbTop = ratioRef.current * room
    const y = e.clientY - rect.top
    const onThumb = y >= thumbTop && y <= thumbTop + thumbH
    drag.current = { offset: onThumb ? y - thumbTop : thumbH / 2, room, top: rect.top }
    e.currentTarget.setPointerCapture?.(e.pointerId)
    setBusy(true)
    if (!onThumb) scrollTo((y - thumbH / 2) / room, false)
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (d) scrollTo((e.clientY - d.top - d.offset) / d.room, true)
  }
  const endDrag = () => {
    drag.current = null
    setBusy(false)
  }
  const onKeyDown = (e) => {
    const move = { ArrowDown: 0.06, ArrowUp: -0.06, PageDown: 0.18, PageUp: -0.18 }[e.key]
    if (move === undefined && e.key !== 'Home' && e.key !== 'End') return
    e.preventDefault()
    scrollTo(e.key === 'Home' ? 0 : e.key === 'End' ? 1 : ratioRef.current + move, false)
  }

  return (
    <div className="no-print pointer-events-none fixed bottom-6 right-0 top-[92px] z-[46] hidden w-5 select-none md:block">
      <div
        ref={trackRef}
        role="scrollbar"
        tabIndex={0}
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-valuetext={marks[active]?.label}
        aria-label={lang === 'su' ? 'Posisi baca halaman' : 'Posisi gulir halaman'}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
        className={`group pointer-events-auto relative h-full w-full touch-none outline-none ${busy ? 'cursor-grabbing' : 'cursor-pointer'}`}
      >
        <span aria-hidden="true" className="absolute bottom-0 left-1/2 top-0 w-[3px] -translate-x-1/2 rounded-full bg-[#E3EFE8]" />
        <span
          ref={thumbRef}
          aria-hidden="true"
          style={{ height: thumbH }}
          className={`absolute left-0 top-0 flex w-full justify-center will-change-transform`}
        >
          <span
            className={`h-full rounded-full transition-[width,background-color] duration-200 group-hover:w-[9px] group-focus-visible:w-[9px] group-focus-visible:ring-2 group-focus-visible:ring-[#00C763]/40 ${
              busy ? 'w-[9px] bg-[#00A854]' : 'w-[5px] bg-[#00C763]'
            }`}
          />
          <span
            className={`absolute right-[22px] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#00A854] px-3 py-1 text-[13px] font-medium text-white transition-opacity duration-200 group-hover:opacity-100 ${
              busy ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {marks[active]?.label}
          </span>
        </span>
      </div>
    </div>
  )
}
