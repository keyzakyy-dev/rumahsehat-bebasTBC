import React, { useEffect, useRef } from 'react'
import { clamp01, smooth, usePinned, useScrollFrame } from '../utils/scrollScene'

/**
 * Panel yang menempel, lalu ditutup panel berikutnya sambil sedikit mengecil.
 * Panel yang lebih tinggi dari layar baru menempel setelah ujung bawahnya terlihat.
 */
export default function StackPanel({ id, scrollBoxRef, className = '', children }) {
  const anchorRef = useRef(null)
  const panelRef = useRef(null)
  const innerRef = useRef(null)
  const pinned = usePinned()

  useEffect(() => {
    const box = scrollBoxRef.current
    const panel = panelRef.current
    if (!pinned) {
      panel.style.top = ''
      innerRef.current.style.cssText = ''
      return undefined
    }
    const place = () => {
      panel.style.top = `${Math.min(0, box.clientHeight - panel.offsetHeight)}px`
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(panel)
    ro.observe(box)
    return () => ro.disconnect()
  }, [pinned, scrollBoxRef])

  useScrollFrame(
    scrollBoxRef,
    anchorRef,
    ({ rect, vh, m: h }) => {
      const inner = innerRef.current
      // Nilai diberikan langsung ke elemen yang memakainya supaya isi panel lain tidak ikut dihitung ulang
      const enter = smooth((vh - rect.top) / (vh * 0.92)).toFixed(4)
      if (inner._enter !== enter) {
        inner._enter = enter
        inner.querySelectorAll('.enter-grow, .enter-tilt').forEach((el) => el.style.setProperty('--enter', enter))
      }
      // seberapa jauh panel berikutnya sudah menutupi panel ini
      const c = clamp01((vh - (rect.top + h)) / vh)
      inner.style.transformOrigin = `50% ${h - vh * 0.6}px`
      inner.style.transform = c > 0 && c < 1 ? `translate3d(0,${-c * 90}px,0) scale(${1 - c * 0.12})` : ''
      inner.style.opacity = c > 0 ? 1 - smooth(c * 1.1) * 0.75 : ''
      if (c === 1) inner.dataset.covered = '1'
      else delete inner.dataset.covered
    },
    pinned,
    { sizeRef: panelRef, measure: () => panelRef.current.offsetHeight }
  )

  return (
    <>
      <div id={id} ref={anchorRef} />
      <div ref={panelRef} className={`${pinned ? 'sticky' : 'relative'} overflow-hidden rounded-t-[32px] sm:rounded-t-[48px] ${className}`}>
        <div ref={innerRef} data-panel="" className="flex min-h-[100dvh] flex-col justify-center pb-16 pt-[104px] sm:pb-20 sm:pt-[124px]">
          {children}
        </div>
      </div>
    </>
  )
}
