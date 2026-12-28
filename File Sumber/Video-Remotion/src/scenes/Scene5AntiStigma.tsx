import React from 'react'
import { Heart, XCircle, CheckCircle2, Handshake } from 'lucide-react'
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'
import { ChapterBadge, KineticWord, SceneBackdrop, SceneTransitionShell } from '../components/ScenePrimitives'
import { SCENES } from '../timeline'
import { AURORA_BG, THEME } from '../theme'

export const Scene5AntiStigma: React.FC = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  // Local frame inside Scene 5 (from = 1065):
  // 8: "Ketiga,"  38: "kenali gejalanya dan dukung tanpa stigma."
  // 143: "TBC bukan kutukan"  199: "dan tidak menular lewat jabat tangan."

  const cardP = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 15, stiffness: 125 } })
  const mythP = spring({ frame: Math.max(0, frame - 140), fps, config: { damping: 14, stiffness: 145 } })
  const strikeW = interpolate(frame, [152, 174], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const safeP = spring({ frame: Math.max(0, frame - 196), fps, config: { damping: 14, stiffness: 145 } })
  const heartPulse = 1 + Math.sin(frame / 10) * 0.06

  return (
    <SceneTransitionShell duration={SCENES.s5Stigma.duration} enterFrames={12} exitFrames={12}>
      <SceneBackdrop variant="whiteGrid">
        {/* Top Bar */}
        <div style={{ position: 'absolute', top: 54, left: 96, right: 96, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <ChapterBadge stepNum="03" title="Kenali Gejala & Lawan Stigma" delay={4} />
          <div style={{ fontFamily: THEME.displayFont, fontSize: 20, fontWeight: 500, color: THEME.subtle }}>
            03 / 03
          </div>
        </div>

        {/* Main Asymmetric Layout */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '120px 96px 76px',
            gap: 64,
          }}
        >
          {/* Left Column: Empathy Headline + Heart Emblem */}
          <div style={{ flex: '1 1 46%' }}>
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: 24,
                backgroundColor: THEME.mintSoft,
                border: `1.5px solid ${THEME.mintBorder}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: THEME.mintDeep,
                marginBottom: 28,
                transform: `scale(${heartPulse})`,
              }}
            >
              <Heart size={40} fill={THEME.mintNeon} color={THEME.mintDeep} strokeWidth={2} />
            </div>

            <div
              style={{
                fontFamily: THEME.displayFont,
                fontSize: 70,
                fontWeight: 600,
                lineHeight: 1.09,
                letterSpacing: '-0.03em',
                color: THEME.navy,
              }}
            >
              <div>
                <KineticWord at={34}>Kenali gejala</KineticWord>
              </div>
              <div style={{ marginTop: 4 }}>
                <KineticWord at={70}>&amp; dukung</KineticWord>
              </div>
              <div style={{ marginTop: 4 }}>
                <KineticWord at={84} highlight="mint">
                  tanpa stigma
                </KineticWord>
              </div>
            </div>

            <p
              style={{
                marginTop: 28,
                fontSize: 24,
                lineHeight: 1.5,
                color: THEME.muted,
                maxWidth: 580,
                opacity: cardP,
                transform: `translateY(${(1 - cardP) * 18}px)`,
              }}
            >
              Dukungan keluarga dan lingkungan sekitar membantu proses penyembuhan berjalan lebih tenang.
            </p>
          </div>

          {/* Right Column: Website-Style Aurora Mitos vs Fakta Card */}
          <div
            style={{
              flex: '0 0 740px',
              borderRadius: 36,
              background: AURORA_BG,
              border: `1.5px solid ${THEME.border}`,
              boxShadow: '0 28px 72px rgba(16, 24, 40, 0.08)',
              padding: '44px 46px',
              display: 'flex',
              flexDirection: 'column',
              gap: 28,
              opacity: cardP,
              transform: `translateY(${(1 - cardP) * 34}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: THEME.displayFont, fontSize: 28, fontWeight: 600, color: THEME.navy }}>
                Luruskan Anggapan TBC
              </span>
              <span
                style={{
                  fontFamily: THEME.displayFont,
                  fontSize: 18,
                  fontWeight: 600,
                  color: THEME.mintDeep,
                }}
              >
                Mitos vs Fakta
              </span>
            </div>

            {/* Row 1: TBC Bukan Kutukan */}
            <div
              style={{
                padding: '28px 30px',
                borderRadius: 26,
                backgroundColor: 'rgba(255,255,255,0.92)',
                border: `1.5px solid ${frame >= 140 ? THEME.crimsonBorder : THEME.border}`,
                opacity: mythP,
                transform: `translateX(${(1 - mythP) * 48}px)`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontFamily: THEME.displayFont,
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    color: THEME.crimson,
                  }}
                >
                  <XCircle size={20} />
                  MITOS
                </span>
                <span style={{ fontSize: 18, fontWeight: 500, color: THEME.muted }}>Bukan keturunan</span>
              </div>

              <div style={{ position: 'relative', display: 'inline-block' }}>
                <span
                  style={{
                    fontFamily: THEME.displayFont,
                    fontSize: 34,
                    fontWeight: 600,
                    color: strikeW > 50 ? THEME.subtle : THEME.navy,
                  }}
                >
                  “TBC akibat kutukan”
                </span>
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '52%',
                    height: 4,
                    width: `${strikeW}%`,
                    backgroundColor: THEME.crimson,
                    borderRadius: 4,
                  }}
                />
              </div>

              <p style={{ margin: '12px 0 0', fontSize: 20, color: THEME.navy, fontWeight: 500 }}>
                Fakta: TBC disebabkan bakteri dan dapat disembuhkan.
              </p>
            </div>

            {/* Row 2: Tidak Menular Lewat Jabat Tangan */}
            <div
              style={{
                padding: '28px 30px',
                borderRadius: 26,
                backgroundColor: 'rgba(255,255,255,0.94)',
                border: `1.5px solid ${frame >= 196 ? THEME.mintBorder : THEME.border}`,
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                opacity: safeP,
                transform: `translateX(${(1 - safeP) * 48}px)`,
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 22,
                  backgroundColor: THEME.mintSoft,
                  border: `1.5px solid ${THEME.mintBorder}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: THEME.mintDeep,
                  flexShrink: 0,
                }}
              >
                <Handshake size={36} strokeWidth={2.1} />
              </div>
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontFamily: THEME.displayFont,
                    fontSize: 17,
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    color: THEME.mintDeep,
                  }}
                >
                  <CheckCircle2 size={19} />
                  AMAN BERSAMA
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: THEME.displayFont,
                    fontSize: 30,
                    fontWeight: 600,
                    color: THEME.navy,
                    lineHeight: 1.2,
                  }}
                >
                  Tidak menular lewat jabat tangan
                </div>
              </div>
            </div>
          </div>
        </div>
      </SceneBackdrop>
    </SceneTransitionShell>
  )
}
