import React, { useEffect, useRef, useState } from 'react'

/**
 * Animates a numeric stat from 0 to `target` once visible in the viewport.
 */
export default function CountUpStat({
  target,
  prefix = '',
  suffix = '',
  duration = 1000,
  delay = 0,
}) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      return
    }

    let rafId = 0
    let delayId = 0
    let started = false

    const startAnimation = () => {
      if (started) return
      started = true
      delayId = window.setTimeout(() => {
        const startTime = performance.now()
        const tick = (now) => {
          const progress = Math.min((now - startTime) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setValue(Math.round(target * eased))
          if (progress < 1) {
            rafId = window.requestAnimationFrame(tick)
          }
        }
        rafId = window.requestAnimationFrame(tick)
      }, delay)
    }

    if (typeof IntersectionObserver === 'undefined') {
      startAnimation()
      return () => {
        window.clearTimeout(delayId)
        window.cancelAnimationFrame(rafId)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation()
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      window.clearTimeout(delayId)
      window.cancelAnimationFrame(rafId)
    }
  }, [target, duration, delay])

  return (
    <span ref={ref}>
      {prefix}
      {value}
      {suffix}
    </span>
  )
}
