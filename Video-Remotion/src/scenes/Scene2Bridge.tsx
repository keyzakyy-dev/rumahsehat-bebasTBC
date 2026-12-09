import React from 'react'
import { Wind, ShieldCheck, Hospital } from 'lucide-react'
import { spring, useCurrentFrame, useVideoConfig } from 'remotion'
import { KineticWord, SceneBackdrop, SceneTransitionShell } from '../components/ScenePrimitives'
import { SCENES } from '../timeline'
import { THEME } from '../theme'

const PREVIEW_STEPS = [
  { num: '01', title: 'Ventilasi & Cahaya', desc: 'Buka jendela & tirai tiap pagi', Icon: Wind, delay: 72 },
  { num: '02', title: 'Etika Batuk & Bersih', desc: 'Masker, cuci tangan, bebas rokok', Icon: ShieldCheck, delay: 82 },
  { num: '03', title: 'Lawan Stigma & TOSS', desc: 'Periksa gratis ke Puskesmas', Icon: Hospital, delay: 92 },
]

export const Scene2Bridge: React.FC = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const bigNumP = spring({ frame: Math.max(0, frame - 70), fps, config: { damping: 12, stiffness: 160 } })

  return (
    <SceneTransitionShell duration={SCENES.s2Bridge.duration} enterFrames={12} exitFrames={12}>
      <SceneBackdrop variant="aurora">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '80px 104px',
            gap: 72,
          }}
        >
          {/* Left: Kinetic Statement + Giant Numeral "3" */}
          <div style={{ flex: '1 1 54%' }}>
            <div
              style={{
                fontFamily: THEME.displayFont,
                fontSize: 44,
                fontWeight: 500,
                lineHeight: 1.24,
                letterSpacing: '-0.02em',
                color: THEME.muted,
              }}
            >
              <KineticWord at={8}>Pencegahan</KineticWord>{' '}
              <KineticWord at={24}>sebenarnya</KineticWord>
              <br />
              <KineticWord at={40}>bisa dimulai</KineticWord>{' '}
              <KineticWord at={56}>dari</KineticWord>
            </div>

            <div
              style={{
                marginTop: 28,
                display: 'flex',
                alignItems: 'center',
                gap: 32,
              }}
            >
              <div
                style={{
                  width: 164,
                  height: 164,
                  borderRadius: 40,
                  backgroundColor: THEME.white,
                  border: `2px solid ${THEME.mintBorder}`,
                  boxShadow: '0 24px 56px rgba(0, 199, 99, 0.16)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: THEME.displayFont,
                  fontSize: 108,
                  fontWeight: 700,
                  color: THEME.mint,
                  opacity: bigNumP,
                  transform: `scale(${0.65 + bigNumP * 0.35}) rotate(${(1 - bigNumP) * -8}deg)`,
                }}
              >
                3
              </div>
              <div
                style={{
                  fontFamily: THEME.displayFont,
                  fontSize: 76,
                  fontWeight: 600,
                  lineHeight: 1.06,
                  letterSpacing: '-0.03em',
                  color: THEME.navy,
                }}
              >
                <div>
                  <KineticWord at={76} highlight="navy">
                    Langkah
                  </KineticWord>
                </div>
                <div>
                  <KineticWord at={86} highlight="mint">
                    Sederhana
                  </KineticWord>
                </div>
              </div>
            </div>
          </div>

          {/* Right: 3 Staggered Preview Cards */}
          <div style={{ flex: '0 0 640px', display: 'flex', flexDirection: 'column', gap: 22 }}>
            {PREVIEW_STEPS.map(({ num, title, desc, Icon, delay }) => {
              const cardP = spring({
                frame: Math.max(0, frame - delay),
                fps,
                config: { damping: 14, stiffness: 140 },
              })
              return (
                <div
                  key={num}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 24,
                    padding: '26px 32px',
                    borderRadius: 28,
                    backgroundColor: 'rgba(255,255,255,0.94)',
                    border: `1.5px solid ${THEME.border}`,
                    boxShadow: '0 18px 44px rgba(16, 24, 40, 0.06)',
                    opacity: cardP,
                    transform: `translateX(${(1 - cardP) * 70}px) scale(${0.95 + cardP * 0.05})`,
                  }}
                >
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 20,
                      backgroundColor: THEME.mintSoft,
                      border: `1.5px solid ${THEME.mintBorder}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: THEME.mintDeep,
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={30} strokeWidth={2.2} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: THEME.displayFont,
                          fontSize: 28,
                          fontWeight: 600,
                          color: THEME.navy,
                        }}
                      >
                        {title}
                      </span>
                      <span
                        style={{
                          fontFamily: THEME.displayFont,
                          fontSize: 22,
                          fontWeight: 600,
                          color: THEME.mint,
                        }}
                      >
                        {num}
                      </span>
                    </div>
                    <p
                      style={{
                        margin: '4px 0 0',
                        fontSize: 20,
                        color: THEME.muted,
                      }}
                    >
                      {desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </SceneBackdrop>
    </SceneTransitionShell>
  )
}
