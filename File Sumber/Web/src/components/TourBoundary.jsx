import React from 'react'
import { pillPrimary } from './SectionHead'

/** Bila perangkat tidak bisa menampilkan 3D, pengunjung mendapat pesan dan jalan kembali, bukan layar kosong. */
export default class TourBoundary extends React.Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onFail?.()
  }

  render() {
    if (!this.state.failed) return this.props.children
    const { ui, onBack } = this.props
    return (
      <div className="h-dvh-safe flex flex-col items-center justify-center bg-[#007A3D] px-6 text-center text-white">
        <h1 className="max-w-[18ch] text-balance font-display text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[52px]">{ui.fail3dTitle}</h1>
        <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[#E3FBEC] sm:text-lg">{ui.fail3dDesc}</p>
        <button type="button" onClick={onBack} className={`mt-8 ${pillPrimary}`}>
          {ui.fail3dBack}
        </button>
      </div>
    )
  }
}
