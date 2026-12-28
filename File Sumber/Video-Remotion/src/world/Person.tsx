import React from 'react'
import { C, rand } from './ink'

export type Look = {
  skin: string
  hair: string
  style: 'short' | 'bob' | 'hijab' | 'curly' | 'nurse'
  shirt: string
  trim: string
  pants: string
  skirt?: boolean
  long?: boolean
}
export const FAMILY: Record<'son' | 'sister' | 'mother' | 'uncle' | 'nurse', Look> = {
  son: { skin: '#EDB489', hair: '#3A2620', style: 'short', shirt: '#F0824C', trim: '#FFE1C4', pants: '#48587A' },
  sister: { skin: '#F4C49C', hair: '#3F2A22', style: 'bob', shirt: '#57A6DB', trim: '#EAF6FF', pants: '#FBEBD3', skirt: true },
  mother: { skin: '#F1C096', hair: '#35A890', style: 'hijab', shirt: '#FBEBD3', trim: '#E8C99A', pants: '#2C8375', skirt: true, long: true },
  uncle: { skin: '#DDA277', hair: '#33231F', style: 'curly', shirt: '#F7B945', trim: '#FFF3D6', pants: '#6B584A' },
  nurse: { skin: '#F0BD94', hair: '#FFFDF6', style: 'nurse', shirt: '#8ADBC0', trim: '#FFFDF6', pants: '#FFFDF6', long: true },
}
export type Mood = 'happy' | 'calm' | 'sad' | 'cough' | 'talk' | 'joy' | 'worry'
type Pt = [number, number]

/** Kinematika dua ruas: siku dicari dari posisi bahu dan tangan. */
const elbow = ([sx, sy]: Pt, [hx, hy]: Pt, a: number, b: number, bend: number): Pt => {
  const dx = hx - sx
  const dy = hy - sy
  const d = Math.min(Math.hypot(dx, dy), a + b - 0.5) || 1
  const k = (a * a - b * b + d * d) / (2 * d)
  const h = Math.sqrt(Math.max(0, a * a - k * k))
  return [sx + (dx / d) * k - (dy / d) * h * bend, sy + (dy / d) * k + (dx / d) * h * bend]
}

const Arm: React.FC<{ s: Pt; h: Pt; bend: number; look: Look; children?: React.ReactNode }> = ({ s, h, bend, look, children }) => {
  const e = elbow(s, h, 74, 72, bend)
  const d = `M${s} L${e} L${h}`
  const cut: Pt = [s[0] + (e[0] - s[0]) * 0.72, s[1] + (e[1] - s[1]) * 0.72]
  const sleeve = look.long ? d : `M${s} L${cut}`
  const w = look.long ? 36 : 44
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <circle cx={h[0]} cy={h[1]} r={22} fill={look.skin} stroke={C.ink} strokeWidth={6.5} />
      {!look.long && (
        <>
          <path d={d} stroke={C.ink} strokeWidth={43} />
          <path d={d} stroke={look.skin} strokeWidth={30} />
        </>
      )}
      <path d={sleeve} stroke={C.ink} strokeWidth={w + 13} strokeLinecap={look.long ? 'round' : 'butt'} />
      <circle cx={s[0]} cy={s[1]} r={(w + 13) / 2} fill={C.ink} />
      <path d={sleeve} stroke={look.shirt} strokeWidth={w} strokeLinecap={look.long ? 'round' : 'butt'} />
      <circle cx={s[0]} cy={s[1]} r={w / 2} fill={look.shirt} />
      {!look.long && <path d={`M${cut[0] - 1} ${cut[1]}`} />}
      <circle cx={h[0]} cy={h[1]} r={18.5} fill={look.skin} />
      {children}
    </g>
  )
}

export type PersonProps = {
  f: number
  x: number
  y?: number
  s?: number
  look: Look
  /** arah wajah: -1 kiri, 0 depan, 1 kanan */
  face?: number
  mood?: Mood
  mask?: number
  left?: Pt
  right?: Pt
  leftItem?: React.ReactNode
  rightItem?: React.ReactNode
  /** gambar lengan di atas wajah (untuk menutup mulut) */
  armOver?: 'left' | 'right'
  /** arah tekukan siku, 1 = ke atas (siku menutup mulut) */
  bendR?: number
  walk?: number
  lean?: number
  hop?: number
  seed?: number
  sit?: boolean
}

export const Person: React.FC<PersonProps> = ({
  f, x, y = 900, s = 1, look, face = 0, mood = 'happy', mask = 0, left, right, leftItem, rightItem, armOver, bendR = -1, walk = 0, lean = 0, hop = 0, seed = 1,
}) => {
  const breathe = Math.sin(f / 17 + seed * 2) * 2.4
  const step = walk ? Math.sin(f * 0.42) * walk : 0
  const bob = walk ? Math.abs(Math.cos(f * 0.42)) * 9 * walk : 0
  // batuk: dua hentakan per siklus
  const beat = (f % 44) / 44
  const jolt = mood === 'cough' && beat < 0.42 ? Math.abs(Math.sin((beat / 0.21) * Math.PI)) : 0
  const blinkT = (f + seed * 37) % 96
  const blink = blinkT < 5 ? 0.12 : 1
  const SL: Pt = [-54, -262]
  const SR: Pt = [54, -262]
  const hl: Pt = left || [-90 - step * 16, -126 + breathe]
  const hr: Pt = right || [90 - step * 16, -126 + breathe]
  const fx = face * 15
  const headRot = lean * 0.4 + jolt * 9 * (face || 1) + Math.sin(f / 23 + seed) * 1.6 + (mood === 'sad' ? 5 * (face || 1) : 0)
  const headY = -368 + breathe * 0.7 + jolt * 9 + (mood === 'sad' ? 7 : 0)

  const armL = <Arm s={SL} h={hl} bend={hl[1] < -300 && armOver !== 'left' ? -1 : 1} look={look}>{leftItem && <g transform={`translate(${hl})`}>{leftItem}</g>}</Arm>
  const armR = <Arm s={SR} h={hr} bend={hr[1] < -300 && armOver !== 'right' ? 1 : bendR} look={look}>{rightItem && <g transform={`translate(${hr})`}>{rightItem}</g>}</Arm>

  const leg = (sx: number, k: number) => {
    const foot = sx + k * 34
    const lift = Math.max(0, -k * step) * 0
    return (
      <g key={sx} strokeLinecap="round">
        <ellipse cx={foot + 8 * (face || (sx > 0 ? 0.5 : -0.5))} cy={-13 - lift} rx={33} ry={17} fill={look.skin} stroke={C.ink} strokeWidth={6.5} />
        <path d={`M${sx} -118 L${foot} -32`} stroke={C.ink} strokeWidth={56} strokeLinecap="butt" />
        <path d={`M${sx} -122 L${foot} -36`} stroke={look.skirt ? look.skin : look.pants} strokeWidth={43} strokeLinecap="butt" />
      </g>
    )
  }

  const eye = (sx: number) => {
    const ex = sx * 31 + fx * 1.15
    if (mood === 'cough')
      return <path key={sx} d={`M${ex - 11 * sx} -13 L${ex + 9 * sx} -4 L${ex - 11 * sx} 5`} stroke={C.ink} strokeWidth={6.5} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`scale(1)`} />
    if (mood === 'joy')
      return <path key={sx} d={`M${ex - 12} 0 q12 -17 24 0`} stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
    return (
      <g key={sx} transform={`translate(${ex} -4) scale(1 ${blink})`}>
        <ellipse rx={9.5} ry={mood === 'sad' ? 11 : 13.5} fill={C.ink} />
        <circle cx={3 + face * 1.5} cy={-5} r={3.6} fill="#fff" />
      </g>
    )
  }
  const browUp = mood === 'sad' || mood === 'worry' || mood === 'cough'
  const brow = (sx: number) => {
    const bx = sx * 31 + fx * 1.15
    return <path key={sx} d={browUp ? `M${bx - 13 * sx} -36 L${bx + 12 * sx} -27` : `M${bx - 13} -31 q13 -9 26 0`} stroke={look.style === 'nurse' ? '#5B4234' : C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
  }
  const mouth =
    mood === 'cough' ? <ellipse cx={fx * 1.6} cy={42} rx={13 + jolt * 6} ry={12 + jolt * 9} fill="#8E2F26" stroke={C.ink} strokeWidth={6} />
    : mood === 'joy' ? <path d={`M${fx - 25} 28 q25 5 50 0 q-4 32 -25 32 t-25 -32Z`} fill="#B53A2E" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
    : mood === 'talk' ? <ellipse cx={fx * 1.3} cy={38} rx={14} ry={5 + Math.abs(Math.sin(f * 0.55)) * 10} fill="#B53A2E" stroke={C.ink} strokeWidth={6} />
    : mood === 'sad' || mood === 'worry' ? <path d={`M${fx - 14} 45 q14 -14 28 0`} stroke={C.ink} strokeWidth={6.5} fill="none" strokeLinecap="round" />
    : <path d={`M${fx - 20} 32 q20 ${mood === 'calm' ? 10 : 20} 40 0`} stroke={C.ink} strokeWidth={6.5} fill="none" strokeLinecap="round" />

  const covered = look.style === 'hijab' || look.style === 'nurse'
  return (
    <g transform={`translate(${x} ${y - bob - hop}) scale(${s})`}>
      <ellipse cx={0} cy={(bob + hop) / s - 2} rx={96 - hop * 0.2} ry={13} fill={C.ink} opacity={0.16} />
      <g transform={`rotate(${lean + jolt * 5 * (face || 1)})`}>
        {leg(-29, step)}
        {leg(29, -step)}
        {look.style === 'bob' && (
          <path transform={`translate(0 ${headY}) rotate(${headRot})`} d="M-98 4C-106 -74 -58 -112 0 -112S106 -74 98 4c-2 30 2 54 10 74 -26 16 -72 18 -108 18s-82 -2 -108 -18c8 -20 12 -44 10 -74Z" fill={look.hair} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
        )}
        {look.skirt && (
          <path d={`M-62 -152C-72 -110 -84 -78 -${92 + step * 3} -44c26 13 66 15 92 15s66 -2 ${92 + step * 3} -15C84 -78 72 -110 62 -152Z`} fill={look.pants} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
        )}
        <g transform={`translate(0 -112) scale(1 ${1 + breathe * 0.004}) translate(0 112)`}>
          <path d="M-52 -286C-70 -276 -76 -250 -77 -214L-80 -126c26 13 54 16 80 16s54 -3 80 -16L77 -214C76 -250 70 -276 52 -286Z" fill={look.shirt} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
          <path d="M44 -278C60 -262 66 -240 67 -212l3 78c-10 4 -20 6 -30 8 14 -44 16 -100 4 -152Z" fill={C.ink} opacity={0.1} />
          {[-226, -188, -150].map((by) => <circle key={by} cx={fx * 0.8} cy={by} r={5.5} fill={look.trim} stroke={C.ink} strokeWidth={3} />)}
          <path d="M-30 -284q30 22 60 0" stroke={C.ink} strokeWidth={15} fill="none" strokeLinecap="round" />
          <path d="M-30 -284q30 22 60 0" stroke={look.trim} strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
        {armOver !== 'left' && armL}
        {armOver !== 'right' && armR}

        <g transform={`translate(0 ${headY}) rotate(${headRot})`}>
          {!covered && look.style !== 'bob' && [-1, 1].map((k) => <circle key={k} cx={k * 84} cy={10} r={17} fill={look.skin} stroke={C.ink} strokeWidth={6.5} />)}
          {covered && (
            <>
              <path d="M-104 -6C-108 -76 -58 -112 0 -112S108 -76 104 -6c-2 40 16 66 6 96 -30 26 -78 30 -110 30s-80 -4 -110 -30c-10 -30 8 -56 6 -96Z" fill={look.style === 'nurse' ? '#FFFDF6' : look.hair} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
              <path d="M-52 86q50 30 104 -4" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.45} />
            </>
          )}
          <path d={covered ? 'M-70 0C-72 -50 -40 -72 0 -72S72 -50 70 0C68 46 36 72 0 72S-68 46 -70 0Z' : 'M-84 -4C-86 -58 -48 -86 0 -86S86 -58 84 -4C82 48 44 80 0 80S-82 48 -84 -4Z'} fill={look.skin} stroke={C.ink} strokeWidth={7} />
          {[-1, 1].map((k) => <ellipse key={k} cx={k * (covered ? 45 : 54) + fx * 0.9} cy={22} rx={14} ry={9} fill="#F08D78" opacity={0.7} />)}
          {look.style === 'short' && <path d="M-88 0C-98 -76 -52 -110 6 -106S100 -72 88 0C82 -18 76 -32 66 -42 30 -28 -12 -34 -36 -56 -50 -42 -72 -28 -88 0Z" fill={look.hair} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />}
          {look.style === 'bob' && (
            <>
              <path d="M-90 12C-98 -70 -54 -106 4 -104S98 -68 90 12C80 -8 72 -26 62 -44 20 -26 -30 -30 -58 -52 -66 -34 -78 -14 -90 12Z" fill={look.hair} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
              <path d="M58 -70l26 14" stroke={C.ink} strokeWidth={17} strokeLinecap="round" /><path d="M58 -70l26 14" stroke={C.leaf} strokeWidth={9} strokeLinecap="round" />
            </>
          )}
          {look.style === 'curly' &&
            ['ink', 'fill'].map((pass) =>
              [[-80, -18, 20], [-74, -48, 25], [-46, -76, 29], [-8, -88, 31], [32, -82, 30], [64, -58, 27], [80, -24, 21], [-20, -58, 22], [18, -58, 23], [46, -48, 18], [-50, -46, 18]].map(([cx, cy, r], i) => (
                <circle key={pass + i} cx={cx} cy={cy} r={pass === 'ink' ? r + 6.5 : r} fill={pass === 'ink' ? C.ink : look.hair} />
              ))
            )}
          {look.style === 'nurse' && <path d="M-14 -96h28M0 -110v28" stroke={C.leafLo} strokeWidth={9} strokeLinecap="round" />}
          <g transform={covered ? 'scale(.92)' : undefined}>
            {[-1, 1].map(eye)}
            {[-1, 1].map(brow)}
            <path d={`M${fx * 1.7 - 5} 13q6 7 12 0`} stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
            {mask < 0.9 && mouth}
          </g>
          {mask > 0.01 && (
            <g transform={`translate(${fx} 32) scale(${mask})`}>
              <path d="M-50 -14L-84 -22M50 -14L84 -22M-46 22L-78 4M46 22L78 4" stroke={C.ink} strokeWidth={5} strokeLinecap="round" opacity={covered ? 0 : 1} />
              <path d="M-52 -18Q0 -34 52 -18L48 22Q0 54 -48 22Z" fill="#9ADCF5" stroke={C.ink} strokeWidth={6.5} strokeLinejoin="round" />
              <path d="M-34 0q34 -10 68 0M-32 17q32 9 64 0" stroke="#5BA9C9" strokeWidth={4.5} fill="none" strokeLinecap="round" />
            </g>
          )}
        </g>
        {armOver === 'left' && armL}
        {armOver === 'right' && armR}
      </g>
    </g>
  )
}

/** Basil TBC berbentuk batang, dengan wajah usil. */
export const Germ: React.FC<{ f: number; x: number; y: number; s?: number; i?: number; weak?: number }> = ({ f, x, y, s = 1, i = 0, weak = 0 }) => {
  const r = Math.sin(f / 14 + i * 2) * 14 + rand(i) * 50 - 25
  const k = s * (1 - weak * 0.55)
  if (k <= 0.02) return null
  const col = weak > 0.4 ? '#C6CFA0' : '#A4D94A'
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 11 + i) * 12}) rotate(${r}) scale(${k})`}>
      <path d="M-34 8Q0 -14 34 8" stroke={C.ink} strokeWidth={56} strokeLinecap="round" fill="none" />
      <path d="M-34 8Q0 -14 34 8" stroke={col} strokeWidth={43} strokeLinecap="round" fill="none" />
      <path d="M-34 -3Q0 -24 26 -8" stroke="#D9F59B" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.85} />
      {weak > 0.4 ? (
        <path d="M-20 -4l10 9m0 -9l-10 9M10 -4l10 9m0 -9l-10 9M-8 17q8 -8 16 0" stroke={C.ink} strokeWidth={4.5} strokeLinecap="round" fill="none" />
      ) : (
        <>
          <path d="M-24 -9l14 6M24 -9l-14 6" stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
          <circle cx={-13} cy={4} r={4.6} fill={C.ink} /><circle cx={13} cy={4} r={4.6} fill={C.ink} />
          <path d="M-10 13q10 9 20 0" stroke={C.ink} strokeWidth={4.5} strokeLinecap="round" fill="none" />
        </>
      )}
    </g>
  )
}
