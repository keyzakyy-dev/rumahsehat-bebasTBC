import React from 'react'
import { AbsoluteFill, useCurrentFrame } from 'remotion'
import './world/fonts'
import { Calendar, CloudWipe, Droplets, Heart, makeCamera, Stamp, Star, StepSign, Symptom } from './world/Fx'
import type { CameraKey } from './world/Fx'
import { between, Box, C, FLOOR, FONT, Grain, Ink, kf, rand, sp } from './world/ink'
import { Banner, Billboard, useLogos } from './world/Logos'
import { FAMILY, Person } from './world/Person'
import { FamilyDecor, HangingSign, HouseShell, Lamp, Lettering, LivingDecor, Outdoors, Plant, Pop, Puskesmas, WindowWall } from './world/Places'

/** Materi 01: Kenali 4 Tanda Awal TBC. 53 detik, 30 fps; frame mengikuti kata pada narasi asli. */
export const MATERI1_FRAMES = 1590

const CAMERA: CameraKey[] = [
  [0, -640, 575, 1.5], [20, -640, 575, 1.57], [56, 1130, 555, 1.02], [120, 1200, 560, 1.12], [150, 1200, 560, 1.12],
  [172, 1130, 540, 1.3], [240, 1140, 540, 1.34], [264, 1120, 560, 1.0], [372, 1110, 560, 1.0], [432, 1180, 560, 1.06],
  [462, 1180, 580, 1.5], [548, 1190, 580, 1.56], [566, 1370, 560, 1.12], [652, 1360, 560, 1.12], [676, 1290, 575, 1.42],
  [806, 1310, 575, 1.5], [807, 3640, 575, 1.12], [850, 3640, 575, 1.36], [984, 3640, 570, 1.44], [985, 2330, 575, 1.2],
  [1090, 2330, 575, 1.3], [1122, 2730, 580, 1.5], [1176, 2735, 580, 1.54], [1177, 1200, 560, 1.0], [1290, 1210, 570, 1.24],
  [1356, 1210, 570, 1.34], [1361, 1210, 570, 1.34], [1362, 5000, 550, 0.92], [1412, 5440, 550, 0.94], [1470, 5440, 560, 1.0],
  [1498, 5430, 585, 1.22], [1530, 5430, 585, 1.24], [1566, 4930, 392, 0.7], [1589, 4930, 390, 0.71],
]
const camera = makeCamera(CAMERA)
type Pt = [number, number]
const mix = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const lin = (n: number) => n

/** Kalender dinding: silangnya bertambah tiap hari. */
const WallCalendar: React.FC<{ f: number; x: number; y: number }> = ({ f, x, y }) => {
  const day = Math.floor(kf(f, [46, 118], [3, 16.5], lin))
  return (
    <g transform={`translate(${x} ${y})`}>
      <Box x={-112} y={0} w={224} h={224} r={12} fill={C.white} />
      <path d="M-109 52V14Q-109 3 -98 3H98Q109 3 109 14V52Z" fill={C.tomato} stroke={C.ink} strokeWidth={6} />
      {[-60, 0, 60].map((a) => <Ink key={a} d={`M${a} -12V18`} w={10} />)}
      {Array.from({ length: 21 }, (_, i) => (
        <g key={i} transform={`translate(${-84 + (i % 7) * 28} ${84 + Math.floor(i / 7) * 48})`}>
          <rect x={-11} y={-17} width={22} height={34} rx={5} fill={i < day ? '#FFD9CC' : '#EFE3CB'} />
          {i < day && <path d="M-7 -8L7 8M7 -8L-7 8" stroke={C.tomato} strokeWidth={5} strokeLinecap="round" transform={`scale(${sp(f, 46 + (i - 3) * 5.33, 9, 260) || 1})`} />}
        </g>
      ))}
      {day >= 14 && <circle cx={84} cy={132} r={24 * Math.max(0.01, sp(f, 107, 8, 200))} fill="none" stroke={C.tomato} strokeWidth={7} />}
    </g>
  )
}

/** Termometer besar; suhunya naik-turun untuk "hilang timbul". */
const Thermo: React.FC<{ x: number; y: number; heat: number; s: number }> = ({ x, y, heat, s }) => (
  <g transform={`translate(${x} ${y}) scale(${Math.max(0.001, s)}) rotate(5)`}>
    <Ink d="M-34 -190a34 34 0 0 1 68 0V60a62 62 0 1 1 -68 0Z" fill={C.white} w={9} />
    <circle cy={112} r={42} fill={C.tomato} />
    <path d={`M0 112V${40 - heat * 210}`} stroke={C.tomato} strokeWidth={27} strokeLinecap="round" />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M34 ${20 - i * 46}h${i % 2 ? 20 : 32}`} stroke={C.ink} strokeWidth={7} strokeLinecap="round" />)}
    <path d="M-15 -180V30" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} />
  </g>
)

const Bedroom: React.FC<{ f: number; children: React.ReactNode }> = ({ f, children }) => {
  const min = (f - 810) * 0.9
  return (
    <g>
      <Lamp x={3130} on={0} />
      <g transform="translate(3230 400)">
        <circle r={62} fill={C.wood} stroke={C.ink} strokeWidth={7} /><circle r={45} fill={C.white} stroke={C.ink} strokeWidth={5} />
        <path d="M0 0V-24" stroke={C.ink} strokeWidth={8} strokeLinecap="round" transform={`rotate(${60 + min / 12})`} /><path d="M0 0V-33" stroke={C.tomato} strokeWidth={5} strokeLinecap="round" transform={`rotate(${min * 2})`} />
      </g>
      {/* ranjang tampak depan */}
      <Box x={3350} y={470} w={580} h={400} r={44} fill={C.wood} /><Grain x={3370} y={490} w={540} h={190} n={4} seed={11} />
      <Box x={3318} y={450} w={48} h={446} r={18} fill={C.dark} /><Box x={3914} y={450} w={48} h={446} r={18} fill={C.dark} />
      <Box x={3480} y={545} w={320} h={190} r={62} fill={C.white} />
      <clipPath id="kasur"><rect x={3000} y={200} width={1300} height={640} /></clipPath>
      <g clipPath="url(#kasur)">{children}</g>
      <path d="M3372 800Q3400 762 3470 768H3810Q3880 762 3908 800V884H3372Z" fill="#4DB3A5" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      <path d="M3378 800Q3404 770 3470 776H3810Q3876 770 3902 800V822Q3640 806 3378 822Z" fill="#F3FBF8" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
      {[3490, 3610, 3730, 3830].map((x, i) => <path key={x} d={`M${x} 834q${i % 2 ? 10 : -10} 22 0 42`} stroke="#37998B" strokeWidth={7} fill="none" strokeLinecap="round" />)}
    </g>
  )
}

const NightSky: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-1000} y={-1500} width={9000} height={4000} fill="#1F2C6B" opacity={0.33} />
    <g>
      <rect x={4010} y={330} width={230} height={270} rx={8} fill={C.ink} /><rect x={4020} y={340} width={210} height={250} fill="#2C3A78" />
      <circle cx={4150} cy={410} r={38} fill="#FFE9A8" /><circle cx={4166} cy={399} r={33} fill="#2C3A78" />
      {[[4050, 380], [4070, 500], [4190, 520], [4110, 550], [4205, 460]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4 + Math.sin(f / 9 + i * 2) * 1.6} fill="#FFF4D9" />)}
      <path d="M4125 340V590M4020 465H4230" stroke={C.wood} strokeWidth={13} /><rect x={4015} y={335} width={220} height={260} rx={8} fill="none" stroke={C.wood} strokeWidth={17} />
    </g>
    <radialGradient id="lampu"><stop offset="0" stopColor="#FFE3A0" stopOpacity="0.75" /><stop offset="1" stopColor="#FFE3A0" stopOpacity="0" /></radialGradient><circle cx={3130} cy={490} r={470} fill="url(#lampu)" /><Ink d="M3078 392H3182L3216 512H3044Z" fill="#FFEFC2" />
  </g>
)

const Dining: React.FC<{ f: number; push: number }> = ({ f, push }) => (
  <g>
    <Ink d="M2300 250V330" w={9} /><path d="M2210 402Q2214 326 2300 326T2390 402Z" fill={C.sun} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" /><circle cx={2300} cy={408} r={17} fill="#FFF4D9" stroke={C.ink} strokeWidth={6} />
    <Box x={2086} y={764} w={428} h={122} r={8} fill="#F7C9B8" /><path d="M2092 812H2508" stroke="#fff" strokeWidth={14} opacity={0.8} />
    <Box x={2062} y={738} w={476} h={34} r={14} fill={C.woodHi} />
    <g transform={`translate(${2330 + push * 86} 738)`}>
      <ellipse cy={-8} rx={92} ry={19} fill={C.white} stroke={C.ink} strokeWidth={7} />
      <Ink d="M-56 -16Q-48 -68 -6 -68T42 -16Z" fill="#fff" /><circle cx={34} cy={-31} r={22} fill="#FFFDF6" stroke={C.ink} strokeWidth={6} /><circle cx={34} cy={-33} r={10} fill={C.sun} />
      <Ink d="M-66 -18q-10 -26 12 -34 6 18 -2 34Z" fill="#7CCB6E" w={5} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-28 + i * 24} -86q-9 -14 0 -26t0 -26`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={(0.45 + Math.sin(f / 9 + i) * 0.35) * (1 - push)} />)}
    </g>
    <g transform="translate(2112 738)"><Ink d="M-25 -72H25L19 0H-19Z" fill="#D9F2FA" /><path d="M-18 -38H18L15 -7H-15Z" fill="#8FD0EA" /></g>
  </g>
)

const Scale: React.FC<{ f: number }> = ({ f }) => {
  const down = kf(f, [1118, 1164], [0, 1])
  return (
    <g>
      <Box x={2598} y={868} w={184} h={30} r={12} fill="#C9E8F2" />
      <g transform={`translate(2872 ${470 + Math.sin(f / 20) * 3}) scale(${Math.max(0.001, sp(f, 1104, 10, 160))})`}>
        <circle r={86} fill={C.white} stroke={C.ink} strokeWidth={10} />
        <path d="M-52 22A56 56 0 0 1 -28 -49" stroke={C.tomato} strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M-6 -56A56 56 0 0 1 52 22" stroke={C.leaf} strokeWidth={15} fill="none" strokeLinecap="round" />
        <g transform={`rotate(${38 - down * 92 + Math.sin(f / 4) * 1.6})`}><Ink d="M0 10V-46" w={12} /></g><circle r={11} fill={C.ink} />
        <text y={58} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill={C.ink}>kg</text>
      </g>
      <g transform={`translate(2872 ${622 + Math.abs(Math.sin(f / 9)) * 18}) scale(${Math.max(0.001, sp(f, 1124, 9, 170))})`}><Ink d="M-22 -48H22V2H48L0 54 -48 2H-22Z" fill={C.tomato} w={8} /></g>
    </g>
  )
}

const TANDA: { kind: 'cough' | 'fever' | 'sweat' | 'weight'; label: string; at: number }[] = [
  { kind: 'cough', label: 'Batuk', at: 282 }, { kind: 'fever', label: 'Demam', at: 291 }, { kind: 'sweat', label: 'Keringat', at: 300 }, { kind: 'weight', label: 'Berat turun', at: 309 },
]

export const MateriGejalaVideo: React.FC = () => {
  const f = useCurrentFrame()
  const logos = useLogos()
  if (!logos) return null
  const cam = camera(f)
  const see = (a: number, b: number) => cam.x + 1000 / cam.z > a && cam.x - 1000 / cam.z < b

  // ---- Ruang tamu ----
  const evening = kf(f, [664, 690], [0, 1]) * (f < 807 ? 1 : 0)
  // demam hilang timbul: naik, reda, naik lagi
  const heat = kf(f, [676, 716, 740, 752, 768, 788, 806], [0.1, 0.35, 0.95, 0.95, 0.25, 0.95, 0.95])
  const hot = evening * kf(heat, [0.45, 0.85], [0, 1])
  const tissue = kf(f, [508, 524], [0, 1]) * (1 - kf(f, [556, 568], [0, 1]))
  const coughing = f < 150 || (f >= 455 && f < 652)
  const think = between(f, 176, 246, 11)
  const care = f >= 1177
  const near = kf(f, [1262, 1296], [0, 1])
  const mask = sp(f, 1322, 10, 170)
  const momIn = kf(f, [364, 412], [0, 1])
  const son: Pt = [1190, 900]
  const sonMood = coughing || tissue > 0.4 ? 'cough' : care ? (near > 0.5 ? 'happy' : 'worry') : f < 262 ? 'worry' : f < 450 ? 'calm' : hot > 0.4 ? 'sad' : evening > 0.5 ? 'calm' : 'worry'

  // ---- Makan & timbangan ----
  const push = kf(f, [1028, 1052], [0, 1])
  const tired = kf(f, [1062, 1082], [0, 1])

  // ---- Puskesmas ----
  const go = kf(f, [1361, 1428], [0, 1], lin)
  const back = kf(f, [1530, 1572], [0, 1])
  const heal = sp(f, 1498, 9, 140)
  const hop = f > 1500 && f < 1532 ? Math.abs(Math.sin((f - 1500) / 6)) * 58 : 0
  const cheer = (d: number) => (f > 1572 ? Math.abs(Math.sin((f - 1572 + d) / 6)) * 24 : 0)
  const walking = (go > 0 && go < 1) || (back > 0 && back < 1) ? 1.3 : 0
  const outdoors = f >= 1362

  return (
    <AbsoluteFill style={{ backgroundColor: '#A9E2F5' }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <g transform={`translate(960 540) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>
          <Outdoors f={f} day={1} />
          {see(-1200, -60) && f < 80 && <Billboard f={f} x={-640} logos={logos} />}
          {see(-200, 4500) && <HouseShell f={f} />}

          {/* ===== Ruang tamu ===== */}
          {see(-50, 1990) && !outdoors && (
            <g>
              <LivingDecor f={f} simbol={logos.simbol} />
              <WindowWall f={f} open={1} curtain={1} sun={1} />
              <WallCalendar f={f} x={1420} y={312} />
              {evening > 0 && <rect x={332} y={332} width={476} height={296} fill="#F08A4B" opacity={evening * 0.5} />}

              <Person f={f} x={son[0] + (evening > 0.5 ? Math.sin(f * 1.7) * 3.2 * hot : 0)} look={FAMILY.son} seed={1} mask={mask}
                face={f < 150 ? 0.5 : f >= 366 && f < 452 ? 0.8 : care ? 0.55 : evening ? 0.15 : 0.35} mood={sonMood}
                left={evening > 0.05 ? mix([-90, -126], [18, -214], evening) : tissue > 0 ? mix([-90, -126], [6, -322], tissue) : coughing ? [-12, -206] : think > 0.05 ? undefined : undefined}
                right={evening > 0.05 ? mix([90, -126], [-20, -196], evening) : think > 0.05 ? mix([90, -126], [66, -306], Math.min(1, think)) : undefined}
                armOver={tissue > 0.02 ? 'left' : undefined}
                leftItem={tissue > 0.05 ? <Ink d="M-30 -26Q-6 -40 28 -24L34 10Q4 28 -30 14Z" fill="#fff" w={6} /> : undefined} />

              {/* selimut dan rona demam */}
              {evening > 0.02 && (
                <g opacity={evening}>
                  <g transform={`translate(${son[0] + Math.sin(f * 1.7) * 3.2 * hot} 900)`}>
                    <path d="M-46 -286C-104 -272 -124 -200 -126 -96Q-84 -76 -44 -92C-58 -160 -54 -220 -22 -262Z" fill="#8E7CC3" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
                    <path d="M46 -286C104 -272 124 -200 126 -96Q84 -76 44 -92C58 -160 54 -220 22 -262Z" fill="#8E7CC3" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
                    {[-88, 88].map((a) => <path key={a} d={`M${a} -200V-112`} stroke="#B9A9E6" strokeWidth={8} strokeLinecap="round" />)}
                    {[[-50, -344, 24, 15], [58, -344, 24, 15], [6, -397, 44, 10]].map(([a, b, c, d]) => <ellipse key={a} cx={a} cy={b} rx={c} ry={d} fill="#F0563B" opacity={hot * 0.5} />)}
                    {[-1, 0, 1].map((k) => <path key={k} d={`M${k * 58} -486q-14 -18 0 -36t0 -36`} stroke={C.tomato} strokeWidth={10} fill="none" strokeLinecap="round" opacity={hot * (0.6 + Math.sin(f / 5 + k) * 0.4)} />)}
                  </g>
                </g>
              )}
              {f < 150 && <Droplets f={f} x={1226} y={562} dir={1} reach={250} from={52} to={140} />}
              {f >= 455 && f < 512 && <Droplets f={f} x={1226} y={562} dir={1} reach={230} from={462} to={498} />}

              {/* ibu dan kakak datang mendampingi */}
              {((f >= 362 && f < 660) || care) && (
                <Person f={f} x={care ? 1560 - near * 110 : 1960 - momIn * 400} look={FAMILY.mother} seed={3} face={-0.85} walk={(!care && momIn > 0 && momIn < 1) || (near > 0 && near < 1) ? 1 : 0}
                  mood={care ? (near > 0.4 ? 'happy' : 'worry') : f > 452 ? 'worry' : 'talk'} mask={care ? mask : 0} left={care && near > 0 ? mix([-90, -126], [-140, -232], near) : f > 412 && f < 452 ? [-126, -226 + Math.sin(f / 5) * 10] : undefined} />
              )}
              {care && <Person f={f} x={760 + near * 175} look={FAMILY.sister} seed={2} face={0.85} walk={near > 0 && near < 1 ? 1 : 0} mood={near > 0.4 ? 'happy' : 'worry'} mask={mask} right={near > 0 ? mix([90, -126], [134, -222], near) : undefined} />}
              {care && Array.from({ length: 8 }, (_, i) => {
                const p = (f - 1284 - i * 3) / 40
                return p > 0 && p < 1 ? <g key={i} transform={`translate(${1190 + (rand(i) - 0.5) * 460 + Math.sin(p * 6 + i) * 18} ${430 - p * 170})`} opacity={p > 0.75 ? (1 - p) * 4 : 1}><Heart s={(0.5 + rand(i + 2) * 0.5) * Math.min(1, p * 6)} /></g> : null
              })}

              {/* gelembung pikiran: cuma masuk angin? */}
              {think > 0.01 && (
                <g transform={`translate(1430 380) scale(${think})`}>
                  <circle cx={-150} cy={118} r={13} fill={C.white} stroke={C.ink} strokeWidth={6} /><circle cx={-118} cy={86} r={21} fill={C.white} stroke={C.ink} strokeWidth={7} />
                  <path d="M-150 50C-222 46 -220 -50 -144 -56 -126 -124 -20 -130 14 -84 64 -124 156 -90 150 -28 212 -20 206 52 144 52Z" fill={C.white} stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
                  <path d="M-104 -22H-6c32 0 32 -42 4 -42 -13 0 -21 8 -21 17M-104 8H44c36 0 36 46 5 46 -14 0 -22 -8 -23 -18M-84 34H-10" stroke="#6CB8D9" strokeWidth={13} fill="none" strokeLinecap="round" transform="translate(0 -8)" />
                  <text x={104} y={4} fontFamily={FONT} fontWeight={800} fontSize={88} fill={C.ink} textAnchor="middle">?</text>
                  {f >= 224 && <Stamp s={sp(f, 224, 9, 230) * 1.35} />}
                </g>
              )}
              <Thermo x={1560} y={620} heat={heat} s={between(f, 716, 800, 10)} />
              {f >= 372 && f < 446 && Array.from({ length: 2 }, (_, i) => {
                const p = ((f - 372 + i * 37) % 74) / 74
                return <path key={i} d={`M${1370 - 420 - p * 60} 890A${420 + p * 60} ${470 + p * 60} 0 0 1 ${1370 + 420 + p * 60} 890`} fill="none" stroke={C.leaf} strokeWidth={14} strokeLinecap="round" strokeDasharray="4 34" opacity={Math.sin(p * Math.PI) * 0.95} />
              })}
              {evening > 0 && <rect x={0} y={250} width={1960} height={768} fill="#F2873E" opacity={evening * 0.16} />}
            </g>
          )}

          {/* ===== Meja makan dan timbangan ===== */}
          {f >= 985 && f < 1177 && (
            <g>
              {f < 1128 && (
                <Person f={f} x={2270} y={908} look={FAMILY.son} seed={1} face={0.25 + tired * 0.3} mood={tired > 0.5 ? 'sad' : f < 1004 ? 'calm' : 'worry'} lean={tired * 4}
                  left={mix([-90, -126], [-94, -334], kf(f, [1000, 1016], [0, 1]))} right={mix([112, -176], [128, -190], push)} />
              )}
              <Dining f={f} push={push} />
              {f >= 1100 && <Person f={f} x={2690} y={872} look={FAMILY.son} seed={4} face={0.75} mood="worry" />}
              <Scale f={f} />
              {tired > 0 && f < 1120 && [0, 1, 2].map((i) => { const p = ((f - 1064 + i * 16) % 48) / 48; return <Star key={i} x={2270 + Math.cos(f / 9 + i * 2.1) * 92} y={462 + Math.sin(f / 9 + i * 2.1) * 20} s={0.42 * tired * (0.8 + p * 0.3)} r={f * 4} /> })}
            </g>
          )}

          {/* ===== Kamar tidur malam hari ===== */}
          {f >= 807 && f < 985 && (
            <g>
              <Bedroom f={f}>
                <Person f={f} x={3640} y={958} look={FAMILY.son} seed={1} face={0.1} mood={f < 838 ? 'calm' : 'worry'} right={mix([96, -150], [58, -406 + Math.sin(f / 6) * 5], kf(f, [856, 872], [0, 1]))} armOver={f > 858 ? 'right' : undefined} />
              </Bedroom>
              <NightSky f={f} />
              {f >= 846 && Array.from({ length: 13 }, (_, i) => {
                const p = ((f + i * 11) % 44) / 44
                const d = i % 2 ? 1 : -1
                const x = 3640 + d * (62 + rand(i) * 46 + p * 62)
                const y = 520 + rand(i + 4) * 110 + p * p * 150 - p * 40
                return <path key={i} transform={`translate(${x} ${y}) rotate(${d * -18}) scale(${Math.min(1, p * 6) * (0.75 + rand(i + 8) * 0.5)})`} d="M0 -19C-13 -2 -13 14 0 14S13 -2 0 -19Z" fill="#9EDDF2" stroke={C.ink} strokeWidth={5} opacity={p > 0.8 ? (1 - p) * 5 : 1} />
              })}
            </g>
          )}

          {/* ===== Puskesmas ===== */}
          {outdoors && (
            <g>
              <FamilyDecor f={f} warm={1} />
              <Banner f={f} at={1540} x={4905} y={104} w={810} h={262} ground={FLOOR} logos={logos} />
              <Puskesmas f={f} open={kf(f, [1404, 1426], [0, 1])} />
              <Person f={f} x={5790} y={FLOOR + 14} look={FAMILY.nurse} face={-0.8} mood={f > 1494 ? 'joy' : 'talk'} seed={6} left={f < 1470 ? [-128, -330 + Math.sin(f / 3.5) * 22] : undefined} />
              <Person f={f} x={4640} y={FLOOR + 26} look={FAMILY.sister} face={f < 1540 ? 0.8 : 0.1} mood="joy" seed={2} hop={cheer(0)} right={f < 1540 ? [122, -340 + Math.sin(f / 4) * 24] : [110, -365]} />
              <Person f={f} x={4820} y={FLOOR + 30} look={FAMILY.uncle} face={f < 1540 ? 0.8 : 0} mood="joy" seed={4} hop={cheer(5)} left={f > 1560 ? [-112, -365] : undefined} />
              <Person f={f} x={4990 + go * 330 - back * 320} y={FLOOR + 34} look={FAMILY.mother} face={back === 1 ? 0 : back > 0 ? -0.8 : 0.8} mood={f > 1494 ? 'joy' : 'happy'} seed={3} walk={walking} mask={f < 1500 ? 1 : 1 - heal} hop={cheer(9)} />
              <Person f={f} x={5170 + go * 330 - back * 320} y={FLOOR + 38} look={FAMILY.son} face={back === 1 ? -0.1 : back > 0 ? -0.8 : 0.8} seed={1} walk={walking} mask={1 - heal} hop={hop + cheer(13)}
                mood={heal > 0.3 ? 'joy' : 'calm'} left={hop || f > 1572 ? [-118, -368] : undefined} right={hop || f > 1572 ? [118, -368] : undefined} />
              {f >= 1500 && f < 1548 && Array.from({ length: 12 }, (_, i) => {
                const p = kf(f, [1500 + (i % 3) * 4, 1542], [0, 1], (n) => 1 - (1 - n) ** 2.4)
                const a = i * 0.524
                return <Star key={i} x={5490 + Math.cos(a) * p * 360} y={540 + Math.sin(a) * p * 270} s={(1 - p * p) * (0.55 + rand(i) * 0.7)} r={p * 260} fill={[C.sun, C.leaf, '#F59CB5'][i % 3]} />
              })}
            </g>
          )}

          {/* ===== Kata kunci di dekat objek ===== */}
          <Pop f={f} at={186} out={222} x={1560} y={575} size={50}>Masuk angin?</Pop>
          <Pop f={f} at={228} out={250} x={1545} y={575} size={42} fill={C.tomato}>Jangan disepelekan!</Pop>
          <Pop f={f} at={372} out={440} x={1370} y={330} size={66} fill={C.leaf}>Lindungi keluarga</Pop>
          <Pop f={f} at={522} out={554} x={1420} y={420} size={50} fill={C.sun}>Batuk berdahak</Pop>
          <Pop f={f} at={760} out={798} x={1735} y={520} size={44} fill={C.sun} rot={3}>hilang timbul</Pop>
          <Pop f={f} at={862} out={914} x={3640} y={392} size={56} fill="#9EDDF2">Keringat banyak</Pop>
          <Pop f={f} at={922} out={972} x={3640} y={392} size={52} fill={C.sun} rot={3}>padahal hanya tidur</Pop>
          <Pop f={f} at={1030} out={1060} x={2620} y={470} size={50} fill={C.sun}>Tidak nafsu makan</Pop>
          <Pop f={f} at={1064} out={1098} x={2620} y={470} size={50} fill={C.sun}>Mudah lelah</Pop>
          <Pop f={f} at={1250} out={1282} x={1190} y={350} size={66} fill={C.white}>Jangan panik</Pop>
          <Pop f={f} at={1285} out={1314} x={1190} y={345} size={62} fill="#FFB3A6" rot={3}>Jangan menjauh</Pop>
          <Pop f={f} at={1322} out={1350} x={1190} y={345} size={62} fill={C.leaf}>Pakai masker</Pop>
          <Pop f={f} at={1407} out={1470} x={6120} y={540} size={110} fill={C.sun} rot={8}>GRATIS</Pop>
          <Pop f={f} at={1503} out={1536} x={5230} y={330} size={92} fill={C.leaf}>Sembuh total!</Pop>
        </g>

        {/* ===== Lapisan layar ===== */}
        <Pop f={f} at={50} out={146} x={960} y={132} size={92} fill={C.sun}>Batuk lebih dari 2 minggu?</Pop>
        {TANDA.map((t, i) => (
          <HangingSign key={t.kind} f={f} x={285 + i * 450} at={t.at} out={350 + i * 3} w={410} y={250} h={330} swing={1.3}>
            <text x={-150} y={74} fontFamily={FONT} fontWeight={800} fontSize={62} fill={C.ink} textAnchor="middle">{i + 1}</text>
            <Lettering y={292} size={54} stroke={0.21}>{t.label}</Lettering>
          </HangingSign>
        ))}
        {TANDA.map((t, i) => <Symptom key={t.kind} f={f} at={t.at + 9} out={346} x={285 + i * 450} y={390} kind={t.kind} />)}
        <Pop f={f} at={266} out={352} x={960} y={150} size={88} fill={C.leaf}>Kenali 4 tanda awal TBC</Pop>
        <StepSign f={f} at={450} out={646} n={1} label="Batuk 2 minggu lebih" w={760} />
        <StepSign f={f} at={664} out={790} n={2} label="Demam hilang timbul" w={740} />
        <StepSign f={f} at={824} out={966} n={3} label="Keringat malam" w={620} />
        <StepSign f={f} at={994} out={1160} n={4} label="Berat badan turun" w={690} />
        <Calendar f={f} at={560} out={642} x={1420} />
        <CloudWipe f={f} at={806} /><CloudWipe f={f} at={984} /><CloudWipe f={f} at={1176} /><CloudWipe f={f} at={1361} />
        {f >= 1536 && (
          <g transform={`translate(960 ${138 + Math.sin(f / 24) * 4})`}>
            {[['Kenali lebih dini,', 1542, 0, C.white], ['TBC bisa sembuh!', 1552, 116, C.sun]].map(([t, at, dy, col]) => (
              <g key={t as string} transform={`translate(0 ${dy}) scale(${Math.max(0.001, sp(f, at as number, 10, 170))}) rotate(-1.5)`}><Lettering size={108} fill={col as string}>{t as string}</Lettering></g>
            ))}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  )
}
