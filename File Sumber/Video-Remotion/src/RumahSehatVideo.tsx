import React from 'react'
import { AbsoluteFill, useCurrentFrame } from 'remotion'
import { between, C, FLOOR, FONT, Ink, kf, rand, sp } from './world/ink'
import './world/fonts'
import { Calendar, CloudWipe, Droplets, Heart, makeCamera, Stamp, Star, StepSign, Symptom } from './world/Fx'
import { Banner, Billboard, useLogos } from './world/Logos'
import { FAMILY, Germ, Person } from './world/Person'
import {
  FamilyDecor, HangingSign, HouseShell, Kitchen, Lettering, LivingDecor, Outdoors, Plant, Pop, Puskesmas, Table, WindowWall,
} from './world/Places'

/**
 * Satu kamera menyusuri satu dunia. Setiap baris: [frame, x, y, zoom].
 * Angka frame mengikuti kata pada voiceover (lihat VO di timeline.ts).
 */
const CAMERA: [number, number, number, number][] = [
  [0, -640, 575, 1.5], [26, -640, 575, 1.58], [64, 1500, 330, 0.56], [98, 1180, 560, 1.0], [128, 1230, 560, 1.06], [172, 1290, 580, 1.2],
  [206, 1100, 560, 0.98], [288, 1080, 560, 0.98], [326, 620, 560, 1.22], [412, 640, 560, 1.18], [452, 1080, 560, 0.98],
  [524, 1130, 560, 0.98], [560, 1080, 565, 1.02], [636, 1140, 570, 1.08], [682, 1400, 590, 1.5], [742, 1300, 580, 1.62],
  [862, 1290, 580, 1.6], [926, 1310, 580, 1.56], [962, 2320, 590, 1.42], [986, 2340, 590, 1.44], [1018, 2690, 590, 1.62],
  [1062, 2690, 590, 1.66], [1098, 3560, 570, 1.02], [1146, 3520, 575, 1.12], [1200, 3560, 575, 1.12], [1262, 3500, 560, 1.16],
  [1288, 3520, 610, 1.75], [1322, 3520, 610, 1.78], [1346, 3440, 560, 1.12], [1406, 3420, 560, 1.12], [1407, 5000, 550, 0.92], [1456, 5440, 550, 0.92],
  [1500, 5480, 550, 0.95], [1548, 5450, 590, 1.24], [1596, 5450, 590, 1.28], [1652, 4930, 392, 0.7], [1739, 4930, 388, 0.73],
]
const camera = makeCamera(CAMERA)

const Breeze: React.FC<{ f: number; at: number; out: number }> = ({ f, at, out }) => {
  if (f < at || f > out + 20) return null
  const paths = [
    'M420 420C600 330 760 500 960 400S1290 300 1380 340 1400 440 1330 420 1330 320 1470 310 1700 400 1900 330',
    'M430 530C620 440 800 690 1010 610S1300 640 1370 690 1330 770 1280 720 1340 640 1480 670 1720 760 1900 690',
    'M440 590C640 600 820 690 1080 660S1560 780 1900 730',
    'M400 380C620 330 800 380 980 350S1240 300 1270 260',
  ]
  return (
    <g fill="none" strokeLinecap="round">
      {paths.map((d, i) => {
        const p = ((f - at - i * 9) % 78) / 78
        if (f - at < i * 9) return null
        const L = 2150
        const seg = 640
        const dash = { strokeDasharray: `${seg} ${L * 2}`, strokeDashoffset: seg - p * (L + seg) }
        const o = 1 - kf(f, [out, out + 18], [0, 1])
        return <g key={i} opacity={o}><path d={d} stroke={C.ink} strokeWidth={25} {...dash} /><path d={d} stroke="#F4FFFB" strokeWidth={13} {...dash} /></g>
      })}
      {Array.from({ length: 7 }, (_, i) => {
        const p = ((f - at + i * 23) % 120) / 120
        return (
          <g key={`l${i}`} opacity={(1 - kf(f, [out, out + 18], [0, 1])) * Math.min(1, p * 9)} transform={`translate(${430 + p * 1450} ${430 + rand(i) * 230 + Math.sin(p * 9 + i) * 40}) rotate(${p * 520 + i * 60})`}>
            <Ink d="M-20 0Q0 -17 20 0Q0 17 -20 0Z" fill="#7CCB6E" w={5} />
          </g>
        )
      })}
    </g>
  )
}

/** Posisi kuman menghindari wajah tokoh. */
const GERMS = [[950, 470], [1360, 330], [1010, 330], [1700, 330], [1350, 520], [1870, 520], [1190, 315], [1530, 310], [920, 610], [1700, 560], [1360, 700]]

export const RumahSehatVideo: React.FC = () => {
  const f = useCurrentFrame()
  const logos = useLogos()
  const cam = camera(f)
  const day = kf(f, [336, 420], [0, 1])
  const open = Math.min(1.04, sp(f, 336, 9, 70, 1))
  const curtain = sp(f, 364, 12, 90)
  const sun = kf(f, [520, 575], [0, 1])
  const gloom = 0.46 * (1 - kf(f, [340, 420], [0, 0.72])) * (1 - sun)
  const weak = kf(f, [571, 628], [0, 1])
  const wind = kf(f, [438, 520], [0, 1])

  // ---- Ruang tamu ----
  const mask = sp(f, 878, 10, 170)
  const etika = f >= 642
  const coughing = (f >= 60 && f < 172) || (f >= 660 && f < 720)
  const cover = kf(f, [748, 768], [0, 1]) * (1 - kf(f, [796, 806], [0, 1]))
  const tissue = kf(f, [798, 814], [0, 1]) * (1 - kf(f, [856, 868], [0, 1]))
  const mix = (a: [number, number], b: [number, number], t: number): [number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const sonMood = coughing ? 'cough' : (cover > 0.5 || tissue > 0.5) && f > 760 ? 'cough' : f < 420 ? 'worry' : f > 890 ? 'joy' : f < 642 ? 'happy' : 'calm'
  const sonFace = etika || f < 172 ? 0.9 : f > 326 && f < 640 ? -0.8 : 0.2

  // ---- Ibu di dekat jendela ----
  const reach = kf(f, [312, 334], [0, 1])
  const pull = kf(f, [336, 356], [0, 1])
  const draw = kf(f, [362, 384], [0, 1])
  const rest = kf(f, [392, 412], [0, 1])
  const momHand = mix(mix(mix(mix([86, -142], [140, -250], reach), [96, -330], pull), [44, -390], draw), [86, -150], rest)

  // ---- Cuci tangan & asap rokok ----
  const water = kf(f, [948, 956], [0, 1]) * (1 - kf(f, [1000, 1008], [0, 1]))
  const rub = Math.sin(f * 0.8) * 10
  const clean = sp(f, 1040, 11, 150)

  // ---- Ruang keluarga ----
  const come = kf(f, [1148, 1196], [0, 1])
  const warm = kf(f, [1160, 1200], [0, 1])
  const walking = f > 1148 && f < 1196 ? 1 : 0
  const shake = kf(f, [1276, 1290], [0, 1])
  const wob = shake * Math.sin(f * 0.75) * 15
  const uncleSick = f < 1172 || (f >= 1333 && f < 1412)

  // ---- Puskesmas ----
  const go = kf(f, [1406, 1470], [0, 1], (n) => n)
  const back = kf(f, [1598, 1662], [0, 1])
  const heal = sp(f, 1546, 9, 140)
  const hop = f > 1548 && f < 1600 ? Math.abs(Math.sin((f - 1548) / 6.2)) * 62 : 0
  const cheer = f > 1662 ? Math.abs(Math.sin((f - 1662) / 7)) * 26 : 0

  const inHouse = cam.x - 960 / cam.z < 4500
  const see = (a: number, b: number) => cam.x + 1000 / cam.z > a && cam.x - 1000 / cam.z < b

  if (!logos) return null
  return (
    <AbsoluteFill style={{ backgroundColor: '#8E86B4' }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <g transform={`translate(960 540) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>
          <Outdoors f={f} day={day} />
          {see(-1200, -60) && <Billboard f={f} x={-640} logos={logos} />}
          {inHouse && <HouseShell f={f} />}

          {see(-50, 1990) && (
            <g>
              <LivingDecor f={f} simbol={logos.simbol} />
              <WindowWall f={f} open={open} curtain={curtain} sun={sun} />
              {sun > 0.01 && (
                <g opacity={sun * (0.5 + Math.sin(f / 20) * 0.05)}>
                  <defs><linearGradient id="ray" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE58A" stopOpacity="0.95" /><stop offset="1" stopColor="#FFE58A" stopOpacity="0.12" /></linearGradient></defs>
                  <path d="M340 336H560L1130 890H760Z" fill="url(#ray)" /><path d="M590 336H800L1500 890H1200Z" fill="url(#ray)" />
                </g>
              )}
              <Table x={1000} w={170} top={738} />
              <g transform="translate(1000 738)">
                <rect x={-52} y={-44} width={104} height={44} rx={10} fill="#6EBFE6" stroke={C.ink} strokeWidth={7} />
                <Ink d={`M-25 -44Q-30 -82 -8 -72T${10 + Math.sin(f / 10) * 3} -80T27 -44Z`} fill="#fff" w={6} />
              </g>
              <Person f={f} x={225} look={FAMILY.mother} face={0.85} mood={f < 336 ? 'worry' : f > 430 ? 'joy' : 'happy'} right={momHand} seed={3} lean={reach * (1 - rest) * 5} />
              {f < 940 && (
                <Person
                  f={f} x={1190} look={FAMILY.son} face={sonFace} mood={sonMood} mask={mask} seed={1}
                  left={f < 172 || (f >= 660 && f < 745) ? [-14, -205] : tissue > 0 ? mix([-86, -142], [6, -322], tissue) : undefined}
                  right={cover > 0 ? mix([90, -126], [-52, -332], cover) : f > 878 ? mix([86, -142], [128, -250 + Math.sin(f / 4) * 14], kf(f, [884, 900], [0, 1])) : undefined}
                  bendR={cover > 0.02 ? 1 : -1} armOver={cover > 0.02 ? 'right' : tissue > 0.02 ? 'left' : undefined}
                  leftItem={tissue > 0.05 ? <Ink d="M-30 -26Q-6 -40 28 -24L34 10Q4 28 -30 14Z" fill="#fff" w={6} /> : undefined}
                />
              )}
              {f < 960 && (
                <Person f={f} x={f < 640 ? 1530 : 1560} look={FAMILY.sister} face={f > 326 && f < 640 ? -0.7 : -0.9} seed={2}
                  mood={coughing ? 'worry' : f < 420 ? 'worry' : f > 890 ? 'joy' : 'happy'}
                  left={coughing ? [-104, -232] : f > 884 ? [-120, -250 + Math.cos(f / 4) * 14] : undefined}
                  right={coughing ? [96, -236] : undefined} lean={coughing ? 5 : 0} />
              )}
              <Droplets f={f} x={1232} y={565} dir={1} reach={360} from={62} to={150} />
              <Droplets f={f} x={1232} y={565} dir={1} reach={330} from={660} to={706} />
              <Breeze f={f} at={432} out={536} />
            </g>
          )}

          {see(1950, 3020) && (
            <g>
              <Kitchen f={f} water={water} clean={clean} />
              {f > 900 && (
                <Person f={f} x={2150} look={FAMILY.son} face={0.9} mood="happy" mask={1} seed={1}
                  left={mix([-60, -190], [118 + rub, -226], kf(f, [934, 952], [0, 1]))} right={mix([110, -200], [164 - rub, -222], kf(f, [934, 952], [0, 1]))} armOver={undefined} />
              )}
              {water > 0 && Array.from({ length: 13 }, (_, i) => {
                const p = ((f + i * 9) % 58) / 58
                return <g key={i} transform={`translate(${2312 + (rand(i) - 0.5) * 210} ${664 - p * (130 + rand(i + 3) * 190)})`} opacity={water * (p > 0.85 ? 0 : 1)}><circle r={10 + rand(i + 5) * 19} fill="#E3F7FF" stroke={C.ink} strokeWidth={4.5} opacity={0.9} /><circle cx={-5} cy={-6} r={4} fill="#fff" /></g>
              })}
              {f >= 1026 && f < 1070 && (
                <g transform={`translate(2790 440) scale(${Math.max(0.001, 2.2 - sp(f, 1026, 11, 210) * 1.2)}) rotate(-6)`} opacity={kf(f, [1026, 1030], [0, 1])}>
                  <circle r={92} fill={C.white} stroke={C.ink} strokeWidth={36} /><circle r={92} fill="none" stroke={C.tomato} strokeWidth={21} />
                  <Ink d="M-48 -8H18V14H-48Z" fill="#fff" w={6} /><Ink d="M18 -8H42V14H18Z" fill="#F0A24C" w={6} />
                  <path d="M-62 -62L62 62" stroke={C.ink} strokeWidth={36} /><path d="M-62 -62L62 62" stroke={C.tomato} strokeWidth={21} />
                </g>
              )}
              {f >= 1038 && f < 1062 && Array.from({ length: 9 }, (_, i) => {
                const p = kf(f, [1038, 1060], [0, 1], (n) => 1 - (1 - n) ** 3)
                return <circle key={i} cx={2790 + Math.cos(i * 0.7) * p * 135} cy={640 + Math.sin(i * 0.7) * p * 105} r={42 * (1 - p)} fill="#fff" stroke={C.ink} strokeWidth={5 * (1 - p)} />
              })}
            </g>
          )}

          {see(2960, 4350) && (
            <g>
              <FamilyDecor f={f} warm={warm} />
              {f < 1407 && (<>
              <Person f={f} x={4120 - come * 90} look={FAMILY.son} face={come > 0 ? -0.9 : 0.8} mood={come > 0.4 ? 'happy' : 'worry'} seed={1} walk={walking} s={0.98} />
              <Person f={f} x={3960 - come * 130} look={FAMILY.sister} face={come > 0 ? -0.9 : 0.8} mood={come > 0.4 ? 'joy' : 'worry'} seed={2} walk={walking} /></>)}
              {f < 1407 && (
                <>
                  <Person f={f} x={3340} look={FAMILY.uncle} face={come > 0.6 || f > 1180 ? 0.85 : -0.3} seed={4}
                    mood={f >= 1335 ? 'cough' : uncleSick ? 'sad' : f > 1290 ? 'joy' : 'happy'}
                    left={uncleSick ? [-10, -200] : undefined} right={shake > 0 && f < 1330 ? mix([86, -142], [142, -222 + wob], shake) : undefined} />
                  <Person f={f} x={3820 - come * 180} look={FAMILY.mother} face={come > 0 ? -0.9 : 0.85} seed={3} walk={walking}
                    mood={f >= 1335 ? 'worry' : come > 0.4 ? 'joy' : 'worry'} left={shake > 0 && f < 1330 ? mix([-86, -142], [-142, -222 + wob], shake) : undefined} />
                </>
              )}
              <Symptom f={f} at={1104} out={1146} x={3150} y={470} kind="cough" /><Symptom f={f} at={1111} out={1148} x={3270} y={372} kind="fever" />
              <Symptom f={f} at={1118} out={1150} x={3425} y={372} kind="sweat" /><Symptom f={f} at={1125} out={1152} x={3545} y={470} kind="weight" />
              {Array.from({ length: 7 }, (_, i) => {
                const p = (f - 1176 - i * 6) / 62
                if (p < 0 || p > 1) return null
                return <g key={i} transform={`translate(${3480 + (rand(i) - 0.5) * 420 + Math.sin(p * 6 + i) * 20} ${410 - p * 190})`} opacity={p > 0.75 ? (1 - p) * 4 : 1}><Heart s={(0.5 + rand(i + 2) * 0.5) * Math.min(1, p * 6)} /></g>
              })}
              {f >= 1208 && f < 1268 && (
                <g transform={`translate(3480 330) scale(${Math.max(0.001, between(f, 1210, 1256, 11) * 0.82)})`}>
                  <path d="M-150 50C-222 46 -220 -50 -144 -56 -126 -134 -20 -140 14 -90 64 -134 156 -96 150 -30 212 -20 206 52 144 52Z" fill="#6B5B86" stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
                  <Ink d="M-34 32V-26Q-34 -66 0 -66T34 -26V32L17 18 0 32 -17 18Z" fill="#EDE6F7" /><circle cx={-12} cy={-22} r={6} fill={C.ink} /><circle cx={14} cy={-22} r={6} fill={C.ink} />
                  <Ink d="M88 -34q26 -8 22 14t-26 10 -6 -20" w={8} opacity={0.8} /><Ink d="M-112 -20q26 -8 22 14t-26 10 -6 -20" w={8} opacity={0.8} />
                  {f >= 1224 && <Stamp s={sp(f, 1224, 9, 230) * 1.5} />}
                </g>
              )}
              {f >= 1300 && f < 1332 && <g transform="translate(3490 800)"><Stamp ok s={between(f, 1300, 1324, 9)} r={50} /></g>}
            </g>
          )}

          {see(4380, 7000) && (
            <g>
              <Banner f={f} at={1622} x={4905} y={104} w={810} h={262} ground={FLOOR} logos={logos} />
              <Puskesmas f={f} open={kf(f, [1440, 1465], [0, 1])} />
              <Person f={f} x={5790} y={FLOOR + 14} look={FAMILY.nurse} face={-0.8} mood={f > 1540 ? 'joy' : 'talk'} seed={6} left={f < 1500 ? [-128, -330 + Math.sin(f / 3.5) * 22] : undefined} />
              <Person f={f} x={4640} y={FLOOR + 26} look={FAMILY.mother} face={f < 1600 ? 0.8 : 0.15} mood="joy" seed={3} hop={cheer} right={f < 1600 ? [122, -340 + Math.sin(f / 4) * 24] : [110, -360 - cheer]} />
              <Person f={f} x={4820} y={FLOOR + 30} look={FAMILY.sister} face={f < 1600 ? 0.8 : 0} mood="joy" seed={2} hop={f > 1662 ? Math.abs(Math.sin((f - 1666) / 7)) * 26 : 0} left={f > 1650 ? [-112, -365] : undefined} />
              {f > 1404 && (
                <>
                  <Person f={f} x={5170 + go * 340 - back * 330} y={FLOOR + 34} look={FAMILY.uncle} face={back > 0 && back < 1 ? -0.8 : back === 1 ? 0 : 0.8} seed={4}
                    walk={(go > 0 && go < 1) || (back > 0 && back < 1) ? 1.3 : 0} mask={1 - heal} hop={hop + (f > 1662 ? Math.abs(Math.sin((f - 1670) / 7)) * 26 : 0)}
                    mood={heal > 0.3 ? 'joy' : 'calm'} left={hop || f > 1662 ? [-118, -368] : undefined} right={hop || f > 1662 ? [118, -368] : undefined} />
                  <Person f={f} x={4990 + go * 340 - back * 330} y={FLOOR + 38} look={FAMILY.son} face={back === 1 ? -0.1 : 0.8} seed={1} walk={(go > 0 && go < 1) || (back > 0 && back < 1) ? 1.3 : 0}
                    mood={f > 1546 ? 'joy' : 'happy'} hop={f > 1662 ? Math.abs(Math.sin((f - 1674) / 7)) * 26 : 0} right={f > 1650 ? [112, -365] : f > 1548 && f < 1596 ? [118, -350] : undefined} />
                </>
              )}
              {f >= 1548 && f < 1600 && Array.from({ length: 12 }, (_, i) => {
                const p = kf(f, [1548 + (i % 3) * 4, 1592], [0, 1], (n) => 1 - (1 - n) ** 2.4)
                const a = i * 0.524
                return <Star key={i} x={5440 + Math.cos(a) * p * 360} y={540 + Math.sin(a) * p * 270} s={(1 - p * p) * (0.55 + rand(i) * 0.7)} r={p * 260} fill={[C.sun, C.leaf, '#F59CB5'][i % 3]} />
              })}
            </g>
          )}

          {/* Suasana pengap: ruangan redup sampai jendela dan tirai dibuka */}
          {gloom > 0.005 && inHouse && <path d="M-34 235H4334V1018H-34Z" fill="#33294F" opacity={gloom} />}

          {f < 640 && Array.from({ length: 11 }, (_, i) => {
            const [gx, gy] = GERMS[i]
            const bx = gx + Math.sin(f / 31 + i) * 24
            const by = gy
            const show = f < 60 ? 0.0001 : sp(f, 72 + i * 6, 10, 150)
            const swept = i % 2 ? kf(f, [446 + i * 3, 512 + i * 2], [0, 1], (n) => n * n) : 0
            if (swept > 0.98) return null
            return <Germ key={i} f={f} i={i} x={bx + swept * (1900 - bx) + (i % 2 ? 0 : wind * 60)} y={by - swept * 160 + (i % 2 ? 0 : weak * weak * 170)} s={(0.72 + rand(i) * 0.42) * show * (1 - kf(f, [606 + i, 630 + i], [0, 1]))} weak={i % 2 ? 0 : weak} />
          })}

          {/* Kata kunci di dekat objeknya */}
          <Pop f={f} at={754} out={795} x={1470} y={420} size={48} fill={C.sun}>Lengan atas</Pop>
          <Pop f={f} at={805} out={862} x={1450} y={420} size={48} fill={C.sun}>atau tisu</Pop>
          <Pop f={f} at={880} out={926} x={1385} y={418} size={46} fill={C.leaf}>Pakai masker</Pop>
          <Pop f={f} at={952} out={988} x={2090} y={385} size={54} fill={C.leaf}>Cuci tangan</Pop>
          <Pop f={f} at={1034} out={1062} x={2440} y={412} size={50} fill={C.leaf} rot={-5}>Bebas asap rokok</Pop>
          <Pop f={f} at={1150} out={1204} x={3480} y={320} size={70} fill="#FFB3A6">Didukung, bukan dijauhi</Pop>
          <Pop f={f} at={1226} out={1258} x={3850} y={345} size={62} fill={C.sun} rot={4}>Bukan kutukan</Pop>
          <Pop f={f} at={1298} out={1326} x={3660} y={398} size={42} fill={C.leaf}>Jabat tangan? Aman!</Pop>
          <Pop f={f} at={1437} out={1498} x={6120} y={540} size={110} fill={C.sun} rot={8}>GRATIS</Pop>
          <Pop f={f} at={1504} out={1546} x={5230} y={250} size={84}>Berobat teratur</Pop>
          {f >= 1508 && f < 1552 && [0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${5010 + i * 110} 340)`}><Stamp ok r={42} s={between(f, 1508 + i * 5, 1545, 9)} /></g>
          ))}
          <Pop f={f} at={1560} out={1600} x={5230} y={330} size={92} fill={C.leaf}>Sembuh total!</Pop>
        </g>

        {/* ---- Lapisan layar ---- */}
        <Pop f={f} at={36} out={70} x={960} y={190} size={120} fill={C.sun}>Tahukah kamu?</Pop>
        <Pop f={f} at={78} out={166} x={960} y={150} size={82}>Udara pengap = kuman betah</Pop>
        {[['Buka jendela', 246], ['Etika batuk', 256], ['Kenali & dukung', 266]].map(([label, at], i) => (
          <HangingSign key={i} f={f} x={390 + i * 570} at={at as number} out={292 + i * 3} w={510} y={250} h={270} swing={1.4}>
            <circle cx={0} cy={86} r={58} fill={C.sun} stroke={C.ink} strokeWidth={9} />
            <text y={112} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={76} fill={C.ink}>{i + 1}</text>
            <Lettering y={222} size={56} stroke={0.21}>{label as string}</Lettering>
          </HangingSign>
        ))}
        <Pop f={f} at={186} out={238} x={960} y={190} size={92} fill={C.leaf}>Mulai dari 3 langkah!</Pop>
        <StepSign f={f} at={304} out={628} n={1} label="Buka jendela & tirai" w={730} />
        <StepSign f={f} at={652} out={1050} n={2} label="Etika batuk yang benar" w={800} />
        <StepSign f={f} at={1073} out={1408} n={3} label="Kenali & dukung" w={620} />
        <Calendar f={f} at={1338} out={1408} />
        <CloudWipe f={f} at={1406} />
        {f >= 1606 && (
          <g transform={`translate(960 ${138 + Math.sin(f / 24) * 4})`}>
            {[['Rumah sehat,', 1611, 0, C.white], ['keluarga bebas TBC', 1639, 116, C.sun]].map(([t, at, dy, col]) => (
              <g key={t as string} transform={`translate(0 ${dy}) scale(${Math.max(0.001, sp(f, at as number, 9, 160))}) rotate(-1.5)`}><Lettering size={108} fill={col as string}>{t as string}</Lettering></g>
            ))}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  )
}
