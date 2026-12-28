import React, { useRef } from 'react'
import { getTeamMembers, getUiCopy } from '../data/contentSu'
import { smooth, usePinned, useScrollFrame } from '../utils/scrollScene'

const STUDIO_BACKDROPS = [
  'radial-gradient(ellipse 85% 75% at 75% 22%, rgba(1,234,117,0.22) 0%, rgba(236,253,243,0.75) 52%, #F4F5FB 100%)',
  'radial-gradient(ellipse 85% 75% at 25% 25%, rgba(0,199,99,0.18) 0%, rgba(244,245,251,0.9) 58%, #ECFDF3 100%)',
  'radial-gradient(ellipse 80% 80% at 80% 75%, rgba(1,234,117,0.2) 0%, rgba(236,253,243,0.65) 55%, #F8FAFC 100%)',
  'radial-gradient(ellipse 85% 70% at 20% 75%, rgba(1,234,117,0.18) 0%, rgba(244,245,251,0.85) 55%, #ECFDF3 100%)',
  'radial-gradient(ellipse 80% 75% at 70% 25%, rgba(0,199,99,0.2) 0%, rgba(236,253,243,0.7) 52%, #F4F5FB 100%)',
  'radial-gradient(ellipse 85% 80% at 30% 22%, rgba(1,234,117,0.22) 0%, rgba(248,250,252,0.85) 55%, #ECFDF3 100%)',
]

function StudioPortraitPlaceholder({ initials, index }) {
  return (
    <div
      className="relative flex h-full w-full items-end justify-center overflow-hidden"
      style={{ background: STUDIO_BACKDROPS[index % STUDIO_BACKDROPS.length] }}
    >
      {/* Subtle Architectural Hairline Studio Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0,23,47,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,23,47,0.04) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Soft Studio Rim Light Glow behind Portrait */}
      <div
        className="pointer-events-none absolute left-1/2 top-[44%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
        style={{ background: 'rgba(255, 255, 255, 0.72)' }}
      />

      {/* Minimalist Editorial Head-and-Shoulders Portrait Silhouette */}
      <svg
        viewBox="0 0 280 280"
        fill="none"
        aria-hidden="true"
        className="relative h-[86%] w-[86%] transition-transform duration-500 group-hover:scale-[1.03]"
      >
        <defs>
          <linearGradient id={`portraitGrad-${index}`} x1="140" y1="42" x2="140" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#E6F4EE" stopOpacity="0.92" />
          </linearGradient>
        </defs>

        {/* Head */}
        <circle
          cx="140"
          cy="104"
          r="46"
          fill={`url(#portraitGrad-${index})`}
          stroke="rgba(0, 23, 47, 0.09)"
          strokeWidth="1.5"
        />

        {/* Shoulders / Torso */}
        <path
          d="M44 280C48 214 86 174 140 174C194 174 232 214 236 280H44Z"
          fill={`url(#portraitGrad-${index})`}
          stroke="rgba(0, 23, 47, 0.09)"
          strokeWidth="1.5"
        />

        {/* Subtle Editorial Monogram inside Portrait Bust */}
        <text
          x="140"
          y="236"
          textAnchor="middle"
          fill="#00172F"
          fillOpacity="0.34"
          fontSize="24"
          fontWeight="600"
          letterSpacing="0.08em"
          style={{ fontFamily: 'Outfit, sans-serif' }}
        >
          {initials}
        </text>
      </svg>
    </div>
  )
}

export default function TimSection({ lang = 'id', scrollBoxRef }) {
  const ui = getUiCopy(lang).tim
  const members = getTeamMembers(lang)
  const pinned = usePinned()
  const wrapRef = useRef(null)
  const panelRef = useRef(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)
  const gridRef = useRef(null)

  // Panel tumbuh dari bingkai membulat menjadi selebar layar, dua kata judulnya bertemu di tengah
  useScrollFrame(
    scrollBoxRef,
    wrapRef,
    ({ rect, vh, vw, m }) => {
      const t = smooth((vh - rect.top) / (vh * 0.95))
      const side = (1 - t) * vw * 0.09
      panelRef.current.style.clipPath = t < 1 ? `inset(0 ${side}px 0 ${side}px round ${40 + (1 - t) * 40}px ${40 + (1 - t) * 40}px 0 0)` : ''
      leftRef.current.style.transform = `translateX(${-(1 - t) * vw * 0.11}px)`
      rightRef.current.style.transform = `translateX(${(1 - t) * vw * 0.11}px)`
      // Kartu naik bergiliran per kolom, fotonya mengendur dari dekat ke ukuran penuh
      const cols = vw >= 1024 ? 3 : 2
      m.forEach(([card, y], i) => {
        const top = rect.top + y
        const e = smooth((vh * (1.04 - (i % cols) * 0.09) - top) / (vh * 0.55))
        card.style.transform = e < 1 ? `translate3d(0,${((1 - e) * 150).toFixed(1)}px,0) rotate(${((1 - e) * ((i % cols) - (cols - 1) / 2) * 5).toFixed(2)}deg)` : ''
        card.querySelector('[data-photo]').style.transform = e < 1 ? `scale(${(1.35 - e * 0.35).toFixed(3)})` : ''
      })
    },
    pinned,
    {
      measure: () => {
        const base = gridRef.current.offsetTop
        return [...gridRef.current.children].map((card) => [card, base + card.offsetTop])
      },
    }
  )

  return (
    <section id="tim" ref={wrapRef} className="relative">
      {/* warna footer di balik sudut bawah panel */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-16 bg-[#007A3D]" />
      <div ref={panelRef} className="relative overflow-hidden rounded-[40px] bg-[#B9F3D0] sm:rounded-b-[56px] pb-16 pt-[110px] sm:pb-24 sm:pt-[140px]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <h2 className="text-center font-display text-[52px] font-semibold leading-[0.95] tracking-[-0.045em] text-[#00172F] sm:text-[96px] lg:text-[clamp(110px,11.5vw,176px)]">
            <span ref={leftRef} className="inline-block">{ui.headingPrefix.trim()}</span>{' '}
            <span ref={rightRef} className="inline-block text-[#007A3D]">{ui.headingAccent}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[46ch] text-center text-base leading-relaxed text-[#1F4A35] sm:mt-7 sm:text-xl">{ui.desc}</p>

          <div ref={gridRef} className="relative mt-10 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-5 lg:grid-cols-3 lg:gap-6">
            {members.map((member, idx) => (
              <article
                key={member.id}
                className="group overflow-hidden rounded-[20px] bg-white sm:rounded-[28px]"
              >
                <div className="aspect-square overflow-hidden bg-[#ECFDF3] lg:aspect-[8/7]">
                  <div data-photo className="h-full w-full origin-top">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <StudioPortraitPlaceholder initials={member.initials} index={idx} />
                  )}
                  </div>
                </div>
                <div className="p-3.5 sm:p-6">
                  <h3 className="font-display text-[17px] font-semibold leading-snug tracking-[-0.015em] text-[#00172F] sm:text-[22px]">{member.name}</h3>
                  <p className="mt-1 text-[14px] font-semibold leading-snug text-[#007A3D] sm:text-base">{member.role}</p>
                  <p className="mt-0.5 text-[14px] tabular-nums text-[#667085] sm:text-[15px]">{member.nim}</p>
                  <p className="mt-3 hidden text-[15px] leading-relaxed text-[#535862] sm:block">{member.duty}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 px-3 pb-5 text-center text-[15px] leading-relaxed text-[#1F4A35] sm:mt-10 sm:pb-0 sm:text-base">
            <span className="font-semibold text-[#00172F]">{ui.courseLabel}</span>
            <br />
            {ui.lecturerLabel}
          </p>
        </div>
      </div>
    </section>
  )
}
