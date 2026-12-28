import { useEffect, useRef, useState } from 'react'

const QUERY = '(prefers-reduced-motion: no-preference) and (min-height: 560px)'

/** Adegan terkunci hanya dipakai bila layar cukup tinggi dan pengguna tidak meminta gerak dikurangi. */
export function usePinned() {
  const [on, setOn] = useState(() => typeof window !== 'undefined' && window.matchMedia(QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const sync = () => setOn(mq.matches)
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return on
}

/*
 * Satu penjadwal per kotak scroll. Tiap frame semua posisi dibaca dulu, baru semua gaya ditulis,
 * sehingga peramban cukup menata halaman satu kali walau banyak bagian yang bergerak.
 */
const schedulers = new WeakMap()
function schedulerFor(box) {
  let s = schedulers.get(box)
  if (s) return s
  const subs = new Set()
  let raf = 0
  const run = () => {
    raf = 0
    const view = { vh: box.clientHeight, vw: box.clientWidth }
    const jobs = []
    for (const sub of subs) {
      const data = sub.read(view)
      if (data) jobs.push([sub, data])
    }
    for (const [sub, data] of jobs) sub.write?.(data)
  }
  const ask = () => {
    if (!raf) raf = requestAnimationFrame(run)
  }
  s = {
    ask,
    add(sub) {
      if (!subs.size) box.addEventListener('scroll', ask, { passive: true })
      subs.add(sub)
      const data = sub.read({ vh: box.clientHeight, vw: box.clientWidth })
      if (data) sub.write?.(data)
      return () => {
        subs.delete(sub)
        if (subs.size) return
        box.removeEventListener('scroll', ask)
        cancelAnimationFrame(raf)
        raf = 0
      }
    },
  }
  schedulers.set(box, s)
  return s
}

/** Mendaftarkan pembaca posisi scroll ke penjadwal bersama. */
export const onScrollRead = (box, read) => schedulerFor(box).add({ read })

/**
 * Memanggil `onFrame({ rect, vh, vw, m })` untuk elemen `ref` setiap kali kotak scroll bergerak atau berubah ukuran.
 * Bagian yang jauh di luar layar dilewati setelah keadaan akhirnya ditulis satu kali.
 * `measure` membaca ukuran tambahan (hasilnya `m`); `sizeRef` memberi tinggi bila `ref` hanya jangkar.
 */
export function useScrollFrame(boxRef, ref, onFrame, enabled = true, { measure, sizeRef } = {}) {
  const cb = useRef(onFrame)
  cb.current = onFrame
  const probe = useRef(measure)
  probe.current = measure
  useEffect(() => {
    const box = boxRef.current
    const el = ref.current
    if (!enabled || !box || !el) return undefined
    let parked = 0
    const sched = schedulerFor(box)
    const off = sched.add({
      read({ vh, vw }) {
        const rect = el.getBoundingClientRect()
        const bottom = sizeRef ? rect.top + sizeRef.current.offsetHeight : rect.bottom
        const side = rect.top > vh * 1.6 ? 1 : bottom < -vh * 0.6 ? -1 : 0
        if (side && side === parked) return null
        parked = side
        return { rect, vh, vw, m: probe.current?.() }
      },
      write: (data) => cb.current(data),
    })
    const ro = new ResizeObserver(() => {
      parked = 0
      sched.ask()
    })
    ro.observe(box)
    ro.observe(el)
    return () => {
      off()
      ro.disconnect()
    }
  }, [boxRef, ref, enabled])
}

export const clamp01 = (n) => Math.min(1, Math.max(0, n))
export const smooth = (n) => {
  const t = clamp01(n)
  return t * t * (3 - 2 * t)
}

/**
 * Menggerakkan satu lapisan teks: tiap [data-word] naik bergiliran, tiap [data-line] menyusul,
 * lalu seluruh lapisan terangkat saat `leave` bertambah. `drift` memberi geseran halus.
 */
export function animateLayer(el, enter, leave, drift = 0) {
  const live = enter > 0 && leave < 1
  if (el._live !== live) {
    el._live = live
    el.style.visibility = live ? 'visible' : 'hidden'
  }
  if (!live) return
  el.style.opacity = 1 - leave
  el.style.transform = `translate3d(0,${(-leave * 70 - drift * 14).toFixed(1)}px,0)`
  // Kata dan baris hanya ditulis ulang selama masih bergerak masuk
  if (el._enter === enter) return
  el._enter = enter
  const words = el.querySelectorAll('[data-word]')
  const gap = Math.min(0.12, 1.4 / Math.max(1, words.length))
  words.forEach((w, k) => {
    const e = smooth(enter * (1 + words.length * gap) - k * gap)
    w.style.transform = e < 1 ? `translateY(${(1 - e) * 125}%) rotate(${(1 - e) * 6}deg)` : ''
  })
  el.querySelectorAll('[data-line]').forEach((l, k) => {
    const e = smooth(enter * 1.9 - 0.55 - k * 0.14)
    l.style.opacity = e
    l.style.transform = `translate3d(0,${(1 - e) * 26}px,0)`
  })
}
