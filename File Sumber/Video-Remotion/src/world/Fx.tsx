import React from 'react'
import { between, C, ease, FONT, Ink, kf, rand, sp } from './ink'
import { HangingSign, Lettering } from './Places'

export type CameraKey = [number, number, number, number]
/** Kamera dari daftar [frame, x, y, zoom] dengan perlambatan halus. */
export const makeCamera = (CAMERA: CameraKey[]) => (f: number) => {
  let i = 0
  while (i < CAMERA.length - 2 && f >= CAMERA[i + 1][0]) i++
  const [f0, x0, y0, z0] = CAMERA[i]
  const [f1, x1, y1, z1] = CAMERA[i + 1]
  const t = ease(Math.min(1, Math.max(0, (f - f0) / (f1 - f0))))
  return {
    x: x0 + (x1 - x0) * t + Math.sin(f / 47) * 5,
    y: y0 + (y1 - y0) * t + Math.cos(f / 39) * 4,
    z: Math.exp(Math.log(z0) + (Math.log(z1) - Math.log(z0)) * t),
  }
}

export const Droplets: React.FC<{ f: number; x: number; y: number; dir: number; reach: number; from: number; to: number }> = ({ f, x, y, dir, reach, from, to }) => (
  <g>
    {Array.from({ length: 26 }, (_, i) => {
      // tiap batuk = 44 frame, serasi dengan hentakan badan
      const birth = Math.floor(i / 9) * 14 + (i % 9) * 0.8
      const age = ((f % 44) - birth + 44) % 44
      if (f - age < from || f - age > to) return null
      const p = Math.min(1, age / 34)
      const e = 1 - (1 - p) ** 2.2
      const px = x + dir * e * reach * (0.45 + rand(i) * 0.6)
      const py = y + (rand(i + 9) - 0.5) * 150 * e + p * p * 46
      return <circle key={i} cx={px} cy={py} r={(5 + rand(i + 4) * 8) * (1 - p * 0.4)} fill="#9EDDF2" stroke={C.ink} strokeWidth={4} opacity={p > 0.8 ? (1 - p) * 5 : 1} />
    })}
  </g>
)

export const Heart: React.FC<{ s: number; fill?: string }> = ({ s, fill = '#FF7F6E' }) => (
  <Ink transform={`scale(${s})`} d="M0 46C-58 8 -62 -44 -28 -50 -10 -52 0 -34 0 -28 0 -34 10 -52 28 -50 62 -44 58 8 0 46Z" fill={fill} w={8 / Math.max(0.5, s)} />
)
export const Star: React.FC<{ x: number; y: number; s: number; r?: number; fill?: string }> = ({ x, y, s, r = 0, fill = C.sun }) => (
  <Ink transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} d="M0 -34L10 -11 35 -9 16 8 22 33 0 20 -22 33 -16 8 -35 -9 -10 -11Z" fill={fill} w={7} />
)
export const Stamp: React.FC<{ s: number; ok?: boolean; r?: number }> = ({ s, ok, r = 58 }) => (
  <g transform={`scale(${s}) rotate(${(1 - s) * -30 - 6})`}>
    <circle r={r} fill={ok ? C.leaf : C.tomato} stroke={C.ink} strokeWidth={9} />
    <path d={ok ? 'M-27 2L-7 23 28 -21' : 'M-21 -21L21 21M21 -21L-21 21'} stroke={C.ink} strokeWidth={27} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={ok ? 'M-27 2L-7 23 28 -21' : 'M-21 -21L21 21M21 -21L-21 21'} stroke={C.white} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
)

export const Symptom: React.FC<{ f: number; at: number; out: number; x: number; y: number; kind: 'cough' | 'fever' | 'sweat' | 'weight' }> = ({ f, at, out, x, y, kind }) => {
  if (f < at || f > out + 9) return null
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 13 + x) * 6}) scale(${Math.max(0.001, between(f, at, out, 9))})`}>
      <circle r={67} fill={C.paper} stroke={C.ink} strokeWidth={8} />
      {kind === 'cough' && <><path d="M-28 -22L2 -22 24 0 2 24 -28 24Z" fill="none" /><Ink d="M-34 -14q18 14 0 30M-12 -26q26 26 0 54M14 -36q34 36 0 74" w={9} /></>}
      {kind === 'fever' && <g transform="rotate(28)"><Ink d="M-11 -40a11 11 0 0 1 22 0V8a22 22 0 1 1 -22 0Z" fill="#fff" /><circle cy={25} r={13} fill={C.tomato} /><path d={`M0 25V${-6 - Math.abs(Math.sin(f / 9)) * 24}`} stroke={C.tomato} strokeWidth={9} strokeLinecap="round" /></g>}
      {kind === 'sweat' && <><Ink d="M-15 -30C-38 0 -34 24 -15 24S8 0 -15 -30Z" fill="#9EDDF2" /><Ink d="M24 -8C8 14 10 30 24 30S40 14 24 -8Z" fill="#9EDDF2" w={6} /></>}
      {kind === 'weight' && <><Ink d="M-36 -26H36L42 34H-42Z" fill="#C9E8F2" /><Ink d="M-19 -4a19 19 0 0 1 38 0Z" fill="#fff" w={5} /><path d={`M0 -5L${-9 + Math.sin(f / 8) * 3} -18`} stroke={C.tomato} strokeWidth={6} strokeLinecap="round" /></>}
    </g>
  )
}

export const StepSign: React.FC<{ f: number; at: number; out: number; n: number; label: string; w: number }> = ({ f, at, out, n, label, w }) => (
  <HangingSign f={f} x={70 + w / 2} at={at} out={out} w={w} y={42} h={118}>
    <circle cx={-w / 2 + 72} cy={59} r={40} fill={C.sun} stroke={C.ink} strokeWidth={8} />
    <text x={-w / 2 + 72} y={78} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={54} fill={C.ink}>{n}</text>
    <Lettering x={-w / 2 + 134} y={78} size={53} anchor="start" stroke={0.21}>{label}</Lettering>
  </HangingSign>
)

export const Calendar: React.FC<{ f: number; at: number; out: number; x?: number }> = ({ f, at, out, x: cx = 1400 }) => {
  if (f < at || f > out + 14) return null
  const y = 560 + (1 - sp(f, at, 12, 130)) * 900 - kf(f, [out, out + 12], [0, 1], (n) => n * n) * 1300
  const day = Math.min(14, Math.floor(kf(f, [at + 14, at + 54], [0, 14.2], (n) => n)))
  return (
    <g transform={`translate(${cx} ${y}) rotate(${3 + Math.sin(f / 15) * 0.7})`}>
      <rect x={-330} y={-268} width={660} height={560} rx={28} fill={C.ink} />
      <rect x={-330} y={-280} width={660} height={560} rx={28} fill={C.white} stroke={C.ink} strokeWidth={10} />
      <path d="M-325 -160V-252Q-325 -275 -302 -275H302Q325 -275 325 -252V-160Z" fill={C.tomato} stroke={C.ink} strokeWidth={10} />
      {[-190, 0, 190].map((x) => <g key={x}><Ink d={`M${x} -310V-244`} w={27} /><path d={`M${x} -310V-244`} stroke="#C9D3DA" strokeWidth={13} strokeLinecap="round" /></g>)}
      {Array.from({ length: 14 }, (_, i) => {
        const x = -264 + (i % 7) * 88
        const yy = -84 + Math.floor(i / 7) * 118
        const s = i < day ? sp(f, at + 14 + i * 2.8, 9, 260) : 0
        return (
          <g key={i} transform={`translate(${x} ${yy})`}>
            <rect x={-36} y={-46} width={72} height={92} rx={13} fill={i < day ? '#FFD9CC' : '#F6E9CF'} stroke={C.ink} strokeWidth={5} />
            {i < day ? <path d="M-20 -20L20 20M20 -20L-20 20" stroke={C.tomato} strokeWidth={13} strokeLinecap="round" transform={`scale(${s})`} /> : <text textAnchor="middle" y={15} fontFamily={FONT} fontWeight={700} fontSize={40} fill="#A98D68">{i + 1}</text>}
          </g>
        )
      })}
      <g transform={`translate(0 216) scale(${Math.max(0.001, sp(f, at + 46, 8, 200))}) rotate(-3)`}><Lettering size={68} fill={C.sun}>2 minggu lebih!</Lettering></g>
    </g>
  )
}

/** Awan yang menyapu layar; pergantian tempat terjadi tepat pada frame `at` + 1. */
export const CloudWipe: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  if (f < at - 14 || f > at + 18) return null
  return (
    <g transform={`translate(${kf(f, [at - 14, at, at + 2, at + 18], [-1700, 960, 960, 3700], (n) => n)} 540)`}>
      {['ink', 'fill'].map((pass) => (
        <g key={pass} fill={pass === 'ink' ? C.ink : '#FFFDF6'}>
          <rect x={-1000} y={-620} width={2000} height={1240} />
          {Array.from({ length: 10 }, (_, i) => [-1, 1].map((d) => (
            <circle key={`${i}${d}`} cx={d * (1000 + rand(i + d) * 90)} cy={-600 + i * 133} r={150 + rand(i * 3 + d) * 70 + (pass === 'ink' ? 9 : 0)} />
          )))}
        </g>
      ))}
    </g>
  )
}
