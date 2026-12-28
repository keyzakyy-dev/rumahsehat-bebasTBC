import React from 'react'
import { ShieldCheck, Droplets, CigaretteOff, Check } from 'lucide-react'
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'
import { ChapterBadge, KineticWord, SceneBackdrop, SceneTransitionShell } from '../components/ScenePrimitives'
import { SCENES } from '../timeline'
import { THEME } from '../theme'

export const Scene4EtikaBatuk: React.FC = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  // Local frame inside Scene 4 (from = 642):
  // 10: "Kedua,"  37: "terapkan etika batuk yang benar."
  // 103: "Tutup mulut dengan lengan atas atau tisu saat batuk dan bersin."
  // 228: "Pakai masker saat bergejala,"  292: "lalu cuci tangan."
  // 344: "Jaga juga rumah tetap bebas asap rokok."

  const shieldP = spring({ frame: Math.max(0, frame - 102), fps, config: { damping: 14, stiffness: 130 } })
  const maskP = spring({ frame: Math.max(0, frame - 226), fps, config: { damping: 14, stiffness: 140 } })
  const washP = spring({ frame: Math.max(0, frame - 290), fps, config: { damping: 14, stiffness: 140 } })
  const smokeP = spring({ frame: Math.max(0, frame - 342), fps, config: { damping: 14, stiffness: 135 } })

  // Droplets moving right and getting stopped by shield
  const dropletCycle = (frame * 3.2) % 130

  return (
    <SceneTransitionShell duration={SCENES.s4Etika.duration} enterFrames={12} exitFrames={12}>
      <SceneBackdrop variant="slate">
        {/* Top Bar */}
        <div style={{ position: 'absolute', top: 54, left: 96, right: 96, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <ChapterBadge stepNum="02" title="Etika Batuk & Kebersihan" delay={4} />
          <div style={{ fontFamily: THEME.displayFont, fontSize: 20, fontWeight: 500, color: THEME.subtle }}>
            02 / 03
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '124px 96px 76px',
            gap: 56,
          }}
        >
          {/* Left Column: Kinetic Headline + Live Visual Shield Diagram */}
          <div style={{ flex: '1 1 48%', display: 'flex', flexDirection: 'column', gap: 32 }}>
            <div
              style={{
                fontFamily: THEME.displayFont,
                fontSize: 68,
                fontWeight: 600,
                lineHeight: 1.09,
                letterSpacing: '-0.03em',
                color: THEME.navy,
              }}
            >
              <div>
                <KineticWord at={34}>Terapkan</KineticWord>{' '}
                <KineticWord at={48} highlight="mint">
                  etika batuk
                </KineticWord>
              </div>
              <div style={{ marginTop: 4 }}>
                <KineticWord at={64}>yang benar</KineticWord>
              </div>
            </div>

            {/* Animated Droplet Barrier Showcase Card */}
            <div
              style={{
                borderRadius: 32,
                backgroundColor: THEME.white,
                border: `1.5px solid ${frame >= 102 && frame < 226 ? THEME.mintBorder : THEME.border}`,
                boxShadow: '0 20px 56px rgba(16, 24, 40, 0.06)',
                padding: '28px 32px',
                opacity: shieldP,
                transform: `translateY(${(1 - shieldP) * 32}px)`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                <span style={{ fontFamily: THEME.displayFont, fontSize: 24, fontWeight: 600, color: THEME.navy }}>
                  Tutup dengan Lengan Atas / Tisu
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '6px 16px',
                    borderRadius: 999,
                    backgroundColor: THEME.mintSoft,
                    color: THEME.mintDeep,
                    fontSize: 16,
                    fontWeight: 600,
                  }}
                >
                  <ShieldCheck size={18} />
                  Droplet Tertahan
                </span>
              </div>

              <svg viewBox="0 0 640 165" style={{ width: '100%', height: 150 }}>
                {/* Person source icon on left */}
                <circle cx="62" cy="56" r="24" fill={THEME.slateBg} stroke={THEME.navy} strokeWidth="4" />
                <path d="M26 142 C28 104 42 90 62 90 C82 90 96 104 98 142" fill={THEME.slateBg} stroke={THEME.navy} strokeWidth="4" strokeLinecap="round" />

                {/* Stopped Orange Droplet Stream */}
                {[0, 1, 2, 3, 4].map((i) => {
                  const x = 112 + ((dropletCycle + i * 28) % 135)
                  const spreadY = 74 + (i - 2) * 14 * ((x - 112) / 135)
                  const fadeNearWall = interpolate(x, [215, 246], [1, 0], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  })
                  return (
                    <circle
                      key={i}
                      cx={x}
                      cy={spreadY}
                      r={6.5}
                      fill="#F97316"
                      opacity={fadeNearWall}
                    />
                  )
                })}

                {/* Glowing Emerald Protective Barrier Arc */}
                <path
                  d="M262 24 C290 54, 290 112, 262 142"
                  fill="none"
                  stroke={THEME.mintNeon}
                  strokeWidth="12"
                  strokeLinecap="round"
                  opacity="0.35"
                />
                <path
                  d="M262 24 C290 54, 290 112, 262 142"
                  fill="none"
                  stroke={THEME.mint}
                  strokeWidth="6"
                  strokeLinecap="round"
                />

                {/* Clean Protected Air Zone on Right */}
                <rect x="296" y="24" width="336" height="118" rx="22" fill={THEME.mintSoft} stroke={THEME.mintBorder} strokeWidth="2" />
                <text
                  x="464"
                  y="74"
                  textAnchor="middle"
                  fill={THEME.navy}
                  fontSize="22"
                  fontWeight="600"
                  style={{ fontFamily: THEME.displayFont }}
                >
                  Udara Sekitar Tetap Aman
                </text>
                <text
                  x="464"
                  y="106"
                  textAnchor="middle"
                  fill={THEME.mintDeep}
                  fontSize="15.5"
                  fontWeight="500"
                  style={{ fontFamily: THEME.bodyFont }}
                >
                  Lawan bicara terlindungi dari percikan
                </text>
              </svg>
            </div>
          </div>

          {/* Right Column: 3 Sequential Habit Cards (Masker, Cuci Tangan, Bebas Asap Rokok) */}
          <div style={{ flex: '0 0 700px', display: 'flex', flexDirection: 'column', gap: 22 }}>
            {/* Card 1: Pakai Masker */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                padding: '28px 32px',
                borderRadius: 28,
                backgroundColor: THEME.white,
                border: `1.5px solid ${frame >= 226 && frame < 290 ? THEME.mint : THEME.border}`,
                boxShadow: frame >= 226 && frame < 290 ? '0 20px 48px rgba(0,199,99,0.14)' : '0 14px 36px rgba(16,24,40,0.05)',
                opacity: maskP,
                transform: `translateX(${(1 - maskP) * 64}px)`,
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
                  flexShrink: 0,
                }}
              >
                {/* Crisp Medical Mask SVG */}
                <svg viewBox="0 0 48 48" width="38" height="38" fill="none">
                  <rect x="10" y="14" width="28" height="20" rx="6" fill={THEME.white} stroke={THEME.mintDeep} strokeWidth="3" />
                  <path d="M10 19 C5 19 4 29 10 29" stroke={THEME.mintDeep} strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M38 19 C43 19 44 29 38 29" stroke={THEME.mintDeep} strokeWidth="2.8" strokeLinecap="round" />
                  <line x1="16" y1="21" x2="32" y2="21" stroke={THEME.mint} strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="16" y1="27" x2="32" y2="27" stroke={THEME.mint} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: THEME.displayFont, fontSize: 30, fontWeight: 600, color: THEME.navy }}>
                  Pakai Masker Saat Bergejala
                </div>
                <p style={{ margin: '4px 0 0', fontSize: 20, color: THEME.muted }}>
                  Mencegah percikan menyebar saat batuk atau flu di rumah.
                </p>
              </div>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  backgroundColor: THEME.mintNeon,
                  color: THEME.navy,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Check size={22} strokeWidth={3} />
              </div>
            </div>

            {/* Card 2: Cuci Tangan */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                padding: '28px 32px',
                borderRadius: 28,
                backgroundColor: THEME.white,
                border: `1.5px solid ${frame >= 290 && frame < 342 ? THEME.mint : THEME.border}`,
                boxShadow: frame >= 290 && frame < 342 ? '0 20px 48px rgba(0,199,99,0.14)' : '0 14px 36px rgba(16,24,40,0.05)',
                opacity: washP,
                transform: `translateX(${(1 - washP) * 64}px)`,
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 22,
                  backgroundColor: '#EFF6FF',
                  border: '1.5px solid #BFDBFE',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#2563EB',
                  flexShrink: 0,
                }}
              >
                <Droplets size={34} strokeWidth={2.2} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: THEME.displayFont, fontSize: 30, fontWeight: 600, color: THEME.navy }}>
                  Cuci Tangan dengan Sabun
                </div>
                <p style={{ margin: '4px 0 0', fontSize: 20, color: THEME.muted }}>
                  Bersihkan tangan setelah batuk, bersin, atau membuang tisu.
                </p>
              </div>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  backgroundColor: THEME.mintNeon,
                  color: THEME.navy,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Check size={22} strokeWidth={3} />
              </div>
            </div>

            {/* Card 3: Bebas Asap Rokok */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                padding: '28px 32px',
                borderRadius: 28,
                backgroundColor: frame >= 342 ? THEME.crimsonSoft : THEME.white,
                border: `1.5px solid ${frame >= 342 ? THEME.crimsonBorder : THEME.border}`,
                boxShadow: frame >= 342 ? '0 20px 48px rgba(217,45,32,0.12)' : '0 14px 36px rgba(16,24,40,0.05)',
                opacity: smokeP,
                transform: `translateX(${(1 - smokeP) * 64}px)`,
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 22,
                  backgroundColor: THEME.white,
                  border: `1.5px solid ${THEME.crimsonBorder}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: THEME.crimson,
                  flexShrink: 0,
                }}
              >
                <CigaretteOff size={34} strokeWidth={2.2} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: THEME.displayFont, fontSize: 30, fontWeight: 600, color: THEME.navy }}>
                  Rumah Bebas Asap Rokok
                </div>
                <p style={{ margin: '4px 0 0', fontSize: 20, color: THEME.muted }}>
                  Menjaga daya tahan paru-paru seluruh anggota keluarga.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SceneBackdrop>
    </SceneTransitionShell>
  )
}
