import React from 'react'
import { Wind, Sun } from 'lucide-react'
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'
import { ChapterBadge, KineticWord, SceneBackdrop, SceneTransitionShell } from '../components/ScenePrimitives'
import { SCENES } from '../timeline'
import { THEME } from '../theme'

const MICROBES = [
  { x: 255, y: 270, r: 12 },
  { x: 345, y: 315, r: 9 },
  { x: 420, y: 255, r: 11 },
  { x: 300, y: 365, r: 10 },
  { x: 465, y: 345, r: 8 },
]

export const Scene3Ventilasi: React.FC = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  // Beat timings (local frame inside Scene 3, from = 294):
  // 10: "Pertama,"  40: "buka jendela"  70: "dan tirai setiap pagi."
  // 128: "Biarkan udara segar mengalir"  191: "lewat ventilasi silang"
  // 237: "dan sinar matahari masuk"  295: "membantu melemahkan kuman TBC."

  const cardP = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 16, stiffness: 115 } })
  const openP = spring({ frame: Math.max(0, frame - 40), fps, config: { damping: 14, stiffness: 90 } })
  const airflowP = interpolate(frame, [126, 172], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const sunP = spring({ frame: Math.max(0, frame - 235), fps, config: { damping: 16, stiffness: 85 } })
  const germFade = interpolate(frame, [265, 325], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })

  const leftShutterW = interpolate(openP, [0, 1], [116, 26])
  const rightShutterW = interpolate(openP, [0, 1], [116, 26])
  const curtainShift = interpolate(openP, [0, 1], [0, 74])

  // Continuous airflow dash offset
  const windOffset = -(frame * 9)

  return (
    <SceneTransitionShell duration={SCENES.s3Ventilasi.duration} enterFrames={12} exitFrames={12}>
      <SceneBackdrop variant="whiteGrid">
        {/* Top Bar: Chapter Indicator */}
        <div style={{ position: 'absolute', top: 54, left: 96, right: 96, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <ChapterBadge stepNum="01" title="Ventilasi & Cahaya" delay={4} />
          <div style={{ fontFamily: THEME.displayFont, fontSize: 20, fontWeight: 500, color: THEME.subtle }}>
            01 / 03
          </div>
        </div>

        {/* Main 2-Column Split */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '118px 96px 72px',
            gap: 64,
          }}
        >
          {/* Left Column: Kinetic Story Progression */}
          <div style={{ flex: '1 1 48%' }}>
            <div
              style={{
                fontFamily: THEME.displayFont,
                fontSize: 72,
                fontWeight: 600,
                lineHeight: 1.09,
                letterSpacing: '-0.03em',
                color: THEME.navy,
              }}
            >
              <div>
                <KineticWord at={38}>Buka</KineticWord>{' '}
                <KineticWord at={46} highlight="mint">
                  jendela
                </KineticWord>
              </div>
              <div style={{ marginTop: 4 }}>
                <KineticWord at={66}>&amp; tirai</KineticWord>{' '}
                <KineticWord at={78}>tiap pagi</KineticWord>
              </div>
            </div>

            {/* Two Crisp Hairline Action Highlights synced to voiceover */}
            <div style={{ marginTop: 44, display: 'flex', flexDirection: 'column', gap: 22 }}>
              {/* Action 1: Cross-Ventilation */}
              {(() => {
                const p1 = spring({ frame: Math.max(0, frame - 126), fps, config: { damping: 15, stiffness: 135 } })
                const active1 = frame >= 126 && frame < 235
                return (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 20,
                      padding: '22px 26px',
                      borderRadius: 24,
                      backgroundColor: active1 ? THEME.mintSoft : 'rgba(255,255,255,0.9)',
                      border: `1.5px solid ${active1 ? THEME.mintBorder : THEME.border}`,
                      opacity: p1,
                      transform: `translateY(${(1 - p1) * 26}px)`,
                    }}
                  >
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 16,
                        backgroundColor: THEME.white,
                        border: `1.5px solid ${THEME.mintBorder}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: THEME.mintDeep,
                        flexShrink: 0,
                      }}
                    >
                      <Wind size={26} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: THEME.displayFont,
                          fontSize: 28,
                          fontWeight: 600,
                          color: THEME.navy,
                        }}
                      >
                        Ventilasi Silang Lancar
                      </div>
                      <p style={{ margin: '4px 0 0', fontSize: 20, color: THEME.muted, lineHeight: 1.4 }}>
                        Udara segar masuk dan mendorong udara pengap keluar ruangan.
                      </p>
                    </div>
                  </div>
                )
              })()}

              {/* Action 2: Sunlight Weakens Germs */}
              {(() => {
                const p2 = spring({ frame: Math.max(0, frame - 234), fps, config: { damping: 15, stiffness: 135 } })
                const active2 = frame >= 234
                return (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 20,
                      padding: '22px 26px',
                      borderRadius: 24,
                      backgroundColor: active2 ? '#FFFBEB' : 'rgba(255,255,255,0.9)',
                      border: `1.5px solid ${active2 ? '#FDE68A' : THEME.border}`,
                      opacity: p2,
                      transform: `translateY(${(1 - p2) * 26}px)`,
                    }}
                  >
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 16,
                        backgroundColor: THEME.white,
                        border: '1.5px solid #FDE68A',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: THEME.sun,
                        flexShrink: 0,
                      }}
                    >
                      <Sun size={26} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: THEME.displayFont,
                          fontSize: 28,
                          fontWeight: 600,
                          color: THEME.navy,
                        }}
                      >
                        Sinar Matahari Langsung
                      </div>
                      <p style={{ margin: '4px 0 0', fontSize: 20, color: THEME.muted, lineHeight: 1.4 }}>
                        Cahaya alami membantu melemahkan kuman TBC di sudut ruangan.
                      </p>
                    </div>
                  </div>
                )
              })()}
            </div>
          </div>

          {/* Right Column: Live Animated Window + Cross-Ventilation + Sunlight Canvas */}
          <div
            style={{
              flex: '0 0 740px',
              height: 620,
              borderRadius: 36,
              backgroundColor: THEME.white,
              border: `1.5px solid ${THEME.mintBorder}`,
              boxShadow: '0 28px 72px rgba(16, 24, 40, 0.08)',
              position: 'relative',
              overflow: 'hidden',
              opacity: cardP,
              transform: `scale(${0.93 + cardP * 0.07})`,
            }}
          >
            {/* Sky & Interior Brightness Transition */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(155deg, rgba(236,253,243,${0.4 + openP * 0.45}) 0%, rgba(255,255,255,1) 55%, rgba(254,243,199,${
                  sunP * 0.55
                }) 100%)`,
              }}
            />

            <svg viewBox="0 0 720 600" style={{ position: 'relative', width: '100%', height: '100%' }}>
              <defs>
                <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#BAE6FD" />
                  <stop offset="100%" stopColor="#ECFDF3" />
                </linearGradient>
                <linearGradient id="sunBeamGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FDE047" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Sun Orb outside top-left of window */}
              <g opacity={sunP} transform={`scale(${0.7 + sunP * 0.3})`} style={{ transformOrigin: '260px 140px' }}>
                <circle cx="255" cy="145" r="56" fill="#FDE047" opacity="0.28" />
                <circle cx="255" cy="145" r="34" fill="#F59E0B" />
              </g>

              {/* Architectural Wall Frame & Window Opening */}
              <rect x="190" y="96" width="340" height="240" rx="20" fill="url(#skyGrad)" stroke={THEME.navy} strokeWidth="7" />

              {/* Swinging Left & Right Window Shutters */}
              <rect
                x="196"
                y="102"
                width={leftShutterW}
                height="228"
                rx="10"
                fill="#FFFFFF"
                fillOpacity="0.92"
                stroke={THEME.navy}
                strokeWidth="4"
              />
              <rect
                x={524 - rightShutterW}
                y="102"
                width={rightShutterW}
                height="228"
                rx="10"
                fill="#FFFFFF"
                fillOpacity="0.92"
                stroke={THEME.navy}
                strokeWidth="4"
              />

              {/* Curtain Rod & Drawing Drapes */}
              <line x1="150" y1="78" x2="570" y2="78" stroke={THEME.navy} strokeWidth="7" strokeLinecap="round" />
              <rect
                x={160 - curtainShift * 0.25}
                y="82"
                width={Math.max(38, 130 - curtainShift)}
                height="268"
                rx="12"
                fill="#00C763"
                fillOpacity="0.22"
                stroke="#00C763"
                strokeWidth="2.5"
              />
              <rect
                x={560 - Math.max(38, 130 - curtainShift) + curtainShift * 0.25}
                y="82"
                width={Math.max(38, 130 - curtainShift)}
                height="268"
                rx="12"
                fill="#00C763"
                fillOpacity="0.22"
                stroke="#00C763"
                strokeWidth="2.5"
              />

              {/* Diagonal Sunlight Beams streaming inside room */}
              {sunP > 0.01 && (
                <g opacity={sunP}>
                  <polygon points="215,105 390,105 630,540 330,540" fill="url(#sunBeamGrad)" />
                  <polygon points="340,105 495,105 700,480 480,540" fill="url(#sunBeamGrad)" opacity="0.65" />
                </g>
              )}

              {/* Flowing Mint-Emerald Cross-Ventilation Streamlines */}
              {airflowP > 0.01 && (
                <g opacity={airflowP}>
                  <path
                    d="M 60 210 C 200 170, 340 260, 660 215"
                    fill="none"
                    stroke={THEME.mintNeon}
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray="48 24"
                    strokeDashoffset={windOffset}
                  />
                  <path
                    d="M 90 275 C 240 235, 390 325, 650 285"
                    fill="none"
                    stroke={THEME.mint}
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    strokeDasharray="36 22"
                    strokeDashoffset={windOffset * 1.15}
                  />
                  <path
                    d="M 110 340 C 260 305, 420 385, 635 350"
                    fill="none"
                    stroke={THEME.mintDeep}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="28 20"
                    strokeDashoffset={windOffset * 0.9}
                    opacity="0.7"
                  />
                </g>
              )}

              {/* Microbes Swept Away & Weakened by Sunlight */}
              {MICROBES.map((m, idx) => {
                const windDrift = airflowP * (idx * 24 + 45)
                const scale = 0.35 + germFade * 0.65
                return (
                  <g
                    key={idx}
                    opacity={germFade * 0.88}
                    transform={`translate(${m.x + windDrift}, ${m.y + Math.sin(frame / 10 + idx) * 6}) scale(${scale})`}
                  >
                    <circle cx="0" cy="0" r={m.r * 1.7} fill={THEME.crimson} opacity="0.16" />
                    <circle cx="0" cy="0" r={m.r} fill={THEME.crimson} />
                  </g>
                )
              })}

              {/* Clean Fresh Air Sparkles appearing after Sunlight */}
              {germFade < 0.7 && (
                <g opacity={1 - germFade}>
                  {[
                    { x: 250, y: 420 },
                    { x: 380, y: 445 },
                    { x: 520, y: 400 },
                    { x: 460, y: 230 },
                  ].map((s, i) => {
                    const pulse = 0.75 + Math.sin(frame / 8 + i * 1.7) * 0.25
                    return (
                      <g key={i} transform={`translate(${s.x}, ${s.y}) scale(${pulse})`}>
                        <path
                          d="M0 -14 L3.5 -3.5 L14 0 L3.5 3.5 L0 14 L-3.5 3.5 L-14 0 L-3.5 -3.5 Z"
                          fill={THEME.mint}
                        />
                      </g>
                    )
                  })}
                </g>
              )}
            </svg>

            {/* Bottom Live Status Bar */}
            <div
              style={{
                position: 'absolute',
                left: 28,
                right: 28,
                bottom: 24,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '15px 24px',
                borderRadius: 20,
                backgroundColor: 'rgba(255,255,255,0.94)',
                border: `1.5px solid ${THEME.mintBorder}`,
              }}
            >
              <span style={{ fontFamily: THEME.displayFont, fontSize: 20, fontWeight: 600, color: THEME.navy }}>
                {frame >= 235 ? 'Cahaya Matahari & Udara Segar Aktif' : frame >= 126 ? 'Ventilasi Silang Mengalir' : 'Membuka Jendela & Tirai'}
              </span>
              <span style={{ fontFamily: THEME.displayFont, fontSize: 20, fontWeight: 700, color: THEME.mintDeep }}>
                {frame >= 285 ? 'Kuman Melemah' : frame >= 126 ? 'Udara Bersih' : 'Pagi Hari'}
              </span>
            </div>
          </div>
        </div>
      </SceneBackdrop>
    </SceneTransitionShell>
  )
}
