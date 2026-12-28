import React, { useEffect, useRef, useState } from 'react'

export default function Reveal({
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
  className = '',
  style,
  children,
  ...rest
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
        typeof IntersectionObserver === 'undefined')
    ) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            setVisible(true)
            observer.disconnect()
            break
          }
        }
      },
      {
        root: null,
        rootMargin: '0px 0px -36px 0px',
        threshold: 0.01,
      }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const variantClass =
    variant === 'none'
      ? 'vida-reveal-none'
      : variant === 'left'
      ? 'vida-reveal-left'
      : variant === 'right'
      ? 'vida-reveal-right'
      : variant === 'scale'
      ? 'vida-reveal-scale'
      : 'vida-reveal-up'

  return (
    <Tag
      ref={ref}
      className={`vida-reveal ${variantClass} ${visible ? 'is-inview' : ''} ${className}`}
      style={{ '--rv-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
