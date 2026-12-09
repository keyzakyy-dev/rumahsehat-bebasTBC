import React from 'react'
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'
import { AURORA_BG, GRID_BG, THEME } from '../theme'

export const SceneBackdrop: React.FC<{
  variant?: 'whiteGrid' | 'aurora' | 'slate'
  children: React.ReactNode
}> = ({ variant = 'whiteGrid', children }) => {
  const frame = useCurrentFrame()
  const driftX = Math.sin(frame / 45) * 18
  const driftY = Math.cos(frame / 55) * 14

  const bgStyle: React.CSSProperties =
    variant === 'aurora'
      ? { background: AURORA_BG }
      : variant === 'slate'
      ? { backgroundColor: THEME.slateBg }
      : { backgroundColor: THEME.white }

  return (
    <AbsoluteFill style={{ ...bgStyle, fontFamily: THEME.bodyFont, overflow: 'hidden' }}>
      {/* Subtle 64x64 architectural grid matching website Hero */}
      <AbsoluteFill
        style={{
          ...GRID_BG,
          opacity: variant === 'aurora' ? 0.45 : variant === 'slate' ? 0.5 : 0.72,
        }}
      />

      {/* Ambient gently drifting mint aura blob */}
      <div
        style={{
          position: 'absolute',
          right: -120 + driftX,
          top: -120 + driftY,
          width: 680,
          height: 680,
          borderRadius: '50%',
          background:
            variant === 'slate'
              ? 'radial-gradient(circle, rgba(1,234,117,0.16) 0%, rgba(1,234,117,0) 70%)'
              : 'radial-gradient(circle, rgba(1,234,117,0.22) 0%, rgba(1,234,117,0) 70%)',
          filter: 'blur(24px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: -140 - driftX * 0.6,
          bottom: -160 - driftY * 0.6,
          width: 560,
          height: 560,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(0,199,99,0.12) 0%, rgba(0,199,99,0) 72%)',
          filter: 'blur(28px)',
          pointerEvents: 'none',
        }}
      />

      {children}
    </AbsoluteFill>
  )
}

export const SceneTransitionShell: React.FC<{
  duration: number
  enterFrames?: number
  exitFrames?: number
  children: React.ReactNode
}> = ({ duration, enterFrames = 14, exitFrames = 12, children }) => {
  const frame = useCurrentFrame()
  const enterOpacity =
    enterFrames > 0
      ? interpolate(frame, [0, enterFrames], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : 1
  const exitOpacity =
    exitFrames > 0
      ? interpolate(frame, [duration - exitFrames, duration], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1
  const enterY =
    enterFrames > 0
      ? interpolate(frame, [0, enterFrames], [20, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : 0
  const exitScale =
    exitFrames > 0
      ? interpolate(frame, [duration - exitFrames, duration], [1, 0.985], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(enterOpacity, exitOpacity),
        transform: `translateY(${enterY}px) scale(${exitScale})`,
      }}
    >
      {children}
    </AbsoluteFill>
  )
}

export const ChapterBadge: React.FC<{
  stepNum: string
  title: string
  delay?: number
}> = ({ stepNum, title, delay = 4 }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 16, stiffness: 150 } })

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 14,
        padding: '12px 24px',
        borderRadius: 999,
        backgroundColor: 'rgba(255,255,255,0.92)',
        border: `1.5px solid ${THEME.mintBorder}`,
        boxShadow: '0 8px 24px rgba(16, 24, 40, 0.06)',
        opacity: p,
        transform: `translateY(${(1 - p) * 14}px) scale(${0.94 + p * 0.06})`,
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          backgroundColor: THEME.mintNeon,
          boxShadow: '0 0 12px rgba(1,234,117,0.8)',
        }}
      />
      <span
        style={{
          fontFamily: THEME.displayFont,
          fontSize: 20,
          fontWeight: 600,
          letterSpacing: '0.1em',
          color: THEME.mintDeep,
          textTransform: 'uppercase',
        }}
      >
        Langkah {stepNum}
      </span>
      <span style={{ color: THEME.borderStrong, fontSize: 18 }}>·</span>
      <span
        style={{
          fontFamily: THEME.displayFont,
          fontSize: 20,
          fontWeight: 500,
          color: THEME.navy,
        }}
      >
        {title}
      </span>
    </div>
  )
}

export const KineticWord: React.FC<{
  children: React.ReactNode
  at: number
  highlight?: 'mint' | 'crimson' | 'navy'
  style?: React.CSSProperties
}> = ({ children, at, highlight, style }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const p = spring({
    frame: Math.max(0, frame - at),
    fps,
    config: { damping: 15, stiffness: 170, mass: 0.75 },
  })
  const visible = frame >= at - 1

  const color =
    highlight === 'mint'
      ? THEME.mint
      : highlight === 'crimson'
      ? THEME.crimson
      : highlight === 'navy'
      ? THEME.navy
      : undefined

  return (
    <span
      style={{
        display: 'inline-block',
        opacity: visible ? p : 0,
        transform: `translateY(${(1 - p) * 28}px) scale(${0.94 + p * 0.06})`,
        color,
        ...style,
      }}
    >
      {children}
    </span>
  )
}
