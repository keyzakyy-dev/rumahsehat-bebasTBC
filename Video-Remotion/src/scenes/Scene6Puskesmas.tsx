import React from 'react'
import { Hospital, Check, AlertCircle } from 'lucide-react'
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'
import { ChapterBadge, KineticWord, SceneBackdrop, SceneTransitionShell } from '../components/ScenePrimitives'
import { SCENES } from '../timeline'
import { AURORA_BG, THEME } from '../theme'

export const Scene6Puskesmas: React.FC = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  // Local frame inside Scene 6 (from = 1323):
  // 10: "Jika batuk berdahak dua minggu atau lebih,"
  // 91: "segera periksa gratis ke puskesmas terdekat."
  // 178: "Dengan berobat teratur, TBC bisa sembuh total."

  const metricP = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 135 } })
  const clinicP = spring({ frame: Math.max(0, frame - 88), fps, config: { damping: 14, stiffness: 130 } })
  const recoveryP = spring({ frame: Math.max(0, frame - 176), fps, config: { damping: 14, stiffness: 125 } })

  const ringProgress = interpolate(frame, [186, 250], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const ringR = 54
  const ringC = 2 * Math.PI * ringR
  const ringOffset = ringC * (1 - ringProgress)
  const pctNum = Math.round(ringProgress * 100)

  return (
    <SceneTransitionShell duration={SCENES.s6Puskesmas.duration} enterFrames={12} exitFrames={12}>
      <SceneBackdrop variant="slate">
        {/* Top Bar */}
        <div style={{ position: 'absolute', top: 54, left: 96, right: 96, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <ChapterBadge stepNum="03" title="TOSS TBC · Puskesmas" delay={4} />
          <div style={{ fontFamily: THEME.displayFont, fontSize: 20, fontWeight: 500, color: THEME.subtle }}>
            03 / 03
          </div>
        </div>

        {/* Main 2-Row / Split Showcase */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '116px 96px 64px',
            gap: 32,
          }}
        >
          {/* Top Row: Two Big Stat & Clinic Cards */}
          <div style={{ display: 'flex', gap: 32 }}>
            {/* Card A: Batuk Berdahak >= 2 Minggu */}
            <div
              style={{
                flex: '1 1 50%',
                borderRadius: 34,
                backgroundColor: THEME.white,
                border: `1.5px solid ${THEME.crimsonBorder}`,
                boxShadow: '0 22px 56px rgba(16, 24, 40, 0.06)',
                padding: '40px 44px',
                opacity: metricP,
                transform: `translateY(${(1 - metricP) * 32}px)`,
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 18px',
                  borderRadius: 999,
                  backgroundColor: THEME.crimsonSoft,
                  color: THEME.crimson,
                  fontFamily: THEME.displayFont,
                  fontSize: 18,
                  fontWeight: 600,
                }}
              >
                <AlertCircle size={20} />
                Gejala Utama TBC
              </div>

              <div
                style={{
                  marginTop: 22,
                  fontFamily: THEME.displayFont,
                  fontSize: 88,
                  fontWeight: 700,
                  lineHeight: 1.0,
                  letterSpacing: '-0.03em',
                  color: THEME.navy,
                }}
              >
                <KineticWord at={28} highlight="crimson">
                  ≥ 2 Minggu
                </KineticWord>
              </div>

              <p style={{ margin: '16px 0 0', fontSize: 24, color: THEME.muted, lineHeight: 1.45 }}>
                Jika mengalami <strong style={{ color: THEME.navy }}>batuk berdahak</strong> selama dua minggu atau lebih.
              </p>
            </div>

            {/* Card B: Periksa Gratis ke Puskesmas */}
            <div
              style={{
                flex: '1 1 50%',
                borderRadius: 34,
                background: AURORA_BG,
                border: `1.5px solid ${THEME.mintBorder}`,
                boxShadow: '0 22px 56px rgba(0, 199, 99, 0.08)',
                padding: '40px 44px',
                opacity: clinicP,
                transform: `translateY(${(1 - clinicP) * 32}px)`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 20,
                    backgroundColor: THEME.white,
                    border: `1.5px solid ${THEME.mintBorder}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: THEME.mintDeep,
                  }}
                >
                  <Hospital size={34} strokeWidth={2.2} />
                </div>
                <span
                  style={{
                    padding: '10px 22px',
                    borderRadius: 999,
                    backgroundColor: THEME.white,
                    border: `1.5px solid ${THEME.mintBorder}`,
                    fontFamily: THEME.displayFont,
                    fontSize: 22,
                    fontWeight: 700,
                    color: THEME.mintDeep,
                  }}
                >
                  100% GRATIS
                </span>
              </div>

              <div
                style={{
                  marginTop: 24,
                  fontFamily: THEME.displayFont,
                  fontSize: 52,
                  fontWeight: 600,
                  lineHeight: 1.12,
                  letterSpacing: '-0.025em',
                  color: THEME.navy,
                }}
              >
                <KineticWord at={104}>Segera periksa ke</KineticWord>
                <br />
                <KineticWord at={124} highlight="mint">
                  Puskesmas terdekat
                </KineticWord>
              </div>
            </div>
          </div>

          {/* Bottom Full-Width Recovery Card: TBC Bisa Sembuh Total */}
          <div
            style={{
              borderRadius: 34,
              backgroundColor: THEME.white,
              border: `1.5px solid ${frame >= 186 ? THEME.mint : THEME.border}`,
              boxShadow: '0 24px 60px rgba(16, 24, 40, 0.07)',
              padding: '32px 48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 40,
              opacity: recoveryP,
              transform: `translateY(${(1 - recoveryP) * 34}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
              {/* Animated SVG Recovery Ring */}
              <div style={{ position: 'relative', width: 132, height: 132, flexShrink: 0 }}>
                <svg viewBox="0 0 132 132" width="132" height="132" style={{ transform: 'rotate(-90deg)' }}>
                  <circle cx="66" cy="66" r={ringR} fill="none" stroke={THEME.border} strokeWidth="10" />
                  <circle
                    cx="66"
                    cy="66"
                    r={ringR}
                    fill="none"
                    stroke={THEME.mint}
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={ringC}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: THEME.displayFont,
                    fontSize: 30,
                    fontWeight: 700,
                    color: THEME.navy,
                  }}
                >
                  {pctNum}%
                </div>
              </div>

              <div>
                <div style={{ fontFamily: THEME.displayFont, fontSize: 24, fontWeight: 500, color: THEME.muted }}>
                  Dengan berobat secara teratur
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: THEME.displayFont,
                    fontSize: 54,
                    fontWeight: 600,
                    letterSpacing: '-0.025em',
                    color: THEME.navy,
                  }}
                >
                  TBC bisa <span style={{ color: THEME.mint }}>sembuh total</span>
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                padding: '16px 28px',
                borderRadius: 999,
                backgroundColor: THEME.mintSoft,
                border: `1.5px solid ${THEME.mintBorder}`,
                fontFamily: THEME.displayFont,
                fontSize: 22,
                fontWeight: 600,
                color: THEME.mintDeep,
                opacity: interpolate(ringProgress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
                transform: `scale(${0.9 + ringProgress * 0.1})`,
              }}
            >
              <Check size={24} strokeWidth={3} />
              <span>TOSS TBC</span>
            </div>
          </div>
        </div>
      </SceneBackdrop>
    </SceneTransitionShell>
  )
}
