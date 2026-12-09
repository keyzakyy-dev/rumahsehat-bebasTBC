import React from 'react'
import { Code2, ClipboardList, FileText, Palette, Film, Mic } from 'lucide-react'
import { TEAM_MEMBERS } from '../data/content'
import Reveal from './Reveal'

const ROLE_ICONS = {
  code: Code2,
  clipboard: ClipboardList,
  file: FileText,
  palette: Palette,
  film: Film,
  mic: Mic,
}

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

export default function TimSection() {
  return (
    <section
      id="tim"
      className="scroll-mt-20 overflow-x-clip border-t border-[#EAECF0] bg-white py-12 sm:scroll-mt-24 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* Clean Editorial Header (Zero Eyebrow) */}
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-[28px] font-normal leading-[1.16] tracking-[-0.02em] text-[#0A0D12] sm:text-[38px] lg:text-[40px]">
            Tim <span className="text-[#00C763]">pengembang</span>
          </h2>
          <p className="mt-2 text-sm font-normal leading-relaxed text-[#535862] sm:mt-2.5 sm:text-base">
            Tim di balik riset, desain antarmuka, animasi 3D, dan pengembangan platform ini.
          </p>
        </Reveal>

        {/* 3x2 Editorial Member Photo Gallery (Drop-in Ready for Real Member Portraits) */}
        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-8 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-10">
          {TEAM_MEMBERS.map((member, idx) => {
            const RoleIcon = ROLE_ICONS[member.icon] || Code2
            return (
              <Reveal
                key={member.id}
                as="article"
                delay={(idx % 3) * 160}
                className="group flex flex-col"
              >
                {/* Portrait Photo Frame (Editorial Studio Portrait Ratio) */}
                <div className="relative aspect-[10/9] w-full overflow-hidden rounded-[22px] border border-[#EAECF0] bg-[#F4F5FB] shadow-[0_12px_32px_rgba(16,24,40,0.05)] transition duration-300 group-hover:border-[#ABEFC6] group-hover:shadow-[0_18px_44px_rgba(16,24,40,0.09)] sm:rounded-[26px]">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={`${member.name} (${member.role})`}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <StudioPortraitPlaceholder initials={member.initials} index={idx} />
                  )}

                  {/* Minimal Floating White Role Icon Circle (Top-Right) */}
                  <span
                    aria-hidden="true"
                    className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/90 text-[#009E4F] shadow-[0_4px_12px_rgba(16,24,40,0.07)] backdrop-blur-sm sm:right-4 sm:top-4"
                  >
                    <RoleIcon className="h-4 w-4" />
                  </span>
                </div>

                {/* Clean Boxless Editorial Info directly beneath Portrait */}
                <div className="mt-3.5 px-1 sm:mt-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-[#009E4F]">{member.role}</p>
                    <span className="font-display text-xs font-normal tabular-nums text-[#8E95A2]">
                      0{member.id}
                    </span>
                  </div>

                  <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                    <h3 className="font-display text-lg font-normal leading-snug tracking-[-0.015em] text-[#00172F]">
                      {member.name}
                    </h3>
                    <span className="shrink-0 text-xs font-normal tabular-nums text-[#8E95A2]">
                      {member.nim}
                    </span>
                  </div>

                  <p className="mt-2 border-t border-[#EAECF0] pt-2.5 text-xs font-normal leading-relaxed text-[#535862]">
                    {member.duty}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Integrated Soft Mint-Aurora Academic Credit Strip */}
        <Reveal
          delay={120}
          className="vida-aurora-bg mt-10 flex flex-wrap items-center justify-between gap-2 rounded-[20px] border border-[#EAECF0] px-5 py-4 text-[11.5px] font-normal leading-relaxed text-[#414651] sm:mt-12 sm:rounded-[24px] sm:px-8 sm:text-xs"
        >
          <span className="font-medium text-[#00172F]">
            Sistem Multimedia · Kelas A · Proyek A2
          </span>
          <span>Dosen Pengampu: Dewi Tresnawati, M.T. · Institut Teknologi Garut</span>
        </Reveal>
      </div>
    </section>
  )
}
