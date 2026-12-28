import React, { useState, useEffect, useRef } from 'react'
import { Volume2, VolumeX, ArrowRight, X } from 'lucide-react'
import { getUiCopy } from '../data/contentSu'
import { playClickSfx } from '../utils/sound'
import BrandLogo from './BrandLogo'
import './tour.css'

export default function Navbar({ lang, setLang, muted, setMuted, viewMode, onOpenView }) {
  const ui = getUiCopy(lang)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef(null)
  const menuRef = useRef(null)
  const isLight = viewMode !== 'tour'

  useEffect(() => {
    if (!isLight) setMobileOpen(false)
  }, [isLight])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        menuRef.current?.focus()
      }
      // Tab berputar di dalam navbar selama menu terbuka
      if (e.key === 'Tab') {
        const all = [...headerRef.current.querySelectorAll('button')].filter((b) => getComputedStyle(b.closest('nav') || b).opacity !== '0')
        const at = all.indexOf(document.activeElement)
        e.preventDefault()
        all[(at + (e.shiftKey ? -1 : 1) + all.length) % all.length].focus()
      }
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
    { id: 'sumber', label: ui.footer.navFaq },
    { id: 'rujukan', label: ui.nav.sumber },
    { id: 'tim', label: ui.nav.tim },
  ]

  const selectView = (id) => {
    playClickSfx(muted)
    setMobileOpen(false)
    onOpenView(id)
  }

  if (!isLight) {
    return (
      <header className="tour-clean pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5 [&_button]:pointer-events-auto">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-2">
          <button type="button" onClick={() => selectView('ringkasan')} aria-label={ui.brandAria} className="tour-chip group !h-[52px] !px-3 sm:!h-[60px] sm:!px-4">
            <BrandLogo variant="light" compact />
          </button>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              title={ui.nav.langSwitchTitle}
              aria-label={ui.nav.langSwitchTitle}
              onClick={() => {
                playClickSfx(muted)
                setLang(lang === 'id' ? 'su' : 'id')
              }}
              className="tour-chip !gap-1.5 !px-3 !text-[15px] sm:!px-4"
            >
              {['id', 'su'].map((l) => (
                <span key={l} className={l === lang ? 'font-bold' : 'font-medium opacity-55'}>
                  {l.toUpperCase()}
                </span>
              ))}
            </button>
            <button
              type="button"
              aria-label={muted ? ui.nav.unmuteAria : ui.nav.muteAria}
              title={muted ? ui.nav.unmuteAria : ui.nav.muteAria}
              onClick={() => {
                const next = !muted
                setMuted(next)
                if (!next) playClickSfx(false)
              }}
              className="tour-chip tour-icon"
            >
              {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
            <button type="button" onClick={() => selectView('ringkasan')} aria-label={ui.nav.backHome} className="tour-chip max-sm:!w-[44px] max-sm:!px-0">
              <X className="h-5 w-5 sm:hidden" />
              <span className="hidden sm:inline">{ui.nav.backHome}</span>
            </button>
          </div>
        </div>
      </header>
    )
  }

  const pages = navItems.filter((it) => ['ringkasan', 'tour', 'materi'].includes(it.id))
  const sections = navItems.filter((it) => !pages.includes(it))
  const here = navItems.find((it) => it.id === viewMode)
  const onLanding = viewMode !== 'materi'
  const isActive = (id) => (id === 'ringkasan' ? onLanding : viewMode === id)
  const tone = mobileOpen ? 'text-white' : 'text-[#00172F]'
  const quiet = mobileOpen ? 'hover:bg-white/15' : 'hover:bg-[#00C763]/15'

  return (
    <header ref={headerRef} className={`fixed inset-x-0 top-0 z-50 ${mobileOpen ? '' : 'nav-clear'}`}>
      {/* Menu layar penuh, terbuka dari arah tombolnya */}
      <div
        id="menu-utama"
        role="dialog"
        aria-modal="true"
        aria-label={ui.nav.menu}
        aria-hidden={!mobileOpen}
        inert={mobileOpen ? undefined : ''}
        data-lenis-prevent
        data-open={mobileOpen}
        className="nav-sheet fixed inset-0 h-dvh-safe overflow-y-auto overscroll-contain bg-[#007A3D] text-white"
      >
        <div className="mx-auto flex min-h-full max-w-[1440px] flex-col justify-between gap-10 px-6 pb-8 pt-[92px] sm:px-10 sm:pb-10 sm:pt-[120px]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <ul className="lg:col-span-7">
              {pages.map((item, i) => (
                <li key={item.id} className="overflow-hidden">
                  <button
                    type="button"
                    onClick={() => selectView(item.id)}
                    aria-current={isActive(item.id) ? 'page' : undefined}
                    style={{ '--i': i }}
                    className="nav-rise group flex w-full items-center gap-4 pb-2 pt-1 text-left font-display text-[46px] font-semibold leading-[1.04] tracking-[-0.04em] transition-colors hover:text-[#7DF5B5] sm:text-[72px] lg:text-[clamp(72px,7.4vw,112px)]"
                  >
                    {item.label}
                    <ArrowRight className="h-8 w-8 -translate-x-4 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:h-12 sm:w-12" />
                  </button>
                </li>
              ))}
            </ul>
            <ul aria-label={ui.nav.ringkasan} className="grid grid-cols-2 gap-x-8 border-t border-white/25 pt-5 lg:col-span-5 lg:pt-6">
              {sections.map((item, i) => (
                <li key={item.id} className="overflow-hidden">
                  <button
                    type="button"
                    onClick={() => selectView(item.id)}
                    aria-current={viewMode === item.id ? 'true' : undefined}
                    style={{ '--i': i + 3 }}
                    className="nav-rise min-h-[46px] w-full text-left text-[18px] font-medium text-[#E3FBEC] transition-colors hover:text-[#7DF5B5] aria-[current]:font-semibold aria-[current]:text-[#7DF5B5] sm:text-[22px] lg:min-h-[54px]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <p className="max-w-[60ch] text-[15px] leading-relaxed text-[#C9F6DB] sm:text-base">{ui.footer.disclaimer}</p>
        </div>
      </div>

      <div className="relative mx-auto flex h-[60px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-10">
        <button type="button" onClick={() => selectView('ringkasan')} aria-label={ui.brandAria} className="group flex shrink-0 items-center py-1">
          <BrandLogo variant={mobileOpen ? 'dark' : 'light'} />
        </button>

        <nav
          aria-label="Navigasi Utama"
          className={`absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 transition-opacity duration-300 lg:flex ${mobileOpen ? 'pointer-events-none opacity-0' : ''}`}
        >
          {pages.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectView(item.id)}
              aria-current={isActive(item.id) ? 'page' : undefined}
              className="nav-link min-h-[44px] text-[16px] font-medium text-[#00172F] aria-[current]:font-semibold"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className={`flex shrink-0 items-center gap-1 sm:gap-2 ${tone}`}>
          <button
            type="button"
            onClick={() => {
              playClickSfx(muted)
              setLang(lang === 'id' ? 'su' : 'id')
            }}
            title={ui.nav.langSwitchTitle}
            aria-label={ui.nav.langSwitchTitle}
            className={`flex h-11 items-center gap-1.5 rounded-full px-2.5 text-[15px] transition sm:px-3 ${quiet}`}
          >
            {['id', 'su'].map((l) => (
              <span key={l} className={l === lang ? 'font-bold' : 'font-medium opacity-55'}>
                {l.toUpperCase()}
              </span>
            ))}
          </button>
          <button
            type="button"
            onClick={() => {
              const next = !muted
              setMuted(next)
              if (!next) playClickSfx(false)
            }}
            aria-label={muted ? ui.nav.unmuteAria : ui.nav.muteAria}
            className={`flex h-11 w-11 items-center justify-center rounded-full transition ${quiet}`}
          >
            {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </button>
          <button
            ref={menuRef}
            type="button"
            onClick={() => {
              playClickSfx(muted)
              setMobileOpen((v) => !v)
            }}
            aria-label={mobileOpen ? ui.nav.close : ui.nav.mobileMenuAria}
            aria-expanded={mobileOpen}
            aria-controls="menu-utama"
            className="ml-1 flex h-11 items-center gap-3 rounded-full bg-[#01EA75] px-3.5 text-[15px] font-semibold text-[#00172F] transition hover:bg-[#5CF5A8] active:translate-y-px sm:h-12 sm:px-5"
          >
            {/* Di Beranda, tombol ini juga menyebut bagian yang sedang dibaca */}
            <span className="hidden max-w-[150px] truncate sm:inline">
              {mobileOpen ? ui.nav.close : onLanding && here && here.id !== 'ringkasan' ? here.label : ui.nav.menu}
            </span>
            <span aria-hidden="true" className="relative block h-[11px] w-5">
              <span className={`absolute inset-x-0 top-0 h-[2.5px] rounded-full bg-current transition-transform duration-300 ${mobileOpen ? 'translate-y-[4.25px] rotate-45' : ''}`} />
              <span className={`absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-current transition-transform duration-300 ${mobileOpen ? '-translate-y-[4.25px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
