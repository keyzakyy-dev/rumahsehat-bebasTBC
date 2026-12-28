import React, { useEffect, useState } from 'react'
import { continueRender, delayRender, staticFile } from 'remotion'
import { Box, C, Grain, Ink, kf, sp } from './ink'

/** Lambang ITG tampil utuh dan tidak diubah; logo web memakai berkas final. */
const FILES = { itg: 'logo-itg.png', web: 'logo-rumah-sehat.svg', simbol: 'simbol-rumah-sehat.svg' } as const
export type LogoSet = Record<keyof typeof FILES, string>

const toDataUrl = async (file: string) => {
  const blob = await (await fetch(staticFile(file))).blob()
  const url = await new Promise<string>((ok, no) => {
    const r = new FileReader()
    r.onload = () => ok(r.result as string)
    r.onerror = no
    r.readAsDataURL(blob)
  })
  const img = new Image()
  img.src = url
  await img.decode() // pastikan siap digambar sebelum frame diambil
  return url
}

export const useLogos = () => {
  const [logos, setLogos] = useState<LogoSet | null>(null)
  const [handle] = useState(() => delayRender('Memuat logo'))
  useEffect(() => {
    Promise.all(Object.values(FILES).map(toDataUrl)).then(([itg, web, simbol]) => setLogos({ itg, web, simbol }))
  }, [])
  useEffect(() => {
    if (logos) requestAnimationFrame(() => continueRender(handle))
  }, [logos, handle])
  return logos
}

const WEB_RATIO = 907.39 / 256

/** Dua logo berdampingan dengan garis pemisah; `a` dan `b` = skala muncul masing-masing. */
const Pair: React.FC<{ logos: LogoSet; h: number; a?: number; b?: number }> = ({ logos, h, a = 1, b = 1 }) => {
  const wh = h * 0.8
  const ww = wh * WEB_RATIO
  const gap = h * 0.3
  const x0 = -(h + gap + ww) / 2
  return (
    <g>
      <g transform={`translate(${x0 + h / 2} 0) scale(${Math.max(0.001, a)})`}><image href={logos.itg} x={-h / 2} y={-h / 2} width={h} height={h} /></g>
      <path d={`M${x0 + h + gap / 2} ${-h * 0.36}V${h * 0.36}`} stroke="#D9C4A0" strokeWidth={5} strokeLinecap="round" opacity={Math.min(1, b)} />
      <g transform={`translate(${x0 + h + gap + ww / 2} 0) scale(${Math.max(0.001, b)})`}><image href={logos.web} x={-ww / 2} y={-wh / 2} width={ww} height={wh} /></g>
    </g>
  )
}

/** Papan nama kayu di halaman rumah. */
export const Billboard: React.FC<{ f: number; x: number; logos: LogoSet }> = ({ f, x, logos }) => (
  <g transform={`translate(${x} 0)`}>
    {[-300, 300].map((p) => <g key={p}><Box x={p - 21} y={640} w={42} h={262} r={8} fill={C.dark} /><Ink d={`M${p - 40} 900q40 -34 80 0`} fill="#79B869" /></g>)}
    <path d="M-470 372L0 262L470 372V404H-470Z" fill="#D9673F" stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
    <Box x={-436} y={398} w={872} h={316} r={22} fill={C.wood} sw={9} />
    <Grain x={-430} y={404} w={860} h={300} n={5} seed={4} />
    <Box x={-400} y={430} w={800} h={252} r={16} fill={C.white} sw={7} />
    {[[-418, 416], [418, 416], [-418, 696], [418, 696]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={7} fill={C.sun} stroke={C.ink} strokeWidth={4} />)}
    <g transform="translate(0 556)"><Pair logos={logos} h={176} a={sp(f, 2, 10, 170)} b={sp(f, 7, 10, 170)} /></g>
  </g>
)

/** Spanduk kain yang terbentang dari gulungan, bergoyang tertiup angin. */
export const Banner: React.FC<{ f: number; at: number; x: number; y: number; w: number; h: number; ground: number; logos: LogoSet }> = ({ f, at, x, y, w, h, ground, logos }) => {
  if (f < at) return null
  const up = sp(f, at, 13, 120)
  const open = Math.min(1.03, sp(f, at + 9, 11, 85))
  const hh = Math.max(16, h * open)
  const wave = (t: number, k = 1) => Math.sin(f / 9 + t * 7) * 9 * k * Math.min(1, open)
  const n = 14
  const top = Array.from({ length: n + 1 }, (_, i) => `${-w / 2 + (w * i) / n} ${wave(i / n, 0.35)}`)
  const bottom = Array.from({ length: n + 1 }, (_, i) => `${w / 2 - (w * i) / n} ${hh + wave(1 - i / n)}`)
  return (
    <g transform={`translate(${x} ${ground + (y - ground) * up})`}>
      {[-1, 1].map((d) => (
        <g key={d}><Box x={d * (w / 2 + 16) - 13} y={-26} w={26} h={ground - y + 30} r={8} fill={C.wood} /><circle cx={d * (w / 2 + 16)} cy={-32} r={18} fill={C.sun} stroke={C.ink} strokeWidth={6} /></g>
      ))}
      <path d={`M${top.join('L')}L${bottom.join('L')}Z`} fill={C.white} stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
      <path d={`M${bottom.map((p) => { const [a, b] = p.split(' ').map(Number); return `${a * 0.985} ${b - 16}` }).join('L')}`} fill="none" stroke={C.leaf} strokeWidth={13} strokeLinecap="round" opacity={kf(open, [0.7, 1], [0, 1])} />
      <g transform={`translate(0 ${hh * 0.47 + wave(0.5, 0.5)}) scale(1 ${Math.min(1, open)}) rotate(${Math.sin(f / 13) * 0.4})`} opacity={kf(open, [0.35, 0.7], [0, 1])}><Pair logos={logos} h={h * 0.7} /></g>
    </g>
  )
}
