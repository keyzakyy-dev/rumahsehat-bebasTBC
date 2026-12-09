import React from 'react'
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { KineticWord, SceneBackdrop, SceneTransitionShell } from '../components/ScenePrimitives'
import { SCENES } from '../timeline'
import { THEME } from '../theme'

const DROPLETS = [
  { cx: 195, cy: 175, r: 9, speed: 0.08, phase: 0.2 },
  { cx: 255, cy: 145, r: 6, speed: 0.11, phase: 1.4 },
  { cx: 320, cy: 205, r: 11, speed: 0.07, phase: 2.3 },
  { cx: 390, cy: 160, r: 7, speed: 0.1, phase: 3.1 },
  { cx: 280, cy: 245, r: 8, speed: 0.09, phase: 4.0 },
  { cx: 430, cy: 230, r: 10, speed: 0.08, phase: 5.2 },
  { cx: 225, cy: 275, r: 6, speed: 0.12, phase: 0.9 },
  { cx: 365, cy: 270, r: 8, speed: 0.09, phase: 2.7 },
]

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const logoP = spring({ frame, fps, config: { damping: 16, stiffness: 130 } })
  const roomP = spring({ frame: Math.max(0, frame - 46), fps, config: { damping: 15, stiffness: 110 } })
  const alertPulse = Math.max(0, frame - 138)
  const alertP = spring({ frame: alertPulse, fps, config: { damping: 12, stiffness: 150 } })

  // Subtle ambient dim when talking about "udara pengap"
  const stuffyProgress = interpolate(frame, [62, 98], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  return (
    <SceneTransitionShell duration={SCENES.s1Hook.duration} enterFrames={0} exitFrames={12}>
      <SceneBackdrop variant="whiteGrid">
        {/* Top Brand Bar */}
        <div
          style={{
            position: 'absolute',
            top: 56,
            left: 96,
            right: 96,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: logoP,
            transform: `translateY(${(1 - logoP) * -18}px)`,
          }}
        >
          <Img
            src={staticFile('logo-navbar.png')}
            style={{ height: 64, width: 'auto', objectFit: 'contain' }}
          />
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 22px',
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.92)',
              border: `1.5px solid ${THEME.border}`,
              fontFamily: THEME.displayFont,
              fontSize: 18,
              fontWeight: 500,
              color: THEME.muted,
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: '50%',
                backgroundColor: THEME.mintNeon,
              }}
            />
            <span>Edukasi Pencegahan TBC</span>
          </div>
        </div>

        {/* Main Asymmetric 2-Column Stage */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '110px 96px 80px',
            gap: 64,
          }}
        >
          {/* Left Column: Kinetic Typography Hook */}
          <div style={{ flex: '1 1 52%', maxWidth: 880 }}>
            <div
              style={{
                fontFamily: THEME.displayFont,
                fontSize: 34,
                fontWeight: 500,
                color: THEME.mintDeep,
                marginBottom: 18,
                letterSpacing: '-0.01em',
              }}
            >
              <KineticWord at={30}>Tahukah</KineticWord>{' '}
              <KineticWord at={42}>kamu?</KineticWord>
            </div>

            <div
              style={{
                fontFamily: THEME.displayFont,
                fontSize: 84,
                fontWeight: 600,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: THEME.navy,
              }}
            >
              <div>
                <KineticWord at={62}>Udara</KineticWord>{' '}
                <KineticWord at={72} highlight="crimson">
                  pengap
                </KineticWord>
              </div>
              <div style={{ marginTop: 6 }}>
                <KineticWord at={84}>di</KineticWord>{' '}
                <KineticWord at={89}>rumah</KineticWord>{' '}
                <KineticWord at={101}>bisa</KineticWord>
              </div>
              <div style={{ marginTop: 6 }}>
                <KineticWord at={108}>mempermudah</KineticWord>
              </div>
              <div style={{ marginTop: 6 }}>
                <KineticWord at={128}>penularan</KineticWord>{' '}
                <KineticWord
                  at={142}
                  highlight="crimson"
                  style={{
                    padding: '2px 20px 6px',
                    borderRadius: 20,
                    backgroundColor: THEME.crimsonSoft,
                    border: `2px solid ${THEME.crimsonBorder}`,
                  }}
                >
                  TBC?
                </KineticWord>
              </div>
            </div>
          </div>

          {/* Right Column: Custom Animated Closed-Room Cutaway Card */}
          <div
            style={{
              flex: '0 0 680px',
              height: 540,
              borderRadius: 36,
              backgroundColor: THEME.white,
              border: `1.5px solid ${stuffyProgress > 0.5 ? THEME.crimsonBorder : THEME.border}`,
              boxShadow: '0 28px 72px rgba(16, 24, 40, 0.09)',
              overflow: 'hidden',
              position: 'relative',
              opacity: roomP,
              transform: `translateY(${(1 - roomP) * 44}px) scale(${0.92 + roomP * 0.08})`,
            }}
          >
            {/* Room Interior Tint transitioning from light to stale/dim */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(160deg, rgba(244,245,251,1) 0%, rgba(254,243,242,${
                  0.45 + stuffyProgress * 0.45
                }) 100%)`,
              }}
            />

            <svg viewBox="0 0 640 500" style={{ position: 'relative', width: '100%', height: '100%' }}>
              {/* Minimalist House Roof & Frame */}
              <path
                d="M110 155 L320 42 L530 155"
                fill="none"
                stroke={THEME.navy}
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="130"
                y="150"
                width="380"
                height="270"
                rx="18"
                fill="#F8FAFC"
                stroke={THEME.navy}
                strokeWidth="7"
              />

              {/* Dim stale interior shading */}
              <rect
                x="134"
                y="154"
                width="372"
                height="262"
                rx="14"
                fill="#00172F"
                opacity={0.05 + stuffyProgress * 0.12}
              />

              {/* Tightly Closed Window with Crossbar */}
              <g transform="translate(230, 195)">
                <rect
                  x="0"
                  y="0"
                  width="180"
                  height="135"
                  rx="12"
                  fill="#E2E8F0"
                  stroke={THEME.navy}
                  strokeWidth="6"
                />
                <line x1="90" y1="0" x2="90" y2="135" stroke={THEME.navy} strokeWidth="5" />
                <line x1="0" y1="68" x2="180" y2="68" stroke={THEME.navy} strokeWidth="5" />
                {/* Closed curtain drapes */}
                <rect x="6" y="6" width="80" height="123" rx="6" fill="#CBD5E1" opacity="0.88" />
                <rect x="94" y="6" width="80" height="123" rx="6" fill="#CBD5E1" opacity="0.88" />
              </g>

              {/* Trapped Stale Droplet Particles Floating Inside */}
              {DROPLETS.map((d, idx) => {
                const dx = Math.sin(frame * d.speed + d.phase) * 14
                const dy = Math.cos(frame * d.speed * 0.85 + d.phase) * 11
                const pop = interpolate(frame, [66 + idx * 4, 80 + idx * 4], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })
                return (
                  <g key={idx} opacity={pop * 0.92}>
                    <circle cx={d.cx + dx} cy={d.cy + dy} r={d.r * 2.1} fill={THEME.crimson} opacity="0.16" />
                    <circle cx={d.cx + dx} cy={d.cy + dy} r={d.r} fill={THEME.crimson} />
                  </g>
                )
              })}

              {/* Radar Pulse Ring when "TBC?" is spoken */}
              {frame >= 138 && (
                <g opacity={alertP}>
                  <circle
                    cx="320"
                    cy="255"
                    r={60 + ((frame - 138) % 36) * 3.8}
                    fill="none"
                    stroke={THEME.crimson}
                    strokeWidth="3"
                    opacity={Math.max(0, 0.7 - ((frame - 138) % 36) * 0.02)}
                  />
                </g>
              )}
            </svg>

            {/* Bottom Status Pill inside Visual Card */}
            <div
              style={{
                position: 'absolute',
                left: 28,
                right: 28,
                bottom: 24,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 22px',
                borderRadius: 20,
                backgroundColor: 'rgba(255,255,255,0.92)',
                border: `1.5px solid ${THEME.crimsonBorder}`,
                opacity: stuffyProgress,
                transform: `translateY(${(1 - stuffyProgress) * 16}px)`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: '50%',
                    backgroundColor: THEME.crimson,
                  }}
                />
                <span
                  style={{
                    fontFamily: THEME.displayFont,
                    fontSize: 20,
                    fontWeight: 600,
                    color: THEME.navy,
                  }}
                >
                  Ruang Tertutup &amp; Minim Ventilasi
                </span>
              </div>
              <span
                style={{
                  fontFamily: THEME.bodyFont,
                  fontSize: 17,
                  fontWeight: 600,
                  color: THEME.crimson,
                }}
              >
                Droplet Bertahan Lama
              </span>
            </div>
          </div>
        </div>
      </SceneBackdrop>
    </SceneTransitionShell>
  )
}
