/*
 * Dunia kartun yang sama dengan video (Video-Remotion/src/world), dipindahkan ke SVG murni
 * supaya Beranda tetap ringan: tanpa gambar, tanpa pustaka tambahan.
 */
import React from 'react'

const mixHex = (t, a, b) => {
  const k = Math.min(1, Math.max(0, t))
  const p = (h, i) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16)
  return `rgb(${[0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * k)).join(' ')})`
}

export const C = {
  ink: "#3B2314",
  wood: "#CF9257",
  woodHi: "#E5B47C",
  woodLo: "#A66B38",
  dark: "#8C5429",
  paper: "#FFF4D9",
  white: "#FFFDF6",
  leaf: "#58D47F",
  leafLo: "#2F9E57",
  sun: "#FFC94D",
  tomato: "#EF6A4C",
  sky: "#A9E2F5",
  teal: "#2F9C8F",
  sage: "#BBD6C1",
  cream: "#FFF1D6",
  floor: "#F6DDB4"
};

export const rand = (i) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const Ink = ({ w = 7, fill = "none", ...p }) => <path fill={fill} stroke={C.ink} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" {...p} />;

export const Box = ({
  x,
  y,
  w,
  h,
  r = 12,
  fill,
  sw = 7
}) => <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={C.ink} strokeWidth={sw} strokeLinejoin="round" />;

export const FAMILY = {
  son: { skin: "#EDB489", hair: "#3A2620", style: "short", shirt: "#F0824C", trim: "#FFE1C4", pants: "#48587A" },
  sister: { skin: "#F4C49C", hair: "#3F2A22", style: "bob", shirt: "#57A6DB", trim: "#EAF6FF", pants: "#FBEBD3", skirt: true },
  mother: { skin: "#F1C096", hair: "#35A890", style: "hijab", shirt: "#FBEBD3", trim: "#E8C99A", pants: "#2C8375", skirt: true, long: true },
  uncle: { skin: "#DDA277", hair: "#33231F", style: "curly", shirt: "#F7B945", trim: "#FFF3D6", pants: "#6B584A" },
  nurse: { skin: "#F0BD94", hair: "#FFFDF6", style: "nurse", shirt: "#8ADBC0", trim: "#FFFDF6", pants: "#FFFDF6", long: true }
};

const elbow = ([sx, sy], [hx, hy], a, b, bend) => {
  const dx = hx - sx;
  const dy = hy - sy;
  const d = Math.min(Math.hypot(dx, dy), a + b - 0.5) || 1;
  const k = (a * a - b * b + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, a * a - k * k));
  return [sx + dx / d * k - dy / d * h * bend, sy + dy / d * k + dx / d * h * bend];
};

const Arm = ({ s, h, bend, look, children }) => {
  const e = elbow(s, h, 74, 72, bend);
  const d = `M${s} L${e} L${h}`;
  const cut = [s[0] + (e[0] - s[0]) * 0.72, s[1] + (e[1] - s[1]) * 0.72];
  const sleeve = look.long ? d : `M${s} L${cut}`;
  const w = look.long ? 36 : 44;
  return <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <circle cx={h[0]} cy={h[1]} r={22} fill={look.skin} stroke={C.ink} strokeWidth={6.5} />
      {!look.long && <>
          <path d={d} stroke={C.ink} strokeWidth={43} />
          <path d={d} stroke={look.skin} strokeWidth={30} />
        </>}
      <path d={sleeve} stroke={C.ink} strokeWidth={w + 13} strokeLinecap={look.long ? "round" : "butt"} />
      <circle cx={s[0]} cy={s[1]} r={(w + 13) / 2} fill={C.ink} />
      <path d={sleeve} stroke={look.shirt} strokeWidth={w} strokeLinecap={look.long ? "round" : "butt"} />
      <circle cx={s[0]} cy={s[1]} r={w / 2} fill={look.shirt} />
      {!look.long && <path d={`M${cut[0] - 1} ${cut[1]}`} />}
      <circle cx={h[0]} cy={h[1]} r={18.5} fill={look.skin} />
      {children}
    </g>;
};

export const Person = ({
  f,
  x,
  y = 900,
  s = 1,
  look,
  face = 0,
  mood = "happy",
  mask = 0,
  left,
  right,
  leftItem,
  rightItem,
  armOver,
  bendR = -1,
  walk = 0,
  lean = 0,
  hop = 0,
  seed = 1
}) => {
  const breathe = Math.sin(f / 17 + seed * 2) * 2.4;
  const step = walk ? Math.sin(f * 0.42) * walk : 0;
  const bob = walk ? Math.abs(Math.cos(f * 0.42)) * 9 * walk : 0;
  const beat = f % 44 / 44;
  const jolt = mood === "cough" && beat < 0.42 ? Math.abs(Math.sin(beat / 0.21 * Math.PI)) : 0;
  const blinkT = (f + seed * 37) % 96;
  const blink = blinkT < 5 ? 0.12 : 1;
  const SL = [-54, -262];
  const SR = [54, -262];
  const hl = left || [-90 - step * 16, -126 + breathe];
  const hr = right || [90 - step * 16, -126 + breathe];
  const fx = face * 15;
  const headRot = lean * 0.4 + jolt * 9 * (face || 1) + Math.sin(f / 23 + seed) * 1.6 + (mood === "sad" ? 5 * (face || 1) : 0);
  const headY = -368 + breathe * 0.7 + jolt * 9 + (mood === "sad" ? 7 : 0);
  const armL = <Arm s={SL} h={hl} bend={hl[1] < -300 && armOver !== "left" ? -1 : 1} look={look}>{leftItem && <g transform={`translate(${hl})`}>{leftItem}</g>}</Arm>;
  const armR = <Arm s={SR} h={hr} bend={hr[1] < -300 && armOver !== "right" ? 1 : bendR} look={look}>{rightItem && <g transform={`translate(${hr})`}>{rightItem}</g>}</Arm>;
  const leg = (sx, k) => {
    const foot = sx + k * 34;
    const lift = Math.max(0, -k * step) * 0;
    return <g key={sx} strokeLinecap="round">
        <ellipse cx={foot + 8 * (face || (sx > 0 ? 0.5 : -0.5))} cy={-13 - lift} rx={33} ry={17} fill={look.skin} stroke={C.ink} strokeWidth={6.5} />
        <path d={`M${sx} -118 L${foot} -32`} stroke={C.ink} strokeWidth={56} strokeLinecap="butt" />
        <path d={`M${sx} -122 L${foot} -36`} stroke={look.skirt ? look.skin : look.pants} strokeWidth={43} strokeLinecap="butt" />
      </g>;
  };
  const eye = (sx) => {
    const ex = sx * 31 + fx * 1.15;
    if (mood === "cough")
      return <path key={sx} d={`M${ex - 11 * sx} -13 L${ex + 9 * sx} -4 L${ex - 11 * sx} 5`} stroke={C.ink} strokeWidth={6.5} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`scale(1)`} />;
    if (mood === "joy")
      return <path key={sx} d={`M${ex - 12} 0 q12 -17 24 0`} stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />;
    return <g key={sx} transform={`translate(${ex} -4) scale(1 ${blink})`}>
        <ellipse rx={9.5} ry={mood === "sad" ? 11 : 13.5} fill={C.ink} />
        <circle cx={3 + face * 1.5} cy={-5} r={3.6} fill="#fff" />
      </g>;
  };
  const browUp = mood === "sad" || mood === "worry" || mood === "cough";
  const brow = (sx) => {
    const bx = sx * 31 + fx * 1.15;
    return <path key={sx} d={browUp ? `M${bx - 13 * sx} -36 L${bx + 12 * sx} -27` : `M${bx - 13} -31 q13 -9 26 0`} stroke={look.style === "nurse" ? "#5B4234" : C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  };
  const mouth = mood === "cough" ? <ellipse cx={fx * 1.6} cy={42} rx={13 + jolt * 6} ry={12 + jolt * 9} fill="#8E2F26" stroke={C.ink} strokeWidth={6} /> : mood === "joy" ? <path d={`M${fx - 25} 28 q25 5 50 0 q-4 32 -25 32 t-25 -32Z`} fill="#B53A2E" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" /> : mood === "talk" ? <ellipse cx={fx * 1.3} cy={38} rx={14} ry={5 + Math.abs(Math.sin(f * 0.55)) * 10} fill="#B53A2E" stroke={C.ink} strokeWidth={6} /> : mood === "sad" || mood === "worry" ? <path d={`M${fx - 14} 45 q14 -14 28 0`} stroke={C.ink} strokeWidth={6.5} fill="none" strokeLinecap="round" /> : <path d={`M${fx - 20} 32 q20 ${mood === "calm" ? 10 : 20} 40 0`} stroke={C.ink} strokeWidth={6.5} fill="none" strokeLinecap="round" />;
  const covered = look.style === "hijab" || look.style === "nurse";
  return <g transform={`translate(${x} ${y - bob - hop}) scale(${s})`}>
      <ellipse cx={0} cy={(bob + hop) / s - 2} rx={96 - hop * 0.2} ry={13} fill={C.ink} opacity={0.16} />
      <g transform={`rotate(${lean + jolt * 5 * (face || 1)})`}>
        {leg(-29, step)}
        {leg(29, -step)}
        {look.style === "bob" && <path transform={`translate(0 ${headY}) rotate(${headRot})`} d="M-98 4C-106 -74 -58 -112 0 -112S106 -74 98 4c-2 30 2 54 10 74 -26 16 -72 18 -108 18s-82 -2 -108 -18c8 -20 12 -44 10 -74Z" fill={look.hair} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />}
        {look.skirt && <path d={`M-62 -152C-72 -110 -84 -78 -${92 + step * 3} -44c26 13 66 15 92 15s66 -2 ${92 + step * 3} -15C84 -78 72 -110 62 -152Z`} fill={look.pants} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />}
        <g transform={`translate(0 -112) scale(1 ${1 + breathe * 4e-3}) translate(0 112)`}>
          <path d="M-52 -286C-70 -276 -76 -250 -77 -214L-80 -126c26 13 54 16 80 16s54 -3 80 -16L77 -214C76 -250 70 -276 52 -286Z" fill={look.shirt} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
          <path d="M44 -278C60 -262 66 -240 67 -212l3 78c-10 4 -20 6 -30 8 14 -44 16 -100 4 -152Z" fill={C.ink} opacity={0.1} />
          {[-226, -188, -150].map((by) => <circle key={by} cx={fx * 0.8} cy={by} r={5.5} fill={look.trim} stroke={C.ink} strokeWidth={3} />)}
          <path d="M-30 -284q30 22 60 0" stroke={C.ink} strokeWidth={15} fill="none" strokeLinecap="round" />
          <path d="M-30 -284q30 22 60 0" stroke={look.trim} strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
        {armOver !== "left" && armL}
        {armOver !== "right" && armR}

        <g transform={`translate(0 ${headY}) rotate(${headRot})`}>
          {!covered && look.style !== "bob" && [-1, 1].map((k) => <circle key={k} cx={k * 84} cy={10} r={17} fill={look.skin} stroke={C.ink} strokeWidth={6.5} />)}
          {covered && <>
              <path d="M-104 -6C-108 -76 -58 -112 0 -112S108 -76 104 -6c-2 40 16 66 6 96 -30 26 -78 30 -110 30s-80 -4 -110 -30c-10 -30 8 -56 6 -96Z" fill={look.style === "nurse" ? "#FFFDF6" : look.hair} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
              <path d="M-52 86q50 30 104 -4" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.45} />
            </>}
          <path d={covered ? "M-70 0C-72 -50 -40 -72 0 -72S72 -50 70 0C68 46 36 72 0 72S-68 46 -70 0Z" : "M-84 -4C-86 -58 -48 -86 0 -86S86 -58 84 -4C82 48 44 80 0 80S-82 48 -84 -4Z"} fill={look.skin} stroke={C.ink} strokeWidth={7} />
          {[-1, 1].map((k) => <ellipse key={k} cx={k * (covered ? 45 : 54) + fx * 0.9} cy={22} rx={14} ry={9} fill="#F08D78" opacity={0.7} />)}
          {look.style === "short" && <path d="M-88 0C-98 -76 -52 -110 6 -106S100 -72 88 0C82 -18 76 -32 66 -42 30 -28 -12 -34 -36 -56 -50 -42 -72 -28 -88 0Z" fill={look.hair} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />}
          {look.style === "bob" && <>
              <path d="M-90 12C-98 -70 -54 -106 4 -104S98 -68 90 12C80 -8 72 -26 62 -44 20 -26 -30 -30 -58 -52 -66 -34 -78 -14 -90 12Z" fill={look.hair} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
              <path d="M58 -70l26 14" stroke={C.ink} strokeWidth={17} strokeLinecap="round" /><path d="M58 -70l26 14" stroke={C.leaf} strokeWidth={9} strokeLinecap="round" />
            </>}
          {look.style === "curly" && ["ink", "fill"].map(
    (pass) => [[-80, -18, 20], [-74, -48, 25], [-46, -76, 29], [-8, -88, 31], [32, -82, 30], [64, -58, 27], [80, -24, 21], [-20, -58, 22], [18, -58, 23], [46, -48, 18], [-50, -46, 18]].map(([cx, cy, r], i) => <circle key={pass + i} cx={cx} cy={cy} r={pass === "ink" ? r + 6.5 : r} fill={pass === "ink" ? C.ink : look.hair} />)
  )}
          {look.style === "nurse" && <path d="M-14 -96h28M0 -110v28" stroke={C.leafLo} strokeWidth={9} strokeLinecap="round" />}
          <g transform={covered ? "scale(.92)" : void 0}>
            {[-1, 1].map(eye)}
            {[-1, 1].map(brow)}
            <path d={`M${fx * 1.7 - 5} 13q6 7 12 0`} stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
            {mask < 0.9 && mouth}
          </g>
          {mask > 0.01 && <g transform={`translate(${fx} 32) scale(${mask})`}>
              <path d="M-50 -14L-84 -22M50 -14L84 -22M-46 22L-78 4M46 22L78 4" stroke={C.ink} strokeWidth={5} strokeLinecap="round" opacity={covered ? 0 : 1} />
              <path d="M-52 -18Q0 -34 52 -18L48 22Q0 54 -48 22Z" fill="#9ADCF5" stroke={C.ink} strokeWidth={6.5} strokeLinejoin="round" />
              <path d="M-34 0q34 -10 68 0M-32 17q32 9 64 0" stroke="#5BA9C9" strokeWidth={4.5} fill="none" strokeLinecap="round" />
            </g>}
        </g>
        {armOver === "left" && armL}
        {armOver === "right" && armR}
      </g>
    </g>;
};

export const Germ = ({ f, x, y, s = 1, i = 0, weak = 0 }) => {
  const r = Math.sin(f / 14 + i * 2) * 14 + rand(i) * 50 - 25;
  const k = s * (1 - weak * 0.55);
  if (k <= 0.02) return null;
  const col = weak > 0.4 ? "#C6CFA0" : "#A4D94A";
  return <g transform={`translate(${x} ${y + Math.sin(f / 11 + i) * 12}) rotate(${r}) scale(${k})`}>
      <path d="M-34 8Q0 -14 34 8" stroke={C.ink} strokeWidth={56} strokeLinecap="round" fill="none" />
      <path d="M-34 8Q0 -14 34 8" stroke={col} strokeWidth={43} strokeLinecap="round" fill="none" />
      <path d="M-34 -3Q0 -24 26 -8" stroke="#D9F59B" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.85} />
      {weak > 0.4 ? <path d="M-20 -4l10 9m0 -9l-10 9M10 -4l10 9m0 -9l-10 9M-8 17q8 -8 16 0" stroke={C.ink} strokeWidth={4.5} strokeLinecap="round" fill="none" /> : <>
          <path d="M-24 -9l14 6M24 -9l-14 6" stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
          <circle cx={-13} cy={4} r={4.6} fill={C.ink} /><circle cx={13} cy={4} r={4.6} fill={C.ink} />
          <path d="M-10 13q10 9 20 0" stroke={C.ink} strokeWidth={4.5} strokeLinecap="round" fill="none" />
        </>}
    </g>;
};


export const lines = (n, fn) => <>{Array.from({ length: n }, (_, i) => fn(i))}</>;

export const Tree = ({ f, x, y = 905, s = 1, i = 0 }) => {
  const sway = Math.sin(f / 26 + i) * 1.6;
  const blobs = [[-70, -300, 82], [70, -310, 86], [0, -390, 96], [-20, -270, 80], [62, -240, 60]];
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Ink d="M-20 0C-14 -90 -16 -150 -26 -220L22 -220C12 -150 14 -90 24 0Z" fill="#A66B38" />
      <g transform={`rotate(${sway} 0 -200)`}>
        {blobs.map(([a, b, r], k) => <circle key={k} cx={a} cy={b} r={r + 7} fill={C.ink} />)}
        {blobs.map(([a, b, r], k) => <circle key={k} cx={a} cy={b} r={r} fill="#5DBB63" />)}
        {[[-80, -330, 34], [20, -420, 42], [80, -340, 30]].map(([a, b, r], k) => <circle key={k} cx={a} cy={b} r={r} fill="#8AD67F" />)}
      </g>
    </g>;
};

export const WindowWall = ({ f, open, curtain, sun }) => {
  const clip = React.useId()
  const X = 330, Y = 330, W = 480, H = 300;
  const a = open * 2.12;
  const leaf = (dir) => {
    const hx = dir === 1 ? X : X + W;
    const fx = hx + dir * (W / 2) * Math.cos(a);
    const p = 34 * Math.sin(a);
    const mid = (hx + fx) / 2;
    const pane = (t0, t1, y0, y1) => {
      const xx = (t) => hx + (fx - hx) * t;
      const yy = (t, v) => Y - p * t + (H + 2 * p * t) * v;
      return `M${xx(t0)} ${yy(t0, y0)}L${xx(t1)} ${yy(t1, y0)}L${xx(t1)} ${yy(t1, y1)}L${xx(t0)} ${yy(t0, y1)}Z`;
    };
    return <g key={dir}>
        <Ink d={pane(0, 1, 0, 1)} fill={C.wood} w={7} />
        <Ink d={pane(0.17, 0.83, 0.1, 0.46)} fill="#C9E8F2" w={5} /><Ink d={pane(0.17, 0.83, 0.55, 0.9)} fill="#C9E8F2" w={5} />
        <circle cx={mid + (fx - mid) * 0.78} cy={Y + H * 0.52} r={9} fill={C.sun} stroke={C.ink} strokeWidth={4.5} />
      </g>;
  };
  const drape = (dir) => {
    const w = 215 - curtain * 118;
    const x0 = dir === 1 ? X - 62 : X + W + 62;
    const n = 5;
    let top = `M${x0} 296`;
    const hem = [];
    for (let i = 0; i <= n; i++) {
      const xx = x0 + dir * (w * i) / n;
      const sway = Math.sin(f / 13 + i * 0.7) * (3 + open * 13) * (0.4 + i / n);
      hem.push(`${xx + dir * sway} ${690 + (i % 2 ? 10 : -4)}`);
    }
    top += `H${x0 + dir * w}L${hem.reverse().join(" Q").replace(/ Q/g, " L")}Z`;
    return <g key={dir}>
        <Ink d={top} fill="#38A995" w={7} />
        {lines(n - 1, (i) => {
      const xx = x0 + dir * (w * (i + 1)) / n;
      const sway = Math.sin(f / 13 + (i + 1) * 0.7) * (3 + open * 13) * (0.4 + (i + 1) / n);
      return <path key={i} d={`M${xx} 304Q${xx} 500 ${xx + dir * sway} 676`} stroke="#24806F" strokeWidth={6} fill="none" strokeLinecap="round" />;
    })}
      </g>;
  };
  return <g>
      <clipPath id={clip}><rect x={X} y={Y} width={W} height={H} /></clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect x={X} y={Y} width={W} height={H} fill={mixHex(open, "#7F82A8", "#A9E2F5")} />
        <circle cx={520} cy={520 - sun * 105} r={52} fill="#FFD66B" stroke={C.ink} strokeWidth={6} opacity={sun} />
        <path d="M320 640V560Q430 490 560 560T820 540V640Z" fill="#7CC884" />
        <g transform="translate(700 660) scale(.52)"><circle cx={0} cy={-190} r={98} fill={C.ink} /><circle cx={0} cy={-190} r={90} fill="#5DBB63" /><Ink d="M-14 0V-120H14V0Z" fill="#A66B38" /></g>
      </g>
      <rect x={X} y={Y} width={W} height={H} fill="none" stroke={C.ink} strokeWidth={34} rx={6} />
      <rect x={X} y={Y} width={W} height={H} fill="none" stroke={C.wood} strokeWidth={21} rx={6} />
      {[1, -1].map(leaf)}
      <Box x={X - 44} y={Y + H + 6} w={W + 88} h={28} r={9} fill={C.woodHi} />
      {[1, -1].map(drape)}
      <Ink d={`M${X - 96} 290H${X + W + 96}`} w={24} /><path d={`M${X - 96} 290H${X + W + 96}`} stroke={C.sun} strokeWidth={12} strokeLinecap="round" />
      {[X - 104, X + W + 104].map((x) => <circle key={x} cx={x} cy={290} r={16} fill={C.sun} stroke={C.ink} strokeWidth={6} />)}
    </g>;
};

export const Sofa = React.memo(({ x, w = 640, color = "#4DB3A5", dark = "#37998B" }) => <g transform={`translate(${x} 0)`}>
    {[-w / 2 + 50, w / 2 - 50].map((a) => <Box key={a} x={a - 13} y={862} w={26} h={36} r={6} fill={C.dark} />)}
    <Box x={-w / 2 + 30} y={600} w={w - 60} h={210} r={46} fill={dark} />
    <Ink d="M0 612V740" w={5} opacity={0.5} />
    <Box x={-w / 2 + 34} y={738} w={w / 2 - 36} h={92} r={30} fill={color} /><Box x={2} y={738} w={w / 2 - 36} h={92} r={30} fill={color} />
    <Box x={-w / 2} y={806} w={w} h={64} r={26} fill={dark} />
    <Box x={-w / 2 - 22} y={680} w={92} h={190} r={42} fill={color} /><Box x={w / 2 - 70} y={680} w={92} h={190} r={42} fill={color} />
  </g>);

export const Table = ({ x, w = 190, top = 742 }) => <g>
    <Ink d={`M${x - w / 2 + 26} ${top + 18}L${x - w / 2 + 10} 896M${x + w / 2 - 26} ${top + 18}L${x + w / 2 - 10} 896`} w={29} />
    <path d={`M${x - w / 2 + 26} ${top + 18}L${x - w / 2 + 10} 892M${x + w / 2 - 26} ${top + 18}L${x + w / 2 - 10} 892`} stroke={C.dark} strokeWidth={15} strokeLinecap="round" />
    <Box x={x - w / 2} y={top} w={w} h={30} r={13} fill={C.woodHi} />
  </g>;

export const Plant = ({ f, x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-62, -34, -8, 22, 50].map((r, i) => <path key={i} d="M0 -58C-34 -108 -28 -160 0 -196C28 -160 34 -108 0 -58Z" transform={`rotate(${r + Math.sin(f / 21 + i) * 3} 0 -58)`} fill={i % 2 ? "#7CCB6E" : "#4FAE5E"} stroke={C.ink} strokeWidth={6.5} strokeLinejoin="round" />)}
    <Ink d="M-46 -72H46L35 0H-35Z" fill="#E27A4E" /><Box x={-54} y={-86} w={108} h={27} r={9} fill="#F0935F" />
  </g>;

export const Frame = ({ x, y, w, h, children }) => <g><Box x={x} y={y} w={w} h={h} r={8} fill={C.wood} /><Box x={x + 17} y={y + 17} w={w - 34} h={h - 34} r={4} fill={C.white} sw={5} />{children}</g>;

export const Puskesmas = ({ open }) => <g>
    <Box x={5380} y={430} w={980} h={466} r={8} fill={C.white} sw={9} />
    <rect x={5384} y={760} width={972} height={132} fill="#BFEBCB" />
    <path d="M5320 436L5470 250H6270L6420 436Z" fill="#3FB56B" stroke={C.ink} strokeWidth={10} strokeLinejoin="round" />
    {lines(9, (i) => <path key={i} d={`M${5480 + i * 98} 258L${5400 + i * 118} 430`} stroke="#2F9152" strokeWidth={6} />)}
    <g transform="translate(5870 196)"><circle r={74} fill={C.white} stroke={C.ink} strokeWidth={9} /><path d="M0 -42V42M-42 0H42" stroke={C.leafLo} strokeWidth={29} strokeLinecap="round" /></g>
    <Box x={5610} y={296} w={520} h={100} r={18} fill={C.leaf} sw={8} />
    <text x={5870} y={370} textAnchor="middle" fontFamily="Grandstander, sans-serif" fontWeight={800} fontSize={72} fill={C.ink}>PUSKESMAS</text>
    {[5440, 6160].map((x) => <g key={x}><Box x={x} y={590} w={150} h={140} r={10} fill="#C9E8F2" /><Ink d={`M${x + 75} 594V726M${x + 4} 660H${x + 146}`} w={6} /><Box x={x - 14} y={726} w={178} h={20} r={7} fill={C.white} sw={6} /></g>)}
    <Box x={5765} y={590} w={210} h={306} r={10} fill="#7A5B45" />
    <g transform={`translate(5769 594) scale(${1 - open * 0.72} 1)`}><Box x={0} y={0} w={100} h={298} r={4} fill="#9ADCF5" sw={6} /></g>
    <g transform={`translate(5971 594) scale(${-(1 - open * 0.72)} 1)`}><Box x={0} y={0} w={100} h={298} r={4} fill="#9ADCF5" sw={6} /></g>
  </g>;

export const Heart = ({ s, fill = "#FF7F6E" }) => <Ink transform={`scale(${s})`} d="M0 46C-58 8 -62 -44 -28 -50 -10 -52 0 -34 0 -28 0 -34 10 -52 28 -50 62 -44 58 8 0 46Z" fill={fill} w={8 / Math.max(0.5, s)} />;
