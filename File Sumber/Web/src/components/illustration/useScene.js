import { useEffect, useRef, useState } from 'react'

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/**
 * Jam untuk ilustrasi SVG. Gerak santai digambar 12 kali per detik seperti animasi kartun;
 * hanya saat keadaan berubah (jendela dibuka, dll.) lajunya naik. Berhenti saat tidak terlihat.
 * `targets` berisi angka 0..1, nilai kembalinya bergerak halus menuju angka itu.
 */
export default function useScene(ref, targets = {}, drive = null) {
  const own = useRef(targets)
  own.current = targets
  // `drive`: ref berisi target yang diubah langsung oleh scroll, tanpa render ulang induknya
  const goal = drive || own
  const [state, setState] = useState(() => ({ f: 40, v: targets }))
  const key = JSON.stringify(targets)

  useEffect(() => {
    if (reduced()) setState({ f: 40, v: goal.current })
  }, [key])

  useEffect(() => {
    if (reduced() || !ref.current) return undefined
    let raf = 0
    let last = 0
    let f = 40
    let v = goal.current
    const cover = ref.current.closest('[data-panel]')
    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      if (now - last < 30) return
      // Sudah tertutup penuh oleh panel berikutnya: tidak perlu digambar
      if (cover?.dataset.covered) return
      const moving = Object.keys(goal.current).some((k) => v[k] !== goal.current[k])
      if (now - last < (moving ? 30 : 82)) return
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      f += dt * 30
      if (moving) {
        const next = {}
        for (const k of Object.keys(goal.current)) {
          const to = goal.current[k]
          const from = v[k] ?? to
          const d = (to - from) * (1 - Math.exp(-dt * (drive ? 10 : 4.2)))
          next[k] = Math.abs(to - from) < 0.004 ? to : from + d
        }
        v = next
      }
      setState({ f, v })
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting) raf = requestAnimationFrame(tick)
    })
    io.observe(ref.current)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [ref, drive, goal])

  return state
}
