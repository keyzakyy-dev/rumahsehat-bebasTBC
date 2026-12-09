import React from 'react'
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion'
import '@fontsource/outfit/400.css'
import '@fontsource/outfit/500.css'
import '@fontsource/outfit/600.css'
import '@fontsource/outfit/700.css'
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/500.css'
import '@fontsource/dm-sans/600.css'
import '@fontsource/dm-sans/700.css'
import { SCENES, TOTAL_FRAMES } from './timeline'
import { THEME } from './theme'
import { Scene1Hook } from './scenes/Scene1Hook'
import { Scene2Bridge } from './scenes/Scene2Bridge'
import { Scene3Ventilasi } from './scenes/Scene3Ventilasi'
import { Scene4EtikaBatuk } from './scenes/Scene4EtikaBatuk'
import { Scene5AntiStigma } from './scenes/Scene5AntiStigma'
import { Scene6Puskesmas } from './scenes/Scene6Puskesmas'
import { Scene7Closing } from './scenes/Scene7Closing'

export const RumahSehatVideo: React.FC = () => {
  const frame = useCurrentFrame()
  const progressPct = Math.min(100, (frame / (TOTAL_FRAMES - 1)) * 100)

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.white }}>
      <Sequence from={SCENES.s1Hook.from} durationInFrames={SCENES.s1Hook.duration}>
        <Scene1Hook />
      </Sequence>

      <Sequence from={SCENES.s2Bridge.from} durationInFrames={SCENES.s2Bridge.duration}>
        <Scene2Bridge />
      </Sequence>

      <Sequence from={SCENES.s3Ventilasi.from} durationInFrames={SCENES.s3Ventilasi.duration}>
        <Scene3Ventilasi />
      </Sequence>

      <Sequence from={SCENES.s4Etika.from} durationInFrames={SCENES.s4Etika.duration}>
        <Scene4EtikaBatuk />
      </Sequence>

      <Sequence from={SCENES.s5Stigma.from} durationInFrames={SCENES.s5Stigma.duration}>
        <Scene5AntiStigma />
      </Sequence>

      <Sequence from={SCENES.s6Puskesmas.from} durationInFrames={SCENES.s6Puskesmas.duration}>
        <Scene6Puskesmas />
      </Sequence>

      <Sequence from={SCENES.s7Closing.from} durationInFrames={SCENES.s7Closing.duration}>
        <Scene7Closing />
      </Sequence>

      {/* Ultra-slim continuous bottom emerald progress line */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 6,
          backgroundColor: 'rgba(0, 23, 47, 0.06)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            background: `linear-gradient(90deg, ${THEME.mint} 0%, ${THEME.mintNeon} 100%)`,
          }}
        />
      </div>
    </AbsoluteFill>
  )
}
