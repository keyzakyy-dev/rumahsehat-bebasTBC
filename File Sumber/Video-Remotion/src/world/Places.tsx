import React from 'react'
import { interpolateColors } from 'remotion'
import { Box, C, FONT, Grain, Ink, kf, rand, sp } from './ink'

const lines = (n: number, fn: (i: number) => React.ReactNode) => <>{Array.from({ length: n }, (_, i) => fn(i))}</>

export const Tree: React.FC<{ f: number; x: number; y?: number; s?: number; i?: number }> = ({ f, x, y = 905, s = 1, i = 0 }) => {
  const sway = Math.sin(f / 26 + i) * 1.6
  const blobs = [[-70, -300, 82], [70, -310, 86], [0, -390, 96], [-20, -270, 80], [62, -240, 60]]
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Ink d="M-20 0C-14 -90 -16 -150 -26 -220L22 -220C12 -150 14 -90 24 0Z" fill="#A66B38" />
      <g transform={`rotate(${sway} 0 -200)`}>
        {blobs.map(([a, b, r], k) => <circle key={k} cx={a} cy={b} r={r + 7} fill={C.ink} />)}
        {blobs.map(([a, b, r], k) => <circle key={k} cx={a} cy={b} r={r} fill="#5DBB63" />)}
        {[[-80, -330, 34], [20, -420, 42], [80, -340, 30]].map(([a, b, r], k) => <circle key={k} cx={a} cy={b} r={r} fill="#8AD67F" />)}
      </g>
    </g>
  )
}

const Cloud: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-120 40C-170 40 -170 -22 -112 -24 -100 -84 -22 -92 4 -48 40 -78 104 -56 98 -12 150 -10 146 40 104 40Z" fill="#FFFFFF" opacity={0.92} />
)

export const Outdoors: React.FC<{ f: number; day: number }> = ({ f, day }) => {
  const sky = interpolateColors(day, [0, 1], ['#8E86B4', '#A9E2F5'])
  const low = interpolateColors(day, [0, 1], ['#E0A79B', '#EAFBEF'])
  return (
    <g>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky} /><stop offset="1" stopColor={low} /></linearGradient>
      </defs>
      <rect x={-3000} y={-2600} width={13000} height={3560} fill="url(#sky)" />
      <g opacity={day} transform={`translate(6010 ${120 - day * 330})`}>
        {lines(12, (i) => <path key={i} d="M0 -150V-196" stroke="#FFD66B" strokeWidth={17} strokeLinecap="round" transform={`rotate(${i * 30 + f * 0.35})`} />)}
        <circle r={112} fill="#FFD66B" stroke={C.ink} strokeWidth={8} />
        <path d="M-42 -6q14 -18 28 0M14 -6q14 -18 28 0M-30 26q30 30 60 0" stroke={C.ink} strokeWidth={8} strokeLinecap="round" fill="none" />
      </g>
      {[[600, -520, 1.5], [2500, -640, 1.9], [3700, -760, 1.4], [5400, -610, 1.8], [6300, -470, 1.3], [-500, -430, 1.6]].map(([x, y, s], i) => (
        <Cloud key={i} x={x + ((f * 0.8 * (1 + i * 0.12)) % 400)} y={y} s={s} />
      ))}
      <path d="M-3000 960V420Q-1700 60 -500 480T1500 300T3900 460Q4700 -40 5600 380T8000 320T10000 480V960Z" fill={interpolateColors(day, [0, 1], ['#7D76A3', '#A6D8BE'])} />
      <path d="M-3000 960V640Q-900 420 900 660T4300 590T6900 640T10000 600V960Z" fill={interpolateColors(day, [0, 1], ['#8C8C9C', '#8CCB8E'])} />
      <rect x={-3000} y={890} width={13000} height={2600} fill={interpolateColors(day, [0, 1], ['#AEB79A', '#CDEBA6'])} />
      <Ink d="M-3000 890H10000" w={8} />
      <path d="M4290 960H6700" stroke="#F3DFB6" strokeWidth={86} strokeLinecap="round" />
      {lines(46, (i) => {
        const x = -1400 + i * 178 + rand(i) * 90
        if (x > -150 && x < 4400) return null
        return <path key={i} d={`M${x} ${1040 + rand(i * 7) * 170}l-9 -28m9 28l2 -36m-2 36l14 -25`} stroke="#79B869" strokeWidth={7} strokeLinecap="round" />
      })}
      <Tree f={f} x={-1420} s={1.25} i={1} /><Tree f={f} x={4470} s={1.05} i={2} /><Tree f={f} x={6640} s={1.25} i={3} />
      {lines(9, (i) => {
        const x = 4640 + i * 74
        return <g key={i}><Box x={x} y={790} w={34} h={104} r={9} fill={C.white} sw={6} /></g>
      })}
      <Box x={4615} y={826} w={660} h={24} r={8} fill={C.white} sw={6} />
    </g>
  )
}

export const HouseShell: React.FC<{ f: number }> = () => (
  <g>
    <rect x={0} y={250} width={4300} height={650} fill={C.cream} />
    <rect x={0} y={640} width={4300} height={260} fill={C.sage} />
    {lines(48, (i) => <path key={i} d={`M${i * 90 + 40} 662V884`} stroke="#A5C6AE" strokeWidth={5} />)}
    <Box x={-10} y={628} w={4320} h={24} r={4} fill={C.wood} sw={6} />
    <rect x={1990} y={250} width={980} height={378} fill="#DDF1EE" />
    {lines(4, (r) => lines(11, (c) => <rect key={`${r}${c}`} x={2000 + c * 88 + (r % 2) * 20} y={262 + r * 92} width={78} height={80} rx={9} fill="#F1FBF8" />))}
    <rect x={2990} y={250} width={1310} height={378} fill="#FFE8C9" />
    {/* lantai */}
    <rect x={-30} y={888} width={4360} height={130} fill={C.floor} />
    {lines(30, (i) => <path key={i} d={`M${i * 146 + 30} 896l-26 118`} stroke="#E4BE86" strokeWidth={5} />)}
    <Box x={-10} y={868} w={4320} h={24} r={4} fill={C.wood} sw={6} />
    <Ink d="M-30 1018H4330" w={9} />
    <rect x={-30} y={1022} width={4360} height={34} fill="#D8C3A0" />
    {/* dinding pemisah */}
    {[1960, 2965].map((x) => <g key={x}><Box x={x} y={250} w={34} h={645} r={6} fill="#EBCB9B" /></g>)}
    <Box x={-34} y={235} w={40} h={785} r={6} fill="#EBCB9B" /><Box x={4294} y={235} w={40} h={785} r={6} fill="#EBCB9B" />
    {/* atap genteng */}
    <g>
      <path d="M-170 256L120 -110H4180L4470 256Z" fill="#D9673F" stroke={C.ink} strokeWidth={10} strokeLinejoin="round" />
      {lines(4, (r) => {
        const y = -92 + r * 88
        const inset = 120 - ((y + 110) / 366) * 290
        const n = Math.floor((4060 + (120 - inset) * 2) / 96)
        return lines(n, (c) => (
          <path key={`${r}-${c}`} d={`M${inset + 10 + c * 96} ${y}v52a48 34 0 0 0 96 0v-52`} fill={(r + c) % 3 ? '#E27A4E' : '#D9673F'} stroke="#9C4023" strokeWidth={5} />
        ))
      })}
      <Box x={90} y={-138} w={4120} h={42} r={18} fill="#C2532E" sw={9} />
      <Box x={-190} y={238} w={4680} h={38} r={10} fill={C.wood} sw={9} />
    </g>
  </g>
)

/** Jendela kayu dua daun dengan pemandangan luar. `open` 0..1, `curtain` 0..1 */
export const WindowWall: React.FC<{ f: number; open: number; curtain: number; sun: number }> = ({ f, open, curtain, sun }) => {
  const X = 330, Y = 330, W = 480, H = 300
  const a = open * 2.12
  const leaf = (dir: 1 | -1) => {
    const hx = dir === 1 ? X : X + W
    const fx = hx + dir * (W / 2) * Math.cos(a)
    const p = 34 * Math.sin(a)
    const mid = (hx + fx) / 2
    const pane = (t0: number, t1: number, y0: number, y1: number) => {
      const xx = (t: number) => hx + (fx - hx) * t
      const yy = (t: number, v: number) => Y - p * t + (H + 2 * p * t) * v
      return `M${xx(t0)} ${yy(t0, y0)}L${xx(t1)} ${yy(t1, y0)}L${xx(t1)} ${yy(t1, y1)}L${xx(t0)} ${yy(t0, y1)}Z`
    }
    return (
      <g key={dir}>
        <Ink d={pane(0, 1, 0, 1)} fill={C.wood} w={7} />
        <Ink d={pane(0.17, 0.83, 0.1, 0.46)} fill="#C9E8F2" w={5} /><Ink d={pane(0.17, 0.83, 0.55, 0.9)} fill="#C9E8F2" w={5} />
        <circle cx={mid + (fx - mid) * 0.78} cy={Y + H * 0.52} r={9} fill={C.sun} stroke={C.ink} strokeWidth={4.5} />
      </g>
    )
  }
  const drape = (dir: 1 | -1) => {
    const w = 215 - curtain * 118
    const x0 = dir === 1 ? X - 62 : X + W + 62
    const n = 5
    let top = `M${x0} 296`
    const hem: string[] = []
    for (let i = 0; i <= n; i++) {
      const xx = x0 + dir * (w * i) / n
      const sway = Math.sin(f / 13 + i * 0.7) * (3 + open * 13) * (0.4 + i / n)
      hem.push(`${xx + dir * sway} ${690 + (i % 2 ? 10 : -4)}`)
    }
    top += `H${x0 + dir * w}L${hem.reverse().join(' Q').replace(/ Q/g, ' L')}Z`
    return (
      <g key={dir}>
        <Ink d={top} fill="#38A995" w={7} />
        {lines(n - 1, (i) => {
          const xx = x0 + dir * (w * (i + 1)) / n
          const sway = Math.sin(f / 13 + (i + 1) * 0.7) * (3 + open * 13) * (0.4 + (i + 1) / n)
          return <path key={i} d={`M${xx} 304Q${xx} 500 ${xx + dir * sway} 676`} stroke="#24806F" strokeWidth={6} fill="none" strokeLinecap="round" />
        })}
      </g>
    )
  }
  return (
    <g>
      <clipPath id="win"><rect x={X} y={Y} width={W} height={H} /></clipPath>
      <g clipPath="url(#win)">
        <rect x={X} y={Y} width={W} height={H} fill={interpolateColors(open, [0, 1], ['#7F82A8', '#A9E2F5'])} />
        <circle cx={520} cy={520 - sun * 105} r={52} fill="#FFD66B" stroke={C.ink} strokeWidth={6} opacity={sun} />
        <path d="M320 640V560Q430 490 560 560T820 540V640Z" fill="#7CC884" />
        <g transform="translate(700 660) scale(.52)"><circle cx={0} cy={-190} r={98} fill={C.ink} /><circle cx={0} cy={-190} r={90} fill="#5DBB63" /><Ink d="M-14 0V-120H14V0Z" fill="#A66B38" /></g>
      </g>
      <rect x={X} y={Y} width={W} height={H} fill="none" stroke={C.ink} strokeWidth={34} rx={6} />
      <rect x={X} y={Y} width={W} height={H} fill="none" stroke={C.wood} strokeWidth={21} rx={6} />
      {([1, -1] as const).map(leaf)}
      <Box x={X - 44} y={Y + H + 6} w={W + 88} h={28} r={9} fill={C.woodHi} />
      {([1, -1] as const).map(drape)}
      <Ink d={`M${X - 96} 290H${X + W + 96}`} w={24} /><path d={`M${X - 96} 290H${X + W + 96}`} stroke={C.sun} strokeWidth={12} strokeLinecap="round" />
      {[X - 104, X + W + 104].map((x) => <circle key={x} cx={x} cy={290} r={16} fill={C.sun} stroke={C.ink} strokeWidth={6} />)}
    </g>
  )
}

export const Sofa: React.FC<{ x: number; w?: number; color?: string; dark?: string }> = ({ x, w = 640, color = '#4DB3A5', dark = '#37998B' }) => (
  <g transform={`translate(${x} 0)`}>
    {[-w / 2 + 50, w / 2 - 50].map((a) => <Box key={a} x={a - 13} y={862} w={26} h={36} r={6} fill={C.dark} />)}
    <Box x={-w / 2 + 30} y={600} w={w - 60} h={210} r={46} fill={dark} />
    <Ink d="M0 612V740" w={5} opacity={0.5} />
    <Box x={-w / 2 + 34} y={738} w={w / 2 - 36} h={92} r={30} fill={color} /><Box x={2} y={738} w={w / 2 - 36} h={92} r={30} fill={color} />
    <Box x={-w / 2} y={806} w={w} h={64} r={26} fill={dark} />
    <Box x={-w / 2 - 22} y={680} w={92} h={190} r={42} fill={color} /><Box x={w / 2 - 70} y={680} w={92} h={190} r={42} fill={color} />
  </g>
)

export const Table: React.FC<{ x: number; w?: number; top?: number }> = ({ x, w = 190, top = 742 }) => (
  <g>
    <Ink d={`M${x - w / 2 + 26} ${top + 18}L${x - w / 2 + 10} 896M${x + w / 2 - 26} ${top + 18}L${x + w / 2 - 10} 896`} w={29} />
    <path d={`M${x - w / 2 + 26} ${top + 18}L${x - w / 2 + 10} 892M${x + w / 2 - 26} ${top + 18}L${x + w / 2 - 10} 892`} stroke={C.dark} strokeWidth={15} strokeLinecap="round" />
    <Box x={x - w / 2} y={top} w={w} h={30} r={13} fill={C.woodHi} />
  </g>
)

export const Plant: React.FC<{ f: number; x: number; y: number; s?: number }> = ({ f, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-62, -34, -8, 22, 50].map((r, i) => (
      <path key={i} d="M0 -58C-34 -108 -28 -160 0 -196C28 -160 34 -108 0 -58Z" transform={`rotate(${r + Math.sin(f / 21 + i) * 3} 0 -58)`} fill={i % 2 ? '#7CCB6E' : '#4FAE5E'} stroke={C.ink} strokeWidth={6.5} strokeLinejoin="round" />
    ))}
    <Ink d="M-46 -72H46L35 0H-35Z" fill="#E27A4E" /><Box x={-54} y={-86} w={108} h={27} r={9} fill="#F0935F" />
  </g>
)

export const Lamp: React.FC<{ x: number; on: number }> = ({ x, on }) => (
  <g>
    <circle cx={x} cy={470} r={210} fill="#FFE7A0" opacity={on * 0.4} />
    <Ink d={`M${x} 880V500`} w={19} /><path d={`M${x} 880V500`} stroke={C.sun} strokeWidth={8} />
    <Box x={x - 58} y={876} w={116} h={22} r={11} fill={C.sun} />
    <Ink d={`M${x - 52} 392H${x + 52}L${x + 86} 512H${x - 86}Z`} fill={on > 0.5 ? '#FFEFC2' : '#CFC3B4'} />
  </g>
)

const Frame: React.FC<{ x: number; y: number; w: number; h: number; children: React.ReactNode }> = ({ x, y, w, h, children }) => (
  <g><Box x={x} y={y} w={w} h={h} r={8} fill={C.wood} /><Box x={x + 17} y={y + 17} w={w - 34} h={h - 34} r={4} fill={C.white} sw={5} />{children}</g>
)

export const LivingDecor: React.FC<{ f: number; simbol: string }> = ({ f, simbol }) => (
  <g>
    <Frame x={1015} y={330} w={176} h={226}>
      <rect x={1035} y={350} width={136} height={48} fill={C.teal} />
      <text x={1103} y={384} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={27} fill={C.white}>TOSS TBC</text>
      <image href={simbol} x={1043} y={410} width={120} height={120} />
    </Frame>
    <g transform="translate(1800 400)">
      <circle r={62} fill={C.wood} stroke={C.ink} strokeWidth={7} /><circle r={45} fill={C.white} stroke={C.ink} strokeWidth={5} />
      <Ink d="M0 0L-18 13" w={7} /><path d="M0 0V-31" stroke={C.tomato} strokeWidth={5} strokeLinecap="round" transform={`rotate(${f * 1.2})`} />
    </g>
    <ellipse cx={1340} cy={938} rx={470} ry={34} fill="#F7B88A" stroke={C.ink} strokeWidth={6} /><ellipse cx={1340} cy={936} rx={410} ry={24} fill="none" stroke="#FFF1D6" strokeWidth={7} />
    <Sofa x={1350} />
    <Plant f={f} x={1850} y={894} s={1.2} />
  </g>
)

export const Kitchen: React.FC<{ f: number; water: number; clean: number }> = ({ f, water, clean }) => (
  <g>
    <Frame x={2240} y={320} w={210} h={210}><rect x={2262} y={342} width={166} height={166} fill="#C9E8F2" /><path d="M2282 440l60 -78M2312 470l90 -112" stroke="#fff" strokeWidth={13} strokeLinecap="round" /></Frame>
    <Box x={2215} y={706} w={400} h={188} r={12} fill={C.wood} /><Grain x={2235} y={730} w={360} h={150} n={4} seed={8} />
    <Ink d="M2415 716V890" w={5} />{[2390, 2440].map((x) => <circle key={x} cx={x} cy={790} r={9} fill={C.sun} stroke={C.ink} strokeWidth={5} />)}
    <Box x={2196} y={676} w={438} h={38} r={14} fill={C.white} />
    <Ink d="M2236 680Q2240 722 2320 722T2404 680Z" fill="#BFE6F0" w={6} />
    <Ink d="M2392 680V588Q2392 556 2350 556T2312 590V598" w={33} /><path d="M2392 678V588Q2392 556 2350 556T2312 590V596" stroke="#C9D3DA" strokeWidth={19} fill="none" strokeLinecap="round" />
    {water > 0.02 && <g opacity={water}><path d="M2312 604V712" stroke="#6CC7E8" strokeWidth={21} strokeLinecap="round" /><path d="M2309 610V712" stroke="#D9F5FF" strokeWidth={6} strokeDasharray="22 16" strokeDashoffset={-f * 13} strokeLinecap="round" /></g>}
    <g transform="translate(2540 676)"><Box x={-34} y={-86} w={68} h={86} r={15} fill="#F59CB5" sw={6} /><Ink d="M0 -86V-112H-28" w={9} /><path d="M-17 -44h34" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g>
    <Table x={2790} w={210} top={724} />
    {clean < 0.5 ? (
      <g transform="translate(2790 724)">
        <Ink d="M-58 -26H58L42 0H-42Z" fill="#9AA6B2" /><Ink d="M-6 -30L62 -58" w={19} /><path d="M-6 -30L44 -51" stroke="#fff" strokeWidth={10} strokeLinecap="round" /><circle cx={62} cy={-58} r={9} fill={C.tomato} />
        {lines(7, (i) => {
          const p = ((f + i * 13) % 91) / 91
          return <circle key={i} cx={66 + Math.sin(p * 7 + i) * 26} cy={-66 - p * 290} r={15 + p * 46} fill="#C3C1C9" opacity={(1 - p) * 0.75 * Math.min(1, p * 6)} />
        })}
      </g>
    ) : <Plant f={f} x={2790} y={724} s={0.95 * kf(clean, [0.5, 1], [0.6, 1])} />}
  </g>
)

export const FamilyDecor: React.FC<{ f: number; warm: number }> = ({ f, warm }) => (
  <g>
    <Frame x={3560} y={318} w={250} h={190}>
      <rect x={3580} y={338} width={210} height={150} fill="#FFE7A0" /><ellipse cx={3685} cy={496} rx={120} ry={34} fill="#8AD67F" />
      {[[3630, 420, '#F0824C'], [3685, 436, '#57A6DB'], [3740, 420, '#35A890']].map(([x, y, c], i) => <g key={i}><Ink d={`M${+x - 22} ${+y + 56}q0 -40 22 -40t22 40`} fill={c as string} w={5} /><circle cx={+x} cy={+y} r={20} fill="#EDB489" stroke={C.ink} strokeWidth={5} /></g>)}
    </Frame>
    <ellipse cx={3640} cy={940} rx={580} ry={36} fill="#EF8A6A" stroke={C.ink} strokeWidth={6} /><ellipse cx={3640} cy={938} rx={515} ry={25} fill="none" stroke="#FFE7A0" strokeWidth={8} />
    <Sofa x={3700} w={760} color="#F2B24A" dark="#DB9632" />
    <Lamp x={3110} on={warm} />
    <Plant f={f} x={4215} y={894} s={1.1} />
  </g>
)

export const Puskesmas: React.FC<{ f: number; open: number }> = ({ open }) => (
  <g>
    <Box x={5380} y={430} w={980} h={466} r={8} fill={C.white} sw={9} />
    <rect x={5384} y={760} width={972} height={132} fill="#BFEBCB" />
    <path d="M5320 436L5470 250H6270L6420 436Z" fill="#3FB56B" stroke={C.ink} strokeWidth={10} strokeLinejoin="round" />
    {lines(9, (i) => <path key={i} d={`M${5480 + i * 98} 258L${5400 + i * 118} 430`} stroke="#2F9152" strokeWidth={6} />)}
    <g transform="translate(5870 196)"><circle r={74} fill={C.white} stroke={C.ink} strokeWidth={9} /><path d="M0 -42V42M-42 0H42" stroke={C.leafLo} strokeWidth={29} strokeLinecap="round" /></g>
    <Box x={5610} y={296} w={520} h={100} r={18} fill={C.leaf} sw={8} />
    <text x={5870} y={370} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={72} fill={C.ink}>PUSKESMAS</text>
    {[5440, 6160].map((x) => <g key={x}><Box x={x} y={590} w={150} h={140} r={10} fill="#C9E8F2" /><Ink d={`M${x + 75} 594V726M${x + 4} 660H${x + 146}`} w={6} /><Box x={x - 14} y={726} w={178} h={20} r={7} fill={C.white} sw={6} /></g>)}
    <Box x={5765} y={590} w={210} h={306} r={10} fill="#7A5B45" />
    <g transform={`translate(5769 594) scale(${1 - open * 0.72} 1)`}><Box x={0} y={0} w={100} h={298} r={4} fill="#9ADCF5" sw={6} /></g>
    <g transform={`translate(5971 594) scale(${-(1 - open * 0.72)} 1)`}><Box x={0} y={0} w={100} h={298} r={4} fill="#9ADCF5" sw={6} /></g>
  </g>
)

/** Papan kayu yang turun dengan tali, untuk penanda langkah. */
export const HangingSign: React.FC<{ f: number; x: number; at: number; out: number; w: number; h?: number; children: React.ReactNode; y?: number; swing?: number }> = ({ f, x, at, out, w, h = 132, children, y = 74, swing = 1 }) => {
  if (f < at || f > out + 16) return null
  const d = sp(f, at, 10, 120) - kf(f, [out, out + 14], [0, 1.25], (n) => n * n)
  const rot = Math.sin((f - at) / 7.5) * 5 * Math.exp(-(f - at) / 26) * swing + Math.sin(f / 30) * 0.5
  const yy = -h - 60 + (y + h + 60) * d
  return (
    <g transform={`translate(${x} ${yy}) rotate(${rot} 0 -420)`}>
      {[-w * 0.34, w * 0.34].map((a) => <g key={a}><path d={`M${a} -500V14`} stroke={C.ink} strokeWidth={17} /><path d={`M${a} -500V14`} stroke="#E9C78F" strokeWidth={8} strokeDasharray="13 5" /></g>)}
      <rect x={-w / 2} y={9} width={w} height={h} rx={22} fill={C.ink} stroke={C.ink} strokeWidth={9} />
      <rect x={-w / 2} y={0} width={w} height={h} rx={22} fill={C.wood} stroke={C.ink} strokeWidth={9} />
      <path d={`M${-w / 2 + 20} 12H${w / 2 - 20}`} stroke={C.woodHi} strokeWidth={7} strokeLinecap="round" />
      <Grain x={-w / 2} y={10} w={w} h={h - 20} n={3} seed={w} />
      {children}
    </g>
  )
}

export const Lettering: React.FC<{ x?: number; y?: number; size: number; children: string; fill?: string; anchor?: 'start' | 'middle'; stroke?: number }> = ({ x = 0, y = 0, size, children, fill = C.white, anchor = 'middle', stroke = 0.24 }) => (
  <g fontFamily={FONT} fontWeight={800} fontSize={size} textAnchor={anchor} strokeLinejoin="round">
    <text x={x} y={y + size * 0.07} stroke={C.ink} strokeWidth={size * stroke} fill={C.ink}>{children}</text>
    <text x={x} y={y} stroke={C.ink} strokeWidth={size * stroke} fill={C.ink}>{children}</text>
    <text x={x} y={y} fill={fill}>{children}</text>
  </g>
)

/** Kata kunci yang meletup tepat saat diucapkan. */
export const Pop: React.FC<{ f: number; at: number; out: number; x: number; y: number; size?: number; children: string; fill?: string; rot?: number }> = ({ f, at, out, x, y, size = 58, children, fill, rot = -3 }) => {
  if (f < at || f > out + 8) return null
  const s = sp(f, at, 9, 190) * (1 - kf(f, [out, out + 7], [0, 1]))
  return <g transform={`translate(${x} ${y + Math.sin(f / 16) * 3}) rotate(${rot}) scale(${Math.max(0.001, s)})`}><Lettering size={size} fill={fill}>{children}</Lettering></g>
}
