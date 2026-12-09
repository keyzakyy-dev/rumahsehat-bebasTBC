import React, { useState, useEffect } from 'react'
import { Volume2, VolumeX, Globe, ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react'
import { getUiCopy } from '../data/contentSu'
import { playClickSfx } from '../utils/sound'
import BrandLogo from './BrandLogo'

export default function Navbar({ lang, setLang, muted, setMuted, viewMode, onOpenView }) {
  const ui = getUiCopy(lang)
  const [mobileOpen, setMobileOpen] = useState(false)
  const isLight = viewMode !== 'tour'

  useEffect(() => {
    if (!isLight) setMobileOpen(false)
  }, [isLight])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const navItems = [
    { id: 'ringkasan', label: ui.nav.ringkasan },
    { id: 'tour', label: ui.nav.tour },
    { id: 'materi', label: ui.nav.materi },
    { id: 'perbandingan', label: ui.nav.perbandingan },
    { id: 'mitos', label: ui.nav.mitos },
    { id: 'cek-rumah', label: ui.nav.cek },
    { id: 'video', label: ui.nav.video },
    { id: 'sumber', label: ui.nav.sumber },
    { id: 'tim', label: ui.nav.tim },
  ]

  const selectView = (id) => {
    playClickSfx(muted)
    setMobileOpen(false)
    onOpenView(id)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isLight
          ? mobileOpen
            ? 'bg-white'
            : 'bg-white/95 backdrop-blur-md'
          : 'pointer-events-none px-3 pt-2.5 sm:px-7 sm:pt-4'
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between gap-2 sm:gap-3 ${
          isLight ? 'h-[60px] max-w-[1280px] px-4 sm:h-[68px] sm:px-8' : 'max-w-[1280px]'
        }`}
      >
        {/* Left: Minimalist Custom SVG Brand Logo */}
        <button
          type="button"
          onClick={() => selectView('ringkasan')}
          aria-label={ui.brandAria}
          className={`pointer-events-auto group flex shrink-0 items-center transition-all duration-200 hover:opacity-90 ${
            isLight
              ? 'py-1'
              : 'rounded-full border border-[#EAECF0] bg-white/95 py-1 pl-2 pr-2.5 shadow-[0_8px_24px_rgba(16,24,40,0.12)] sm:py-1.5 sm:pl-3 sm:pr-4 sm:backdrop-blur-md'
          }`}
        >
          <BrandLogo variant="light" compact={!isLight} />
        </button>

        {/* Center: VIDA Crisp Flat Links (Shown on Landing Page only, hidden in 3D Tour) */}
        {isLight && (
          <nav
            aria-label="Navigasi Utama"
            className="pointer-events-auto hidden items-center gap-0.5 transition-all duration-300 lg:flex xl:gap-1"
          >
            {navItems.map((item) => {
              const active = viewMode === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectView(item.id)}
                  className={`whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] transition-colors duration-200 xl:px-3.5 xl:text-[13.5px] ${
                    active
                      ? 'bg-[#ECFDF3] font-medium text-[#009E4F]'
                      : 'font-normal text-[#181D27] hover:text-[#00C763]'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>
        )}

        {/* Right: Utility Controls (plus Beranda Back Link in 3D Tour) */}
        <div
          className={`pointer-events-auto flex shrink-0 items-center transition-all duration-300 ${
            isLight
              ? 'gap-1 sm:gap-1.5'
              : 'gap-0.5 rounded-full border border-[#EAECF0] bg-white/95 p-0.5 shadow-[0_8px_24px_rgba(16,24,40,0.12)] sm:gap-1.5 sm:p-1 sm:backdrop-blur-md'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              playClickSfx(muted)
              setLang(lang === 'id' ? 'su' : 'id')
            }}
            title={ui.nav.langSwitchTitle}
            className={`inline-flex items-center gap-1 font-medium text-[#181D27] transition hover:bg-[#F5F5F5] ${
              isLight
                ? 'rounded-md px-2 py-1.5 text-xs sm:px-2.5'
                : 'rounded-full px-2 py-1.5 text-[11px] sm:px-2.5 sm:text-xs'
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === 'id' ? 'ID' : 'SU'}</span>
          </button>

          {!isLight && <span className="h-3.5 w-px bg-[#EAECF0]" aria-hidden="true" />}

          <button
            type="button"
            onClick={() => {
              const next = !muted
              setMuted(next)
              if (!next) playClickSfx(false)
            }}
            aria-label={muted ? ui.nav.unmuteAria : ui.nav.muteAria}
            className={`inline-flex items-center gap-1.5 font-medium transition ${
              isLight
                ? 'rounded-md px-2 py-1.5 text-xs sm:px-2.5'
                : 'rounded-full px-2 py-1.5 text-[11px] sm:px-2.5 sm:text-xs'
            } ${
              muted
                ? 'text-[#535862] hover:bg-[#F5F5F5]'
                : isLight
                ? 'text-[#009E4F] hover:bg-[#ECFDF3]'
                : 'bg-[#ECFDF3] text-[#009E4F] hover:brightness-95'
            }`}
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{muted ? ui.nav.audioOff : ui.nav.audioOn}</span>
          </button>

          {/* Back to Landing Page Pill (only shown inside 3D Tour) */}
          {!isLight && (
            <>
              <span className="h-3.5 w-px bg-[#EAECF0]" aria-hidden="true" />
              <button
                type="button"
                onClick={() => selectView('ringkasan')}
                className="group inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium text-[#00172F] transition hover:bg-[#ECFDF3] hover:text-[#009E4F] sm:gap-1.5 sm:px-3 sm:text-xs"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#00C763] transition-transform duration-200 group-hover:-translate-x-0.5" />
                <span>{ui.nav.backHome}</span>
              </button>
            </>
          )}

          {/* VIDA-Style Animated 3-Bar Hamburger Toggle (Landing Page only) */}
          {isLight && (
            <button
              type="button"
              onClick={() => {
                playClickSfx(muted)
                setMobileOpen((v) => !v)
              }}
              aria-label={ui.nav.mobileMenuAria}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-md text-[#0A0D12] transition hover:bg-[#F5F5F5] lg:hidden"
            >
              <span
                className={`block h-[2px] w-[22px] rounded-[2px] bg-[#0A0D12] transition-all duration-200 ${
                  mobileOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-[2px] w-[22px] rounded-[2px] bg-[#0A0D12] transition-all duration-200 ${
                  mobileOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block h-[2px] w-[22px] rounded-[2px] bg-[#0A0D12] transition-all duration-200 ${
                  mobileOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              />
            </button>
          )}
        </div>
      </div>

      {/* VIDA-Style Top-Anchored Full-Width Dropdown Panel (Landing Page only) */}
      {isLight && mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 top-[60px] -z-10 sm:top-[68px] lg:hidden"
          />
          <div
            className="vida-panel-in pointer-events-auto absolute inset-x-0 top-full max-h-[calc(100dvh-60px)] overflow-y-auto bg-white px-5 pt-3 pb-6 sm:max-h-[calc(100dvh-68px)] sm:px-8 lg:hidden"
            style={{
              boxShadow: '0 16px 32px rgba(16, 24, 40, 0.08), inset 0 1px 0 #EAECF0',
            }}
          >
            <nav aria-label="Menu Navigasi Mobile" className="mx-auto max-w-[1280px]">
              <ul className="flex flex-col">
                {navItems
                  .filter((item) => item.id !== 'tour')
                  .map((item) => {
                    const active = viewMode === item.id
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => selectView(item.id)}
                          className={`flex w-full items-center justify-between py-2.5 text-left text-[14px] font-medium leading-[1.26] transition-colors ${
                            active ? 'text-[#009E4F]' : 'text-[#0A0D12] hover:text-[#00C763]'
                          }`}
                        >
                          <span>{item.label}</span>
                          <ChevronRight
                            strokeWidth={1.75}
                            className={`h-3.5 w-3.5 ${
                              active ? 'text-[#009E4F]' : 'text-[#535862]'
                            }`}
                          />
                        </button>
                      </li>
                    )
                  })}
              </ul>

              <div className="mt-3 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#EAECF0] pt-4">
                <button
                  type="button"
                  onClick={() => selectView('cek-rumah')}
                  className="py-2 text-[12.5px] font-medium text-[#0A0D12] transition-colors hover:text-[#009E4F]"
                >
                  {ui.nav.mobileCek}
                </button>
                <button
                  type="button"
                  onClick={() => selectView('tour')}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#01EA75] px-[18px] py-2 text-[12.5px] font-medium text-[#00172F] transition hover:brightness-95"
                >
                  <span>{ui.nav.mobileStartTour}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  )
}
