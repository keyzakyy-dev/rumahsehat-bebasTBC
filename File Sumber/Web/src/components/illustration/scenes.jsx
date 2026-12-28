import React, { useId, useRef } from 'react'
import { Box, C, FAMILY, Frame, Germ, Ink, lines, Person, Plant, Puskesmas, rand, Sofa, Tree, WindowWall } from './world'
import useScene from './useScene'
import symbolUrl from '../../assets/simbol-rumah-sehat.svg'

const clamp = (n) => Math.min(1, Math.max(0, n))
/** Bagian `a`..`b` dari sebuah kemajuan 0..1, diperhalus. */
const part = (t, a, b) => {
  const k = clamp((t - a) / (b - a))
  return k * k * (3 - 2 * k)
}
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

const Rays = ({ o }) => {
  const id = useId()
  if (o < 0.02) return null
  return (
    <g opacity={o * 0.5}>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFE58A" />
        <stop offset="1" stopColor="#FFE58A" stopOpacity="0.1" />
      </linearGradient>
      <path d="M340 336H560L960 890H640Z M590 336H800L1290 890H1050Z" fill={`url(#${id})`} />
    </g>
  )
}

const WIND = [
  'M420 420C600 330 760 500 960 400S1230 330 1290 370 1290 450 1230 420 1290 330 1500 370',
  'M430 560C620 470 800 660 1010 590S1250 640 1290 670 1240 730 1200 690 1300 610 1500 650',
  'M400 350C620 310 800 370 1000 330S1250 290 1500 300',
]
const Wind = ({ f, o }) => {
  if (o < 0.05) return null
  return (
    <g fill="none" strokeLinecap="round" opacity={o}>
      {WIND.map((d, i) => {
        const p = ((f + i * 33) % 100) / 100
        const dash = { strokeDasharray: '420 4000', strokeDashoffset: 420 - p * 2000 }
        return (
          <g key={d}>
            <path d={d} stroke={C.ink} strokeWidth={20} {...dash} />
            <path d={d} stroke="#F4FFFB" strokeWidth={10} {...dash} />
          </g>
        )
      })}
      {lines(3, (i) => {
        const p = ((f + i * 41) % 124) / 124
        return (
          <g key={`l${i}`} opacity={Math.min(1, p * 8, (1 - p) * 8)} transform={`translate(${450 + p * 1000} ${430 + rand(i) * 190 + Math.sin(p * 9 + i) * 34}) rotate(${p * 420 + i * 60})`}>
            <Ink d="M-20 0Q0 -17 20 0Q0 17 -20 0Z" fill="#7CCB6E" w={5} />
          </g>
        )
      })}
    </g>
  )
}

const Smoke = ({ f, o, x, y }) => (
  <g opacity={o}>
    {lines(6, (i) => {
      const p = ((f + i * 15) % 90) / 90
      return <circle key={i} cx={x + Math.sin(p * 7 + i) * 24} cy={y - p * 280} r={14 + p * 44} fill="#B9B4C2" opacity={(1 - p) * 0.8 * Math.min(1, p * 6)} />
    })}
  </g>
)

const Wall = React.memo(({ x, w }) => (
  <g>
    <rect x={x} y={250} width={w} height={650} fill={C.cream} />
    <rect x={x} y={640} width={w} height={260} fill={C.sage} />
    {lines(Math.floor(w / 90), (i) => <path key={i} d={`M${x + i * 90 + 45} 662V868`} stroke="#A5C6AE" strokeWidth={5} />)}
    <Box x={x - 8} y={628} w={w + 16} h={24} r={4} fill={C.wood} sw={6} />
    <Box x={x - 8} y={868} w={w + 16} h={24} r={4} fill={C.wood} sw={6} />
  </g>
))

/* Bagian rumah yang diam: digambar sekali, tidak ikut dihitung ulang pada tiap gerakan */
const Decor = React.memo(() => (
  <>
    <Frame x={1140} y={292} w={156} h={150}>
      <image href={symbolUrl} x={1171} y={320} width={94} height={94} />
    </Frame>
    <g transform="translate(1500 380)">
      <circle r={56} fill={C.wood} stroke={C.ink} strokeWidth={7} />
      <circle r={40} fill={C.white} stroke={C.ink} strokeWidth={5} />
      <path d="M0 -26V0L16 10" stroke={C.ink} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  </>
))

const Posts = React.memo(() => [128, 1636].map((x) => <Box key={x} x={x} y={240} w={36} h={664} r={6} fill="#EBCB9B" />))

const Roof = React.memo(() => {
  const roof = useId()
  return (
    <>
      <clipPath id={roof}><path d="M70 256L290 -60H1510L1730 256Z" /></clipPath>
      <g clipPath={`url(#${roof})`}>
        <rect x={60} y={-70} width={1680} height={340} fill="#D9673F" />
        {lines(4, (r) => <g key={r}>{lines(18, (c) => (
          <path key={c} d={`M${46 + c * 96 - (r % 2) * 48} ${-50 + r * 80}v44a48 32 0 0 0 96 0v-44`} fill={(r + c) % 3 ? '#E27A4E' : '#D9673F'} stroke="#9C4023" strokeWidth={5} />
        ))}</g>)}
      </g>
      <Ink d="M70 256L290 -60H1510L1730 256Z" w={9} />
      <Box x={262} y={-86} w={1276} h={38} r={17} fill="#C2532E" sw={8} />
      <Box x={52} y={238} w={1696} h={34} r={10} fill={C.wood} sw={8} />
      <Box x={112} y={892} w={1576} h={22} r={6} fill="#D8C3A0" sw={7} />
    </>
  )
})

/* ------------------------------------------------------------------ Rumah */

const GERMS = [[660, 400], [1080, 330], [860, 560], [1450, 380], [1210, 300], [1530, 560], [760, 330], [1010, 470]]

/**
 * Rumah potongan. Semua nilai 0..1:
 * open = jendela, sun = cahaya, germs = kuman tersisa, smoke = asap, happy = suasana keluarga
 */
export function HouseScene({ open = 0, sun = 0, germs = 1, smoke = 0, happy = 0, mask = 0, yard = false, className, label, drive = null }) {
  const ref = useRef(null)
  const { f, v } = useScene(ref, { open, sun, germs, smoke, happy, mask }, drive)
  const gloom = 0.44 * (1 - v.sun * 0.75 - v.open * 0.25)
  const mood = v.happy > 0.6 ? 'joy' : v.happy > 0.3 ? 'happy' : 'worry'
  const reach = Math.sin(Math.PI * clamp(v.open))
  const wave = Math.sin(f / 5) * 16
  return (
    <svg ref={ref} viewBox={yard ? '0 -290 1800 1200' : '46 -110 1708 1032'} className={className} overflow={yard ? 'visible' : undefined} role="img" aria-label={label}>
      {/* Matahari terbit di balik atap, sama seperti gagasan di logo */}
      {yard && (
        <g transform={`translate(1290 ${40 - v.sun * 160})`} opacity={clamp(v.sun * 3)}>
          {lines(12, (i) => <path key={i} d="M0 -124V-156" stroke="#FFC94D" strokeWidth={15} strokeLinecap="round" transform={`rotate(${i * 30 + f * 0.3})`} />)}
          <circle r={96} fill="#FFD66B" stroke={C.ink} strokeWidth={8} />
          <path d="M-36 -20q12 -15 24 0M12 -20q12 -15 24 0M-24 8q24 24 48 0" stroke={C.ink} strokeWidth={7} strokeLinecap="round" fill="none" />
        </g>
      )}
      {yard && <><Tree f={f} x={92} s={0.98} i={1} /><Tree f={f} x={1716} s={0.8} i={2} /></>}

      <Wall x={150} w={1500} />
      <g transform="translate(190 0)">
        <Rays o={v.sun} />
        <WindowWall f={f} open={v.open} curtain={v.open} sun={v.sun} />
      </g>
      <Decor />
      <Wind f={f} o={part(v.open, 0.45, 0.9)} />
      <Sofa x={1300} w={440} />
      <Plant f={f} x={1586} y={896} s={1.05} />
      <Posts />
      <Person f={f} x={400} look={FAMILY.mother} face={0.85} mood={mood} seed={3} right={mix([88, -146], [118, -330], reach)} />
      <Person f={f} x={1118} look={FAMILY.son} face={-0.6} mood={mood} seed={1} mask={v.mask} right={v.happy > 0.55 ? [112, -330 + wave] : undefined} />
      <Person f={f} x={1316} look={FAMILY.sister} face={-0.7} mood={mood} seed={2} mask={v.mask} />
      <Smoke f={f} o={v.smoke} x={1500} y={720} />
      {gloom > 0.01 && <rect x={150} y={250} width={1500} height={642} fill="#2A2C52" opacity={gloom} />}
      {GERMS.map(([x, y], i) => {
        const s = clamp(v.germs * GERMS.length - i)
        return <Germ key={i} f={f} i={i} x={x + (1 - s) * 360} y={y - (1 - s) * 60} s={s * (0.74 + rand(i) * 0.3)} />
      })}

      <Roof />
    </svg>
  )
}

/* ------------------------------------------------------------ Ikon fakta */

const KpiCalendar = () => (
  <g>
    <Box x={8} y={26} w={184} h={148} r={16} fill={C.white} sw={6} />
    <path d="M11 66V42Q11 29 24 29H176Q189 29 189 42V66Z" fill={C.tomato} stroke={C.ink} strokeWidth={6} />
    {[56, 144].map((x) => <g key={x}><path d={`M${x} 16V40`} stroke={C.ink} strokeWidth={15} strokeLinecap="round" /><path d={`M${x} 16V40`} stroke="#C9D3DA" strokeWidth={6} strokeLinecap="round" /></g>)}
    {lines(14, (i) => {
      const x = 29 + (i % 7) * 23.6
      const y = 98 + Math.floor(i / 7) * 40
      return <path key={i} d={`M${x - 6} ${y - 7}l12 14m0 -14l-12 14`} stroke={C.tomato} strokeWidth={6} strokeLinecap="round" />
    })}
  </g>
)

export function KpiArt({ index, className }) {
  return (
    <svg viewBox="4 8 196 168" className={className} aria-hidden="true">
      {index === 0 && <g transform="translate(18 26) scale(.84)"><KpiCalendar /></g>}
      {index === 1 && <g transform="translate(-47 -12) scale(.263)"><WindowWall f={30} open={1} curtain={1} sun={1} /></g>}
      {index === 2 && <g transform="translate(-1015 2) scale(.19)"><Puskesmas f={0} open={0} /></g>}
    </svg>
  )
}

/* ----------------------------------------------------------- Halaman rumah */

const PETALS = ['#FFFDF6', '#FFC94D', '#FF9FB2']
const Flower = ({ x, y, color, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={C.ink} strokeWidth={2.4}>
    <path d="M0 0V-20M0 -6q9 -2 11 -9" stroke="#2F9E57" strokeWidth={3.6} strokeLinecap="round" fill="none" />
    {lines(5, (i) => <circle key={i} cx={Math.sin(i * 1.257) * 6.5} cy={-25 - Math.cos(i * 1.257) * 6.5} r={4.8} fill={color} />)}
    <circle cy={-25} r={3.8} fill={color === '#FFC94D' ? '#EF6A4C' : '#FFC94D'} />
  </g>
)
const Tuft = ({ x, y, s = 1, ink = false }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-13 2Q-11 -8 -17 -15 -7 -11 -5 -4 -5 -15 1 -23 5 -13 5 -4 9 -12 17 -14 12 -7 13 2Z" fill="#6CCB7B" stroke={ink ? C.ink : '#4BB063'} strokeWidth={2.6} strokeLinejoin="round" />
)
const Fence = ({ from, to }) => (
  <g>
    {[-36, -16].map((y) => <rect key={y} x={from} y={y} width={to - from} height={8} fill="#F3EBDA" stroke={C.ink} strokeWidth={2.6} />)}
    {lines(Math.floor((to - from) / 30), (i) => <path key={i} d={`M${from + 7 + i * 30} 2V-42l8 -9 8 9V2Z`} fill={C.white} stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />)}
  </g>
)

/** Rumput, bunga, dan pagar. Titik x = 0 selalu di tengah layar, jadi pas di semua lebar. */
export function Yard({ className }) {
  return (
    <svg viewBox="-1300 0 2600 215" width="2600" height="215" overflow="visible" className={className} aria-hidden="true">
      <g className="hidden lg:block"><Fence from={-1300} to={-100} /><Fence from={690} to={1290} /></g>
      <path d="M-1300 0H1300V184C1080 218 860 176 610 194S140 214 -110 196 -560 174 -800 196 -1130 204 -1300 182Z" fill="#BFF0CF" />
      <path d="M-1300 74C-1040 44 -760 104 -460 76S120 48 420 82 960 100 1300 62V184C1080 218 860 176 610 194S140 214 -110 196 -560 174 -800 196 -1130 204 -1300 182Z" fill="#A6E6BB" />
      <path d="M-1300 0H1300" stroke={C.ink} strokeWidth={3} />
      <g className="hidden sm:block">{lines(34, (i) => <Tuft key={i} x={-1290 + i * 78 + rand(i) * 34} y={3} s={0.7 + rand(i + 3) * 0.4} ink />)}</g>
      {lines(30, (i) => <Tuft key={i} x={-1270 + i * 87 + rand(i + 7) * 40} y={44 + rand(i * 5) * 98} s={0.7 + rand(i) * 0.35} />)}
      {lines(26, (i) => {
        const x = -1280 + i * 101 + rand(i + 11) * 50
        // kosongkan tempat papan kayu
        if (x > -200 && x < 580) return null
        return <Flower key={i} x={x} y={52 + rand(i * 3 + 2) * 92} s={0.9 + rand(i) * 0.3} color={PETALS[i % 3]} />
      })}
    </svg>
  )
}

/* ------------------------------------------------------- Tokoh di halaman Materi */

const pull = (base, pairs) =>
  pairs.reduce(([x, y], [w, to]) => [x + (to[0] - base[0]) * w, y + (to[1] - base[1]) * w], base)
const pop = (w) => `scale(${Math.max(0.001, w)})`

const Drops = ({ f, w }) => (
  <g opacity={w}>
    {lines(6, (i) => {
      const p = ((f + i * 17) % 100) / 100
      const side = i % 2 ? 1 : -1
      return (
        <path key={i} transform={`translate(${side * (96 + rand(i) * 34)} ${-470 + p * 190}) scale(${0.7 + rand(i + 2) * 0.4})`} opacity={Math.min(1, p * 7, (1 - p) * 5)} d="M0 -26C-20 0 -18 20 0 20S20 0 0 -26Z" fill="#9EDDF2" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
      )
    })}
  </g>
)

/** Paman dengan empat tanda awal TBC. */
const Gejala = ({ f, v, step }) => (
  <>
    <g transform={`translate(196 -520) rotate(4) ${pop(v.a)}`}><g transform="translate(-100 -92)"><KpiCalendar /></g></g>
    <g transform={`translate(196 -500) rotate(${22 + Math.sin(f / 9) * 3}) ${pop(v.b * 1.25)}`}>
      <Ink d="M-17 -84a17 17 0 0 1 34 0V14a33 33 0 1 1 -34 0Z" fill="#fff" />
      <circle cy={42} r={20} fill={C.tomato} />
      <path d={`M0 42V${-30 - Math.abs(Math.sin(f / 14)) * 34}`} stroke={C.tomato} strokeWidth={13} strokeLinecap="round" />
    </g>
    <g transform={`translate(190 -540) ${pop(v.c)}`}>
      <Ink d="M20 -74A78 78 0 1 0 74 26A62 62 0 0 1 20 -74Z" fill="#FFE27A" w={8} />
      {[[62, -52, 9], [96, -6, 6], [34, -14, 6]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + Math.sin(f / 9 + i) * 1.6} fill="#FFFDF6" />)}
    </g>
    {v.d > 0.02 && (
      <g transform={`translate(0 ${(1 - v.d) * 60})`} opacity={v.d}>
        <Box x={-120} y={-10} w={240} h={52} r={16} fill="#BFE6F0" />
        <path d="M-30 30a30 22 0 0 1 60 0Z" fill="#fff" stroke={C.ink} strokeWidth={5} />
        <path d="M0 30V14" transform={`rotate(${18 - v.d * 52 + Math.sin(f / 8) * 4} 0 30)`} stroke={C.tomato} strokeWidth={5} strokeLinecap="round" />
      </g>
    )}
    <g transform={`translate(0 ${-10 * v.d}) scale(${1 - v.d * 0.1} 1)`}>
      <Person f={f} x={0} y={0} look={FAMILY.uncle} face={0.5} seed={4} mood={['cough', 'sad', 'sad', 'worry'][step]} left={pull([-90, -126], [[v.a, [-14, -205]], [v.b, [-20, -196]], [v.d, [-30, -160]]])} right={pull([90, -126], [[v.d, [34, -164]]])} />
      {v.b > 0.02 && <g opacity={v.b * 0.75} fill="#EF6A4C"><ellipse cx={-48} cy={-346} rx={19} ry={12} /><ellipse cx={62} cy={-346} rx={19} ry={12} /></g>}
    </g>
    <Drops f={f} w={v.c} />
  </>
)

/** Anak dengan empat langkah etika batuk. */
const Etika = ({ f, v, step }) => {
  const toss = ((f % 96) / 96) * 1.5
  const t = Math.min(1, toss)
  const rub = Math.sin(f * 0.5) * 9
  return (
    <>
      <g transform={`translate(214 0) ${pop(v.b)}`}>
        <Ink d="M-58 -128H58L46 0H-46Z" fill="#58D47F" />
        <path d="M-22 -100l5 78M22 -100l-5 78M0 -100v78" stroke="#2F9E57" strokeWidth={6} strokeLinecap="round" />
        <g transform={`rotate(${toss < 0.9 ? 48 : Math.max(0, 48 - (toss - 0.9) * 190)} 64 -134)`}><Box x={-68} y={-150} w={136} h={26} r={11} fill="#3FB56B" /></g>
      </g>
      <g transform={`translate(210 0) ${pop(v.d)}`}>
        <Ink d="M-26 -168H26V0H-26Z" fill="#E5EEF2" /><Ink d="M-86 -200H86Q80 -148 0 -148T-86 -200Z" fill="#fff" />
        <Ink d="M52 -200V-286Q52 -318 18 -318T-16 -290V-280" w={30} /><path d="M52 -202V-286Q52 -318 18 -318T-16 -290V-282" stroke="#C9D3DA" strokeWidth={17} fill="none" strokeLinecap="round" />
        <path d="M-16 -276V-196" stroke="#6CC7E8" strokeWidth={16} strokeLinecap="round" /><path d="M-18 -272V-196" stroke="#E8F9FF" strokeWidth={5} strokeDasharray="18 14" strokeDashoffset={-f * 9} strokeLinecap="round" />
      </g>
      <Person
        f={f} x={-40} y={0} look={FAMILY.son} face={0.7} seed={1} mask={v.c}
        mood={step === 0 ? 'cough' : step === 1 ? 'happy' : 'joy'}
        right={pull([90, -126], [[v.a, [-52, -332]], [v.b, [136, -262]], [v.c, [116, -330 + Math.sin(f / 5) * 12]], [v.d, [214 + rub, -236]]])}
        left={pull([-90, -126], [[v.d, [150 - rub, -232]]])}
        bendR={v.a > 0.45 ? 1 : -1} armOver={v.a > 0.45 ? 'right' : undefined}
      />
      {v.b > 0.4 && toss < 1.02 && (
        <path transform={`translate(${108 + t * 104} ${-272 - Math.sin(t * Math.PI) * 120 + t * 150}) rotate(${t * 260})`} d="M-18 -13Q-2 -24 16 -13L20 7Q2 20 -17 9Z" fill="#fff" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
      )}
      {v.d > 0.3 && lines(7, (i) => {
        const p = ((f + i * 14) % 70) / 70
        return <circle key={i} cx={176 + (rand(i) - 0.5) * 130} cy={-240 - p * (110 + rand(i + 3) * 90)} r={9 + rand(i + 5) * 13} fill="#E3F7FF" stroke={C.ink} strokeWidth={4} opacity={v.d * (p > 0.85 ? 0 : 1)} />
      })}
    </>
  )
}

export function LessonScene({ kind, step, label, className }) {
  const ref = useRef(null)
  const { f, v } = useScene(ref, { a: +(step === 0), b: +(step === 1), c: +(step === 2), d: +(step === 3) })
  const Scene = kind === 'etika' ? Etika : Gejala
  const night = kind === 'etika' ? 0 : v.c
  return (
    <svg ref={ref} viewBox="-340 -690 680 740" className={className} role="img" aria-label={label}>
      <circle cx={0} cy={-320} r={318} fill={kind === 'etika' ? '#DDF8E8' : '#FFFFFF'} />
      {night > 0.01 && <circle cx={0} cy={-320} r={318} fill="#8FA6DE" opacity={night} />}
      <Scene f={f} v={v} step={step} />
    </svg>
  )
}
