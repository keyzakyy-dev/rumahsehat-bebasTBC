import React from 'react'
import { getUiCopy, getVideoScenes } from '../data/contentSu'
import Reveal from './Reveal'
import { SectionHead } from './SectionHead'
import VideoFrame from './VideoFrame'

export default function VideoSection({ lang = 'id', muted }) {
  const ui = getUiCopy(lang).video
  const video = {
    src: '/assets/video/video_edukasi_1080p.mp4',
    poster: '/assets/video/video_poster.webp',
    vtt: '/assets/video/video_edukasi_id.vtt',
    title: ui.title,
    seconds: 58,
    chapters: getVideoScenes(lang).map((sc, i) => ({ start: i ? sc.start : 0, label: sc.badge })),
  }

  return (
    <section aria-label={`${ui.headingPrefix}${ui.headingAccent}${ui.headingSuffix}`}>
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-x-14 gap-y-7 px-6 sm:px-8 lg:grid-cols-12">
        <SectionHead desc={ui.desc} className="lg:order-last lg:col-span-4">
          {ui.headingPrefix}
          <span className="text-[#00A854]">{ui.headingAccent}</span>
          {ui.headingSuffix}
        </SectionHead>
        <Reveal delay={100} className="min-w-0 lg:col-span-8">
          <div className="enter-grow">
            <VideoFrame video={video} muted={muted} lang={lang} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
