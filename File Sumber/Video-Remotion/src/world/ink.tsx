import React from 'react'
import { Easing, interpolate, spring } from 'remotion'

/** Palet dan garis tinta yang sama dengan antarmuka Tur 3D di web. */
export const C = {
  ink: '#3B2314',
  wood: '#CF9257',
  woodHi: '#E5B47C',
  woodLo: '#A66B38',
  dark: '#8C5429',
  paper: '#FFF4D9',
  white: '#FFFDF6',
  leaf: '#58D47F',
  leafLo: '#2F9E57',
  sun: '#FFC94D',
  tomato: '#EF6A4C',
  sky: '#A9E2F5',
  teal: '#2F9C8F',
  sage: '#BBD6C1',
  cream: '#FFF1D6',
  floor: '#F6DDB4',
}
export const FONT = "'Grandstander', sans-serif"
export const FPS = 30
export const FLOOR = 900

export const ease = Easing.inOut(Easing.cubic)

/** Interpolasi dengan perlambatan halus dan nilai yang ditahan di kedua ujung. */
export const kf = (f: number, frames: number[], values: number[], easing: (n: number) => number = ease) =>
  interpolate(f, frames, values, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing })

/** Pegas: mulai pada frame `at`, memantul sedikit. */
export const sp = (f: number, at: number, damping = 11, stiffness = 150, mass = 0.8) =>
  f < at ? 0 : spring({ frame: f - at, fps: FPS, config: { damping, stiffness, mass } })

/** Muncul pada `a`, menghilang pada `b`. */
export const between = (f: number, a: number, b: number, damping = 11) => sp(f, a, damping) * (1 - kf(f, [b, b + 9], [0, 1]))

export const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

type InkProps = React.SVGProps<SVGPathElement> & { w?: number }
export const Ink: React.FC<InkProps> = ({ w = 7, fill = 'none', ...p }) => (
  <path fill={fill} stroke={C.ink} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" {...p} />
)

export const Box: React.FC<{ x: number; y: number; w: number; h: number; r?: number; fill: string; sw?: number }> = ({
  x, y, w, h, r = 12, fill, sw = 7,
}) => <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={C.ink} strokeWidth={sw} strokeLinejoin="round" />

/** Serat kayu sederhana di atas bidang kayu. */
export const Grain: React.FC<{ x: number; y: number; w: number; h: number; n?: number; seed?: number }> = ({ x, y, w, h, n = 4, seed = 1 }) => (
  <g stroke={C.woodLo} strokeWidth={3.5} strokeLinecap="round" fill="none" opacity={0.65}>
    {Array.from({ length: n }, (_, i) => {
      const yy = y + (h * (i + 0.6)) / n
      const a = x + 14 + rand(seed + i) * w * 0.35
      const len = w * (0.25 + rand(seed + i * 3) * 0.35)
      return <path key={i} d={`M${a} ${yy} q${len * 0.3} ${-6 + rand(i + seed) * 4} ${len * 0.55} 0 t${len * 0.45} 0`} />
    })}
  </g>
)
