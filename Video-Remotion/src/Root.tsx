import React from 'react'
import { Composition } from 'remotion'
import { RumahSehatVideo } from './RumahSehatVideo'
import { FPS, TOTAL_FRAMES } from './timeline'

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="RumahSehatTBC"
      component={RumahSehatVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  )
}
