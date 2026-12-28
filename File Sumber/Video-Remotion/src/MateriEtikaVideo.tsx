import React from 'react'
import { AbsoluteFill, useCurrentFrame } from 'remotion'
import './world/fonts'
import { CloudWipe, Droplets, Heart, makeCamera, Stamp, Star, StepSign } from './world/Fx'
import type { CameraKey } from './world/Fx'
import { between, Box, C, FLOOR, FONT, Ink, kf, rand, sp } from './world/ink'
import { Banner, Billboard, useLogos } from './world/Logos'
import { FAMILY, Germ, Person } from './world/Person'
import { FamilyDecor, HangingSign, HouseShell, Kitchen, Lettering, LivingDecor, Outdoors, Pop, Puskesmas, Table, WindowWall } from './world/Places'

/** Materi 02: 4 Langkah Etika Batuk. 59 detik, 30 fps; frame mengikuti kata pada narasi asli. */
export const MATERI2_FRAMES = 1770

const CAMERA: CameraKey[] = [
  [0, -690, 575, 1.2], [58, -690, 575, 1.27], [96, 1180, 560, 1.12], [178, 1190, 570, 1.3], [240, 1200, 570, 1.34],
  [262, 1230, 560, 1.06], [312, 1230, 560, 1.06], [336, 1190, 540, 1.22], [548, 1190, 540, 1.28], [574, 1230, 560, 1.0],
  [668, 1230, 560, 1.0], [728, 1240, 565, 1.1], [756, 1240, 580, 1.5], [912, 1240, 580, 1.58],
  [921, 1240, 580, 1.58], [922, 3560, 575, 1.24], [1016, 3560, 575, 1.34], [1040, 3790, 575, 1.2], [1106, 3800, 575, 1.24],
  [1107, 1360, 575, 1.2], [1226, 1370, 580, 1.3], [1262, 2320, 590, 1.4], [1336, 2320, 590, 1.5],
  [1337, 1250, 570, 1.2], [1446, 1250, 575, 1.34], [1474, 1250, 560, 1.0], [1566, 1250, 560, 1.0],
  [1604, 2150, 330, 0.415], [1652, 2150, 330, 0.405], [1653, 4930, 420, 0.66], [1690, 4930, 392, 0.71], [1769, 4930, 388, 0.735],
]
const camera = makeCamera(CAMERA)
type Pt = [number, number]
const mix = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const lin = (n: number) => n
const Tissue = <Ink d="M-30 -26Q-6 -40 28 -24L34 10Q4 28 -30 14Z" fill="#fff" w={6} />

type Kind = 'batuk' | 'pilek' | 'tenggorokan' | 'meriang' | 'tutup' | 'buang' | 'cuci' | 'masker'
const Icon: React.FC<{ kind: Kind; f: number }> = ({ kind, f }) => {
  switch (kind) {
    case 'batuk': return <Ink d="M-34 -14q18 14 0 30M-12 -26q26 26 0 54M14 -36q34 36 0 74" w={9} />
    case 'pilek': return <><Ink d="M8 -38Q-22 -4 -28 10Q-30 26 -10 24Q4 30 14 20" w={9} /><path transform={`translate(-14 ${34 + (f % 24) * 0.5})`} d="M0 -12C-9 0 -8 11 0 11S9 0 0 -12Z" fill="#9EDDF2" stroke={C.ink} strokeWidth={5} /></>
    case 'tenggorokan': return <><Ink d="M-26 -40Q-26 -6 -36 34H36Q26 -6 26 -40" fill="#F4C49C" w={7} /><circle cy={2} r={14 + Math.sin(f / 5) * 3} fill={C.tomato} /><path d="M-22 -8l10 6M22 -8l-10 6M-24 16l12 -4M24 16l-12 -4" stroke={C.tomato} strokeWidth={6} strokeLinecap="round" /></>
    case 'meriang': return <g transform="rotate(28)"><Ink d="M-11 -40a11 11 0 0 1 22 0V8a22 22 0 1 1 -22 0Z" fill="#fff" /><circle cy={25} r={13} fill={C.tomato} /><path d={`M0 25V${-6 - Math.abs(Math.sin(f / 9)) * 24}`} stroke={C.tomato} strokeWidth={9} strokeLinecap="round" /></g>
    case 'tutup': return <><Ink d="M-34 -8Q-8 -30 26 -14L36 22Q4 42 -32 26Z" fill="#fff" /><path d="M-18 4q18 -10 38 0M-16 18q16 -8 34 0" stroke="#C9BFA8" strokeWidth={5} fill="none" strokeLinecap="round" /></>
    case 'buang': return <><Ink d="M-25 -12H25L19 40H-19Z" fill={C.leaf} /><Ink d="M-34 -16H34M-10 -28H10" w={11} /></>
    case 'cuci': return <><path d="M0 -40C-26 -8 -26 18 0 18S26 -8 0 -40Z" fill="#6CC7E8" stroke={C.ink} strokeWidth={7} /><circle cx={-22} cy={28} r={11} fill="#E3F7FF" stroke={C.ink} strokeWidth={5} /><circle cx={20} cy={30} r={8} fill="#E3F7FF" stroke={C.ink} strokeWidth={5} /></>
    case 'masker': return <><path d="M-34 -10L-50 -18M34 -10L50 -18M-32 16L-46 14M32 16L46 14" stroke={C.ink} strokeWidth={6} strokeLinecap="round" /><Ink d="M-36 -16Q0 -30 36 -16L32 18Q0 40 -32 18Z" fill="#9ADCF5" /><path d="M-22 -2q22 -7 44 0M-20 11q20 6 40 0" stroke="#5BA9C9" strokeWidth={5} fill="none" strokeLinecap="round" /></>
  }
}
const Bulb: React.FC<{ f: number; kind: Kind; x: number; y: number; at: number; out: number; r?: number }> = ({ f, kind, x, y, at, out, r = 72 }) => {
  if (f < at || f > out + 9) return null
  const pulse = f > 484 && f < 552 ? 1 + Math.abs(Math.sin((f - 484) / 8)) * 0.1 : 1
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 13 + x) * 5}) scale(${Math.max(0.001, between(f, at, out, 9) * pulse)})`}>
      <circle r={r} fill={C.paper} stroke={C.ink} strokeWidth={8} /><Icon kind={kind} f={f} />
    </g>
  )
}

const Bin: React.FC<{ x: number; lid: number }> = ({ x, lid }) => (
  <g transform={`translate(${x} 912)`}>
    <ellipse cy={0} rx={104} ry={15} fill={C.ink} opacity={0.16} />
    <Ink d="M-82 -224H82L66 -4H-66Z" fill="#3FA787" w={8} />
    {[-38, 0, 38].map((a) => <path key={a} d={`M${a} -192L${a * 0.82} -38`} stroke="#2C7F68" strokeWidth={12} strokeLinecap="round" />)}
    <Box x={-30} y={-24} w={60} h={20} r={8} fill="#4B5563" sw={6} />
    <g transform={`translate(-88 -226) rotate(${-74 * lid})`}><path d="M-6 0Q0 -48 88 -52T182 0Z" fill="#58C9A2" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" /><Box x={66} y={-68} w={44} h={20} r={9} fill="#3FA787" sw={6} /></g>
  </g>
)

const STEPS: { kind: Kind; label: string }[] = [{ kind: 'tutup', label: 'Tutup' }, { kind: 'buang', label: 'Buang' }, { kind: 'cuci', label: 'Cuci' }, { kind: 'masker', label: 'Masker' }]
/** Empat papan langkah; `ok` = frame cap centang tiap papan. */
const StepBoards: React.FC<{ f: number; at: number; gap: number; out: number; ok?: number[] }> = ({ f, at, gap, out, ok }) => (
  <>
    {STEPS.map((t, i) => (
      <HangingSign key={t.kind} f={f} x={285 + i * 450} at={at + i * gap} out={out + i * 3} w={390} y={ok ? 130 : 230} h={322} swing={1.3}>
        <circle cx={0} cy={118} r={78} fill={C.paper} stroke={C.ink} strokeWidth={8} /><g transform="translate(0 118) scale(1.05)"><Icon kind={t.kind} f={f} /></g>
        <text x={-150} y={72} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={60} fill={C.ink}>{i + 1}</text>
        <Lettering y={284} size={62} stroke={0.21}>{t.label}</Lettering>
        {ok && f >= ok[i] && <g transform="translate(138 52)"><Stamp ok s={sp(f, ok[i], 9, 230)} r={46} /></g>}
      </HangingSign>
    ))}
  </>
)

export const MateriEtikaVideo: React.FC = () => {
  const f = useCurrentFrame()
  const logos = useLogos()
  if (!logos) return null
  const cam = camera(f)
  const see = (a: number, b: number) => cam.x + 1000 / cam.z > a && cam.x - 1000 / cam.z < b
  const wide = f >= 1566
  const outdoors = f >= 1653

  const living = (f < 922 || (f >= 1107 && f < 1653)) && see(-50, 1990)
  const act2 = f >= 1107 && f < 1262
  const act4 = f >= 1337
  // tangan
  const itch = kf(f, [118, 134], [0, 1]) * (1 - kf(f, [566, 584], [0, 1]))
  const tis = kf(f, [778, 800], [0, 1]) * (1 - kf(f, [842, 854], [0, 1]))
  const elb = kf(f, [856, 874], [0, 1]) * (1 - kf(f, [910, 920], [0, 1]))
  const sis = kf(f, [246, 296], [0, 1])
  const throwP = kf(f, [1168, 1192], [0, 1], lin)
  const lid = kf(f, [1148, 1160], [0, 1]) * (1 - kf(f, [1200, 1210], [0, 1]))
  const mask = sp(f, 1370, 10, 170)
  const near = kf(f, [1392, 1424], [0, 1])
  const cover = tis > 0.6 || elb > 0.6
  const sonMood = act4 ? (mask > 0.4 ? 'joy' : 'calm') : act2 ? (f > 1210 ? 'joy' : 'calm') : cover ? 'cough' : f >= 334 && f < 372 ? 'cough' : f < 250 || (f >= 318 && f < 566) ? 'worry' : 'calm'

  // telapak tangan kosong
  const palm = kf(f, [934, 950], [0, 1]) * (1 - kf(f, [990, 1004], [0, 1]))
  const go = kf(f, [1012, 1038], [0, 1])
  const touch = kf(f, [1032, 1044], [0, 1])
  const wash = kf(f, [1262, 1276], [0, 1])
  const water = kf(f, [1306, 1314], [0, 1])

  const cheer = (d: number) => (f > 1690 ? Math.abs(Math.sin((f - 1690 + d) / 7)) * 25 : 0)

  return (
    <AbsoluteFill style={{ backgroundColor: '#A9E2F5' }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <g transform={`translate(960 540) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>
          <Outdoors f={f} day={1} />
          {f < 100 && (
            <g>
              <Billboard f={f} x={-640} logos={logos} />
              <Person f={f} x={-1215} y={FLOOR + 18} look={FAMILY.sister} seed={2} face={0.6} mood="joy" right={[118, -340 + Math.sin(f / 4) * 22]} />
            </g>
          )}
          {see(-200, 4500) && <HouseShell f={f} />}

          {/* ===== Ruang tamu ===== */}
          {living && (
            <g>
              <LivingDecor f={f} simbol={logos.simbol} />
              <WindowWall f={f} open={1} curtain={1} sun={1} />
              {f < 922 && <><Table x={1000} w={170} top={738} /><g transform="translate(1000 738)"><rect x={-52} y={-44} width={104} height={44} rx={10} fill="#6EBFE6" stroke={C.ink} strokeWidth={7} /><Ink d={`M-25 -44Q-30 -82 -8 -72T${10 + Math.sin(f / 10) * 3} -80T27 -44Z`} fill="#fff" w={6} /></g></>}
              {!(f >= 1237 && f < 1337) && <Person f={f} x={act4 ? 1130 : 1190} look={FAMILY.son} seed={1} mask={act4 ? mask : 0} mood={sonMood}
                face={act2 ? 0.8 : act4 ? 0.7 : f >= 262 && f < 318 ? 0.8 : f >= 566 && f < 740 ? 0.6 : 0.4}
                left={act2 ? undefined : tis > 0 ? mix([-90, -126], [6, -322], tis) : itch > 0 ? mix([-90, -126], [-4, -270 + Math.sin(f / 4) * 5], itch) : undefined}
                right={elb > 0 ? mix([90, -126], [-52, -332], elb) : act2 && f < 1168 ? mix([90, -126], [70, -300], kf(f, [1120, 1150], [0, 1])) : act2 && f < 1200 ? [128, -232] : act4 && near > 0 ? mix([90, -126], [128, -268 + Math.sin(f / 4) * 12], near) : undefined}
                bendR={elb > 0.02 ? 1 : -1} armOver={elb > 0.02 ? 'right' : tis > 0.02 ? 'left' : undefined}
                leftItem={tis > 0.05 && !act2 ? Tissue : undefined} rightItem={act2 && f < 1168 ? Tissue : undefined} />}
              {itch > 0.6 && f < 320 && <g opacity={0.6 + Math.sin(f / 4) * 0.4}>{[[1138, 640, -1], [1246, 640, 1]].map(([x, y, d]) => <path key={x} d={`M${x} ${y}l${d * 22} -12M${x} ${y + 20}l${d * 26} 0M${x} ${y + 40}l${d * 22} 12`} stroke={C.tomato} strokeWidth={9} strokeLinecap="round" />)}</g>}
              {f >= 334 && f < 372 && <Droplets f={f} x={1226} y={562} dir={1} reach={170} from={336} to={356} />}

              {((f >= 244 && f < 330) || (f >= 562 && f < 922) || act4) && (
                <Person f={f} x={act4 ? 1560 - near * 70 : f < 330 ? 1980 - sis * 410 : 1580} look={FAMILY.sister} seed={2} face={-0.85} walk={(f < 330 && sis > 0 && sis < 1) || (act4 && near > 0 && near < 1) ? 1 : 0} mask={0}
                  mood={act4 ? (near > 0.3 ? 'joy' : 'happy') : f < 330 ? 'talk' : f > 700 && f < 740 ? 'joy' : 'happy'}
                  left={act4 && near > 0 ? mix([-90, -126], [-128, -268 + Math.cos(f / 4) * 12], near) : f < 330 && sis === 1 ? [-124, -240 + Math.sin(f / 5) * 10] : undefined} />
              )}
              {act4 && <Person f={f} x={790 + near * 40} look={FAMILY.mother} seed={3} face={0.8} mood="happy" />}
              {act2 && <Bin x={1590} lid={lid} />}
              {act2 && f >= 1168 && f < 1194 && <g transform={`translate(${1318 + throwP * 262} ${668 - Math.sin(throwP * Math.PI) * 190 + throwP * 40}) rotate(${throwP * 420}) scale(.9)`}>{Tissue}</g>}
              {f >= 676 && f < 738 && Array.from({ length: 2 }, (_, i) => {
                const p = ((f - 676 + i * 32) % 64) / 64
                return <path key={i} d={`M${950 - p * 60} 890A${435 + p * 60} ${470 + p * 60} 0 0 1 ${1820 + p * 60} 890`} fill="none" stroke={C.leaf} strokeWidth={14} strokeLinecap="round" strokeDasharray="4 34" opacity={Math.sin(p * Math.PI) * 0.95} />
              })}
              <Bulb f={f} kind="batuk" x={905} y={470} at={330} out={552} /><Bulb f={f} kind="pilek" x={1065} y={350} at={360} out={554} />
              <Bulb f={f} kind="tenggorokan" x={1325} y={350} at={379} out={556} /><Bulb f={f} kind="meriang" x={1485} y={470} at={450} out={558} />
              {act4 && Array.from({ length: 6 }, (_, i) => { const p = (f - 1412 - i * 4) / 44; return p > 0 && p < 1 ? <g key={i} transform={`translate(${1330 + (rand(i) - 0.5) * 320} ${440 - p * 160})`} opacity={p > 0.75 ? (1 - p) * 4 : 1}><Heart s={(0.5 + rand(i + 2) * 0.4) * Math.min(1, p * 6)} /></g> : null })}
            </g>
          )}

          {/* ===== Dapur: cuci tangan ===== */}
          {((f >= 1107 && f < 1337) || wide) && !outdoors && see(1950, 3020) && (
            <g>
              <Kitchen f={f} water={wide ? 0 : water} clean={1} />
              {!wide && f >= 1237 && (
                <Person f={f} x={2150} look={FAMILY.son} seed={1} face={0.9} mood={f > 1310 ? 'joy' : 'happy'}
                  left={mix([-60, -170], [118 + Math.sin(f * 0.8) * 10, -226], wash)} right={mix([100, -180], f < 1296 ? [190, -300 + Math.max(0, Math.sin((f - 1270) / 4)) * 14] : [164 - Math.sin(f * 0.8) * 10, -222], wash)} />
              )}
              {!wide && f >= 1290 && Array.from({ length: 15 }, (_, i) => {
                const p = ((f + i * 9) % 56) / 56
                return <g key={i} transform={`translate(${2306 + (rand(i) - 0.5) * 220} ${664 - p * (120 + rand(i + 3) * 200)})`} opacity={p > 0.85 ? 0 : Math.min(1, (f - 1290) / 8)}><circle r={10 + rand(i + 5) * 19} fill="#E3F7FF" stroke={C.ink} strokeWidth={4.5} /><circle cx={-5} cy={-6} r={4} fill="#fff" /></g>
              })}
              {!wide && f >= 1262 && f < 1330 && [0, 1, 2].map((i) => { const p = kf(f, [1306 + i * 5, 1326 + i * 5], [0, 1], (n) => n * n); return <Germ key={i} f={f} i={i} x={2285 + i * 26 - p * 10} y={654 + p * 70 + (i % 2) * 14} s={0.36 * (1 - p)} weak={p} /> })}
            </g>
          )}

          {/* ===== Jangan ditiru: telapak tangan kosong ===== */}
          {((f >= 922 && f < 1107) || wide) && !outdoors && (
            <g>
              {wide ? <FamilyDecor f={f} warm={1} /> : (
                <g>
                  <Box x={3700} y={372} w={250} h={516} r={8} fill={C.dark} /><Box x={3718} y={390} w={214} h={496} r={6} fill={C.woodHi} />
                  <Box x={3746} y={420} w={158} h={170} r={8} fill={C.wood} sw={6} /><Box x={3746} y={626} w={158} h={220} r={8} fill={C.wood} sw={6} />
                  <circle cx={3738} cy={682} r={19} fill={C.sun} stroke={C.ink} strokeWidth={7} />
                  <Table x={4120} w={230} top={724} />
                  <g transform="translate(4072 724) rotate(-8)"><Box x={-22} y={-98} w={44} h={98} r={12} fill="#4B5563" sw={6} />{[0, 1, 2].map((i) => <circle key={i} cy={-76 + i * 26} r={7} fill={i ? '#C9D3DA' : C.tomato} />)}</g>
                  <g transform="translate(4172 724)"><Ink d="M-29 -78H29L23 0H-23Z" fill="#D9F2FA" /></g>
                </g>
              )}
              {!wide && (
                <Person f={f} x={3410 + go * 170} look={FAMILY.son} seed={1} face={0.85} walk={go > 0 && go < 1 ? 1 : 0} mood={palm > 0.5 ? 'cough' : f > 1010 && f < 1050 ? 'calm' : 'worry'}
                  left={palm > 0 ? mix([-90, -126], [16, -318], palm) : undefined} armOver={palm > 0.02 ? 'left' : undefined}
                  right={touch > 0 ? mix([90, -126], [140, -220], touch) : f > 990 ? mix([90, -126], [104, -250], kf(f, [990, 1004], [0, 1]) * (1 - go)) : undefined} />
              )}
              {!wide && f >= 984 && f < 1030 && [0, 1, 2].map((i) => <Germ key={i} f={f} i={i} x={3410 + go * 170 + mix([90, -126], [104, -250], 1 - go)[0] + (i - 1) * 26} y={900 + mix([90, -126], [104, -250], 1 - go)[1] - 16 - (i % 2) * 20} s={0.4 * sp(f, 990 + i * 4, 9, 200)} />)}
              {/* kuman melompat dari tangan ke benda */}
              {!wide && f >= 1036 && [[3738, 682, 1036], [4072, 640, 1048], [4172, 640, 1056], [3738, 640, 1042], [4110, 700, 1064], [3760, 720, 1050]].map(([x, y, at], i) => {
                const p = kf(f, [at, at + 20], [0, 1], lin)
                return p > 0 ? <Germ key={i} f={f} i={i} x={3722 + (x - 3722) * p} y={676 + (y - 676) * p - Math.sin(p * Math.PI) * 170} s={0.44 + 0.12 * p} /> : null
              })}
              {!wide && <rect x={2990} y={250} width={1310} height={768} fill={C.tomato} opacity={0.09} />}
              {!wide && f >= 968 && f < 1012 && <g transform="translate(3630 520)"><Stamp s={sp(f, 968, 9, 230) * 1.7 * (1 - kf(f, [1004, 1012], [0, 1]))} /></g>}
            </g>
          )}

          {/* rumah terlindungi */}
          {wide && !outdoors && (
            <g>
              {[0, 1, 2].map((i) => { const p = ((f - 1580 + i * 26) % 78) / 78; return f > 1580 ? <path key={i} d={`M${-420 - p * 120} 1010Q${-300 - p * 100} ${-560 - p * 140} 2150 ${-610 - p * 150}T${4720 + p * 120} 1010`} fill="none" stroke={C.leaf} strokeWidth={34} strokeLinecap="round" strokeDasharray="8 84" opacity={Math.sin(p * Math.PI)} /> : null })}
              <Person f={f} x={3500} look={FAMILY.uncle} seed={4} mood="joy" />
              {[[700, 180], [2150, 60], [3650, 180]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y - 330 + Math.sin(f / 12 + i) * 12})`}><Heart s={sp(f, 1596 + i * 7, 9, 160) * 2} /></g>)}
            </g>
          )}

          {/* ===== Penutup ===== */}
          {outdoors && (
            <g>
              <FamilyDecor f={f} warm={1} />
              <Banner f={f} at={1662} x={4905} y={104} w={810} h={262} ground={FLOOR} logos={logos} />
              <Puskesmas f={f} open={1} />
              <Person f={f} x={5790} y={FLOOR + 14} look={FAMILY.nurse} face={-0.4} mood="joy" seed={6} left={[-124, -335 + Math.sin(f / 4) * 20]} />
              <Person f={f} x={4640} y={FLOOR + 26} look={FAMILY.mother} mood="joy" seed={3} hop={cheer(0)} right={f > 1684 ? [110, -365] : undefined} />
              <Person f={f} x={4820} y={FLOOR + 30} look={FAMILY.sister} mood="joy" seed={2} hop={cheer(5)} left={f > 1684 ? [-112, -365] : undefined} />
              <Person f={f} x={5000} y={FLOOR + 34} look={FAMILY.son} mood="joy" seed={1} hop={cheer(9)} right={f > 1684 ? [112, -365] : undefined} />
              <Person f={f} x={5180} y={FLOOR + 38} look={FAMILY.uncle} mood="joy" seed={4} hop={cheer(13)} left={f > 1684 ? [-112, -365] : undefined} />
              {Array.from({ length: 10 }, (_, i) => { const p = ((f - 1696 + i * 13) % 70) / 70; return f > 1696 + i * 3 ? <Star key={i} x={4400 + i * 118 + Math.sin(f / 14 + i) * 18} y={-40 + p * 640} s={0.62 * Math.sin(p * Math.PI)} r={f * 3 + i * 40} fill={[C.sun, C.leaf, '#F59CB5'][i % 3]} /> : null })}
            </g>
          )}

          {/* ===== Kata kunci ===== */}
          <Pop f={f} at={134} out={176} x={1545} y={560} size={48} fill={C.sun}>Gatal di tenggorokan?</Pop>
          <Pop f={f} at={188} out={236} x={1545} y={560} size={52} fill={C.tomato}>Jangan sepelekan!</Pop>
          <Pop f={f} at={488} out={550} x={1190} y={252} size={54} fill={C.sun}>Sinyal tubuh!</Pop>
          <Pop f={f} at={680} out={734} x={1385} y={330} size={66} fill={C.leaf}>Keluarga tetap aman</Pop>
          <Pop f={f} at={808} out={844} x={1420} y={420} size={50} fill={C.sun}>Pakai tisu</Pop>
          <Pop f={f} at={870} out={912} x={1420} y={415} size={38} fill={C.sun}>atau siku bagian dalam</Pop>
          <Pop f={f} at={972} out={1008} x={3560} y={338} size={56} fill={C.tomato}>Jangan telapak tangan!</Pop>
          <Pop f={f} at={1050} out={1100} x={3960} y={345} size={60} fill={C.sun}>Kuman ikut pindah!</Pop>
          <Pop f={f} at={1212} out={1246} x={1590} y={520} size={56} fill={C.leaf}>Tertutup rapat!</Pop>
          <Pop f={f} at={1290} out={1312} x={2560} y={400} size={58} fill="#FFB3C8">Pakai sabun</Pop>
          <Pop f={f} at={1314} out={1332} x={2560} y={400} size={58} fill="#9EDDF2">Air mengalir</Pop>
        </g>

        {/* ===== Lapisan layar ===== */}
        <Pop f={f} at={12} out={60} x={960} y={112} size={92} fill={C.sun}>Etika Batuk di Rumah</Pop>
        <Pop f={f} at={252} out={310} x={960} y={150} size={84} fill={C.leaf}>Kenali gejala dini</Pop>
        <Pop f={f} at={576} out={662} x={960} y={132} size={84} fill={C.white}>4 langkah etika batuk</Pop>
        <StepBoards f={f} at={590} gap={10} out={658} />
        <StepSign f={f} at={742} out={908} n={1} label="Tutup mulut & hidung" w={760} />
        <StepSign f={f} at={1118} out={1238} n={2} label="Buang tisu bekas" w={660} />
        <StepSign f={f} at={1250} out={1324} n={3} label="Cuci tangan" w={540} />
        <StepSign f={f} at={1348} out={1448} n={4} label="Pakai masker" w={570} />
        <StepBoards f={f} at={1456} gap={7} out={1562} ok={[1486, 1504, 1522, 1540]} />
        <CloudWipe f={f} at={921} /><CloudWipe f={f} at={1106} /><CloudWipe f={f} at={1336} /><CloudWipe f={f} at={1652} />
        {f >= 1666 && (
          <g transform={`translate(960 ${138 + Math.sin(f / 24) * 4})`}>
            {[['Tertib etika batuk,', 1672, 0, C.white], ['rumah terlindungi!', 1684, 116, C.sun]].map(([t, at, dy, col]) => (
              <g key={t as string} transform={`translate(0 ${dy}) scale(${Math.max(0.001, sp(f, at as number, 10, 170))}) rotate(-1.5)`}><Lettering size={106} fill={col as string}>{t as string}</Lettering></g>
            ))}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  )
}
