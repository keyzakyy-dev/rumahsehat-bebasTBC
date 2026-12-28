import React from 'react'
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { KineticWord, SceneBackdrop, SceneTransitionShell } from '../components/ScenePrimitives'
import { SCENES } from '../timeline'
import { THEME } from '../theme'

export const Scene7Closing: React.FC = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  // Local frame inside Scene 7 (from = 1602, duration = 138 -> global 1602..1740):
  // 9: "Rumah sehat,"  37: "keluarga bebas TBC."
  // No fade to black at end! Holds alive cleanly on frame 1739.

  const lockupP = spring({ frame: Math.max(0, frame - 54), fps, config: { damping: 16, stiffness: 120 } })
  const footerP = spring({ frame: Math.max(0, frame - 74), fps, config: { damping: 16, stiffness: 110 } })

  return (
    <SceneTransitionShell duration={SCENES.s7Closing.duration} enterFrames={12} exitFrames={0}>
      <SceneBackdrop variant="aurora">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '80px 120px',
          }}
        >
          {/* Main Closing Hero Typography matching Website Hero */}
          <div
            style={{
              fontFamily: THEME.displayFont,
              fontSize: 96,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: '-0.032em',
              color: THEME.navy,
            }}
          >
            <div>
              <KineticWord at={8}>Rumah</KineticWord>{' '}
              <KineticWord at={17} highlight="mint">
                sehat,
              </KineticWord>
            </div>
            <div style={{ marginTop: 8 }}>
              <KineticWord at={34}>keluarga</KineticWord>{' '}
              <KineticWord at={52} highlight="mint">
                bebas TBC.
              </KineticWord>
            </div>
          </div>

          {/* Elevated Crisp White Brand Lockup Pill */}
          <div
            style={{
              marginTop: 54,
              padding: '22px 46px',
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.95)',
              border: `1.5px solid ${THEME.mintBorder}`,
              boxShadow: '0 24px 60px rgba(16, 24, 40, 0.08)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 24,
              opacity: lockupP,
              transform: `translateY(${(1 - lockupP) * 28}px) scale(${0.94 + lockupP * 0.06})`,
            }}
          >
            <Img
              src={staticFile('logo-navbar.png')}
              style={{ height: 68, width: 'auto', objectFit: 'contain' }}
            />
          </div>

          {/* Clean Academic & Campaign Credit */}
          <div
            style={{
              marginTop: 34,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 16,
              fontFamily: THEME.bodyFont,
              fontSize: 22,
              fontWeight: 500,
              color: THEME.muted,
              opacity: footerP,
              transform: `translateY(${(1 - footerP) * 14}px)`,
            }}
          >
            <span>Institut Teknologi Garut</span>
            <span style={{ color: THEME.mint }}>·</span>
            <span>Proyek A2 Sistem Multimedia</span>
            <span style={{ color: THEME.mint }}>·</span>
            <span style={{ color: THEME.mintDeep, fontWeight: 600 }}>TOSS TBC Indonesia</span>
          </div>
        </div>
      </SceneBackdrop>
    </SceneTransitionShell>
  )
}
