import React from 'react'
import { Composition } from 'remotion'
import { MATERI2_FRAMES, MateriEtikaVideo } from './MateriEtikaVideo'
import { MATERI1_FRAMES, MateriGejalaVideo } from './MateriGejalaVideo'
import { RumahSehatVideo } from './RumahSehatVideo'
import { FPS, TOTAL_FRAMES } from './timeline'

const base = { fps: FPS, width: 1920, height: 1080 }

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="RumahSehatTBC" component={RumahSehatVideo} durationInFrames={TOTAL_FRAMES} {...base} />
    <Composition id="Materi1Gejala" component={MateriGejalaVideo} durationInFrames={MATERI1_FRAMES} {...base} />
    <Composition id="Materi2Etika" component={MateriEtikaVideo} durationInFrames={MATERI2_FRAMES} {...base} />
  </>
)
