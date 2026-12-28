import * as THREE from 'three'
import { Bag, ball, cyl, lathe, leaf, limb, makeGeometry, pillow, rbox, seeded, sheet } from './geometryKit'

const TEAK = '#A86E40'
const TEAK_DARK = '#74482A'
const HONEY = '#CB9360'
const BRASS = '#D9A441'
const FLOOR_Y = 0.17

const box = (w, h, d) => rbox(w, h, d, 0, 0)

/* ------------------------------------------------------------------ */
/* Struktur                                                            */
/* ------------------------------------------------------------------ */

function buildWalls() {
  const bag = new Bag()
  const cream = '#FBF3E4'
  const wall = (w, h, d, p) =>
    bag.add(box(w, h, d), cream, { p, ao: 0, shade: (x, y) => 0.9 + 0.1 * Math.min(1, (y - 0.15) / 1.1) })
  // Dinding belakang dengan bukaan jendela
  wall(1.38, 2.4, 0.16, [-1.85, 1.35, -1.96])
  wall(2.16, 2.4, 0.16, [1.45, 1.35, -1.96])
  wall(1.64, 0.66, 0.16, [-0.35, 0.48, -1.96])
  wall(1.64, 0.42, 0.16, [-0.35, 2.34, -1.96])
  // Dinding kiri dengan bukaan jendela
  wall(0.16, 2.4, 1.6, [-2.48, 1.35, -1.06])
  wall(0.16, 2.4, 0.8, [-2.48, 1.35, 1.56])
  wall(0.16, 0.66, 1.44, [-2.48, 0.48, 0.45])
  wall(0.16, 0.42, 1.44, [-2.48, 2.34, 0.45])
  // Sekat ruangan
  wall(0.12, 1.6, 2.2, [0.25, 0.95, -0.78])
  wall(2.16, 1.3, 0.12, [1.38, 0.8, 0.28])
  // Panel bawah berwarna lembut
  const sage = '#A9C7B4'
  const dado = (w, d, p) => bag.add(box(w, 0.58, d), sage, { p, ao: 0.16 })
  dado(2.58, 0.014, [-1.1, 0.46, -1.875])
  dado(2.2, 0.014, [1.42, 0.46, -1.875])
  dado(0.014, 3.8, [-2.395, 0.46, 0.03])
  dado(0.014, 2.18, [0.183, 0.46, -0.78])
  dado(2.12, 0.014, [1.39, 0.46, 0.348])
  return bag.build()
}

function buildTimber() {
  const bag = new Bag()
  // Plin lantai dan lis panel
  for (const [y, h] of [[0.215, 0.09], [0.765, 0.035]]) {
    bag.add(box(2.6, h, 0.03), TEAK_DARK, { p: [-1.1, y, -1.868] })
    bag.add(box(2.2, h, 0.03), TEAK_DARK, { p: [1.42, y, -1.868] })
    bag.add(box(0.03, h, 3.82), TEAK_DARK, { p: [-2.388, y, 0.03] })
    bag.add(box(0.03, h, 2.2), TEAK_DARK, { p: [0.178, y, -0.78] })
    bag.add(box(2.14, h, 0.03), TEAK_DARK, { p: [1.39, y, 0.353] })
  }
  // Penutup atas dinding
  bag.add(rbox(0.2, 0.05, 2.26, 0.015), TEAK, { p: [0.25, 1.77, -0.79] })
  bag.add(rbox(2.24, 0.05, 0.2, 0.015), TEAK, { p: [1.39, 1.47, 0.28] })
  bag.add(rbox(0.22, 0.05, 2.9, 0.015), TEAK, { p: [-2.48, 2.57, 0.55] })
  bag.add(rbox(0.2, 2.42, 0.06, 0.015), TEAK, { p: [-2.48, 1.36, 1.985] })

  // Kusen jendela kiri
  const winL = new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(-2.48, 1.35, 0.45)
  bag.add(rbox(1.42, 0.09, 0.22, 0.015), TEAK_DARK, { p: [0, 0.555, 0], m: winL })
  bag.add(rbox(1.56, 0.07, 0.32, 0.02), TEAK, { p: [0, -0.565, 0.03], m: winL })
  for (const s of [-1, 1]) bag.add(rbox(0.09, 1.06, 0.22, 0.015), TEAK_DARK, { p: [s * 0.655, 0, 0], m: winL })
  bag.add(rbox(1.46, 0.05, 0.2, 0.012), TEAK_DARK, { p: [0, 0.905, 0], m: winL })
  for (const s of [-1, 1]) bag.add(rbox(0.05, 0.3, 0.2, 0.012), TEAK_DARK, { p: [s * 0.7, 0.75, 0], m: winL })

  // Kusen jendela belakang
  const winB = new THREE.Matrix4().makeTranslation(-0.35, 1.55, -1.92)
  bag.add(rbox(1.68, 0.09, 0.2, 0.015), TEAK_DARK, { p: [0, 0.585, 0.03], m: winB })
  bag.add(rbox(1.76, 0.07, 0.28, 0.02), TEAK, { p: [0, -0.585, 0.07], m: winB })
  for (const s of [-1, 1]) bag.add(rbox(0.09, 1.15, 0.2, 0.015), TEAK_DARK, { p: [s * 0.78, 0, 0.03], m: winB })
  bag.add(rbox(0.05, 1.12, 0.06, 0.01), TEAK, { p: [0, 0, 0.03], m: winB })
  bag.add(rbox(1.5, 0.045, 0.06, 0.01), TEAK, { p: [0, 0.14, 0.03], m: winB })

  // Pigura poster, jam, dan foto keluarga
  bag.add(rbox(0.58, 0.74, 0.045, 0.014), TEAK_DARK, { p: [-1.78, 1.55, -1.86] })
  bag.add(cyl(0.215, 0.215, 0.05, 32), TEAK_DARK, { r: [Math.PI / 2, 0, 0], p: [1.45, 1.72, -1.86] })
  bag.add(rbox(0.56, 0.42, 0.04, 0.014), TEAK_DARK, { p: [1.28, 1.08, 0.36] })

  // Kuda-kuda atap
  const roof = roofMatrix()
  for (const x of [-2.5, -1.67, -0.98, 0.28, 1.0, 1.75, 2.5]) {
    bag.add(box(0.075, 0.1, 1.62), TEAK, { p: [x, -0.115, 0], m: roof })
  }
  for (const z of [-0.45, 0.52]) bag.add(box(5.4, 0.05, 0.06), TEAK_DARK, { p: [0, -0.09, z], m: roof })
  bag.add(rbox(5.56, 0.17, 0.045, 0.012), TEAK, { p: [0, -0.045, 0.825], m: roof })
  for (const s of [-1, 1]) bag.add(rbox(0.045, 0.17, 1.68, 0.012), TEAK, { p: [s * 2.76, -0.045, 0], m: roof })
  for (const x of [-0.95, -0.35, 0.25]) bag.add(rbox(0.05, 0.05, 0.92, 0.01), TEAK_DARK, { p: [x, 0.125, 0.1], m: roof })
  for (const z of [-0.33, 0.53]) bag.add(rbox(1.24, 0.05, 0.05, 0.01), TEAK_DARK, { p: [-0.35, 0.125, z], m: roof })

  // Pagar kayu rendah di belakang dan kiri halaman
  const post = (x, z) => {
    bag.add(box(0.05, 0.46, 0.05), HONEY, { p: [x, 0.2, z], ao: 0.4 })
    bag.add(new THREE.ConeGeometry(0.036, 0.05, 4), HONEY, { r: [0, Math.PI / 4, 0], p: [x, 0.455, z], ao: 0 })
  }
  for (let i = 0; i <= 18; i++) post(-4.45 + i * 0.425, -2.5)
  for (let i = 1; i <= 11; i++) post(-4.45, -2.5 + i * 0.425)
  for (const y of [0.13, 0.33]) {
    bag.add(box(7.66, 0.04, 0.025), HONEY, { p: [-0.62, y, -2.47] })
    bag.add(box(0.025, 0.04, 4.7), HONEY, { p: [-4.42, y, -0.15] })
  }
  return bag
}

export function roofMatrix() {
  return new THREE.Matrix4()
    .makeTranslation(0, 2.72, -1.55)
    .multiply(new THREE.Matrix4().makeRotationX(0.38))
}

/** Satu genteng lengkung (20 segitiga) dengan bibir depan yang tebal. */
function archTile(r, len, seg = 5) {
  const pos = []
  const nor = []
  const idx = []
  for (const [z, k] of [[-len / 2, 0.9], [len / 2, 1]]) {
    for (let i = 0; i <= seg; i++) {
      const a = Math.PI - (Math.PI * i) / seg
      pos.push(Math.cos(a) * r * k, Math.sin(a) * r * 0.72 * k + (z > 0 ? 0.022 : 0), z)
      nor.push(Math.cos(a), Math.sin(a), 0)
    }
  }
  const n = seg + 1
  for (let i = 0; i < seg; i++) idx.push(i, n + i, n + i + 1, i, n + i + 1, i + 1)
  const base = pos.length / 3
  for (const k of [1, 0.68]) {
    for (let i = 0; i <= seg; i++) {
      const a = Math.PI - (Math.PI * i) / seg
      pos.push(Math.cos(a) * r * k, Math.sin(a) * r * 0.72 * k + 0.022, len / 2)
      nor.push(0, 0, 1)
    }
  }
  for (let i = 0; i < seg; i++) idx.push(base + i, base + n + i, base + n + i + 1, base + i, base + n + i + 1, base + i + 1)
  return makeGeometry(pos, nor, null, idx)
}

function buildRoof() {
  const bag = new Bag(roofMatrix())
  const rnd = seeded(7)
  bag.add(box(5.5, 0.09, 1.64), '#8A3D22', { ao: 0 })
  const tones = ['#C9623A', '#BF5832', '#D06D43', '#B8522E', '#C76039']
  const cols = 27
  const rows = 8
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const x = -2.65 + (c * 5.3) / (cols - 1)
      const z = -0.73 + r * 0.206
      if (Math.abs(x + 0.35) < 0.66 && z > -0.36 && z < 0.56) continue
      bag.add(archTile(0.094, 0.232), tones[Math.floor(rnd() * tones.length)], {
        p: [x, 0.045, z],
        ao: 0.34,
        shade: () => 0.94 + rnd() * 0.004,
      })
    }
  }
  // Bubungan
  for (let i = 0; i < 14; i++) {
    bag.add(archTile(0.12, 0.42, 6), '#B14E2B', { r: [0, Math.PI / 2, 0], p: [-2.6 + i * 0.4, 0.05, -0.83], ao: 0.3 })
  }
  return bag.build()
}

/* ------------------------------------------------------------------ */
/* Halaman                                                             */
/* ------------------------------------------------------------------ */

function buildGarden() {
  const bag = new Bag()
  const rnd = seeded(21)
  // Alas: rumput di atas lapisan tanah
  bag.add(rbox(8.16, 0.2, 5.86, 0.1, 2), '#86BE6C', {
    p: [-0.68, -0.09, 0.2],
    ao: 0.3,
    shade: (x, y, z) => 0.95 + 0.07 * Math.sin(x * 2.1) * Math.cos(z * 1.7),
  })
  bag.add(rbox(8.06, 0.22, 5.76, 0.08, 1), '#7A5238', { p: [-0.68, -0.25, 0.2], ao: 0.4 })

  // Rumpun rumput
  const inHouse = (x, z) => x > -2.75 && x < 2.75 && z > -2.2 && z < 2.7
  let placed = 0
  while (placed < 150) {
    const x = -4.6 + rnd() * 7.85
    const z = -2.6 + rnd() * 5.6
    if (inHouse(x, z)) continue
    placed++
    const h = 0.06 + rnd() * 0.08
    const tone = ['#6FAE58', '#94CC74', '#5E9C4C'][placed % 3]
    for (let k = 0; k < 3; k++) {
      const a = rnd() * Math.PI * 2
      const dx = Math.cos(a)
      const dz = Math.sin(a)
      bag.add(
        makeGeometry(
          [-dz * 0.012, 0, dx * 0.012, dz * 0.012, 0, -dx * 0.012, dx * h * 0.45, h, dz * h * 0.45],
          [0, 1, 0, 0, 1, 0, 0, 1, 0],
          null,
          [0, 1, 2, 0, 2, 1]
        ),
        tone,
        { p: [x, 0.005, z], ao: 0.35 }
      )
    }
  }
  // Bunga kecil
  const petals = ['#FFFFFF', '#FBD15B', '#F59CB5']
  for (let i = 0; i < 22; i++) {
    let x = 0
    let z = 0
    do {
      x = -4.4 + rnd() * 7.4
      z = -2.3 + rnd() * 5.1
    } while (inHouse(x, z))
    bag.add(cyl(0.005, 0.006, 0.1, 4), '#5E9C4C', { p: [x, 0.05, z], ao: 0 })
    bag.add(ball(0.027, 0.012, 0.027, 6, 4), petals[i % 3], { p: [x, 0.105, z], ao: 0 })
    bag.add(ball(0.011, 0.011, 0.011, 5, 4), '#F2A93B', { p: [x, 0.115, z], ao: 0 })
  }
  // Batu pijakan dan semak
  for (const [x, z, r] of [[-0.95, 2.83, 0.17], [-0.42, 2.92, 0.14], [-3.0, 2.35, 0.13], [-3.35, 1.95, 0.15]]) {
    bag.add(cyl(r, r * 1.08, 0.05, 9), '#B9BDC4', { s: [1.2, 1, 0.9], p: [x, 0.02, z] })
  }
  return bag.build()
}

/** Gumpalan daun: kartu daun kecil yang menghadap ke luar bola, terlihat rimbun tanpa banyak poligon. */
function foliage(bag, center, radius, count, tones, rnd, squash = 0.86) {
  const n = new THREE.Vector3()
  const q = new THREE.Quaternion()
  const twist = new THREE.Quaternion()
  const Z = new THREE.Vector3(0, 0, 1)
  bag.add(new THREE.IcosahedronGeometry(radius * 0.84, 2).scale(1, squash, 1), tones[0], { p: center, ao: 0.4, shade: () => 0.74 })
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count
    const a = i * 2.39996
    const rr = Math.sqrt(1 - y * y)
    n.set(Math.cos(a) * rr, y, Math.sin(a) * rr)
    const size = (0.105 + rnd() * 0.05) * (0.7 + radius * 0.6)
    q.setFromUnitVectors(Z, n)
    twist.setFromAxisAngle(n, rnd() * Math.PI * 2)
    q.premultiply(twist)
    const g = makeGeometry(
      [0, -size * 0.62, 0, size * 0.38, 0, size * 0.1, 0, size * 0.62, size * 0.22, -size * 0.38, 0, size * 0.1, 0, 0, size * 0.24],
      null,
      null,
      [0, 1, 4, 1, 2, 4, 2, 3, 4, 3, 0, 4]
    )
    g.applyQuaternion(q)
    // Normal mengikuti bola supaya bayangannya lembut
    const nor = g.attributes.normal
    for (let k = 0; k < nor.count; k++) nor.setXYZ(k, n.x, n.y, n.z)
    const k = 0.72 + 0.3 * (0.5 + 0.5 * y) + rnd() * 0.08
    bag.add(g, tones[1 + (i % (tones.length - 1))], {
      p: [center[0] + n.x * radius * 0.82, center[1] + n.y * radius * 0.82 * squash, center[2] + n.z * radius * 0.82],
      ao: 0,
      shade: () => k,
    })
  }
}

function buildTree() {
  const bag = new Bag()
  const rnd = seeded(5)
  const at = [-3.95, -0.02, 0.28]
  const off = (x, y, z) => [at[0] + x, at[1] + y, at[2] + z]
  const bark = '#7B5537'
  bag.add(limb(off(0, 0, 0), off(0.05, 0.75, 0.02), 0.14, 0.09, 9), bark, { ao: 0.3 })
  bag.add(limb(off(0.05, 0.72, 0.02), off(-0.05, 1.4, -0.02), 0.09, 0.05, 8), bark, { ao: 0 })
  bag.add(limb(off(0.05, 0.78, 0.02), off(0.3, 1.25, 0.32), 0.055, 0.03, 7), bark, { ao: 0 })
  bag.add(limb(off(0.0, 0.95, 0), off(-0.32, 1.32, -0.2), 0.05, 0.03, 7), bark, { ao: 0 })
  for (let i = 0; i < 5; i++) {
    const a = i * 1.26
    bag.add(limb(off(0, 0.03, 0), off(Math.cos(a) * 0.26, -0.02, Math.sin(a) * 0.26), 0.06, 0.02, 6), bark, { ao: 0 })
  }
  const g = ['#3F8F47', '#58AC54', '#79C566', '#4A9C4C']
  foliage(bag, off(0, 1.72, 0), 0.58, 230, g, rnd)
  foliage(bag, off(0.34, 1.36, 0.42), 0.38, 120, g, rnd)
  foliage(bag, off(-0.38, 1.42, -0.26), 0.42, 130, g, rnd)
  foliage(bag, off(0.12, 1.4, -0.44), 0.34, 90, g, rnd)
  return bag.build()
}

/** Tanaman pot berdaun lebar dan lidah mertua. */
function addPlant(leafBag, matteBag, [x, y, z], kind, scale = 1, rnd) {
  if (kind === 'broad') {
    for (let i = 0; i < 17; i++) {
      const ring = i < 6 ? 0 : i < 12 ? 1 : 2
      const a = i * 2.39996
      const len = (0.34 - ring * 0.045) * scale
      const m = new THREE.Matrix4()
        .makeTranslation(x, y + ring * 0.055 * scale, z)
        .multiply(new THREE.Matrix4().makeRotationY(a))
        .multiply(new THREE.Matrix4().makeRotationX(0.62 - ring * 0.24))
      leafBag.add(leaf(len, 0.15 * scale, 0.75, 4), ['#4FA65A', '#6BBE68', '#3E9150'][i % 3], { m, ao: 0.4 })
    }
  } else if (kind === 'snake') {
    for (let i = 0; i < 9; i++) {
      const a = i * 2.39996
      const len = (0.4 + rnd() * 0.2) * scale
      const m = new THREE.Matrix4()
        .makeTranslation(x + Math.cos(a) * 0.045 * scale, y, z + Math.sin(a) * 0.045 * scale)
        .multiply(new THREE.Matrix4().makeRotationY(a))
        .multiply(new THREE.Matrix4().makeRotationX(0.1 + rnd() * 0.16))
      leafBag.add(leaf(len, 0.085 * scale, 0.14, 5), ['#4C9A5C', '#8CC56A', '#3D8650'][i % 3], {
        m,
        ao: 0.35,
        shade: (_, yy) => 0.94 + 0.12 * Math.sin(yy * 60),
      })
    }
  }
  matteBag.add(cyl(0.135 * scale, 0.135 * scale, 0.02, 14), '#4A3223', { p: [x, y - 0.005, z], ao: 0 })
}

const potProfile = (k) =>
  lathe([[0.001, 0], [0.115, 0], [0.125, 0.012], [0.165, 0.235], [0.19, 0.24], [0.194, 0.3], [0.178, 0.312], [0.158, 0.3], [0.15, 0.24]], 20).scale(k, k, k)

/* ------------------------------------------------------------------ */
/* Perabot                                                             */
/* ------------------------------------------------------------------ */

function addLegs(bag, color, pts, h, y0, rt = 0.028, rb = 0.018, splay = 0.03) {
  for (const [x, z, sx, sz] of pts) {
    bag.add(limb([x + sx * splay, y0 + rb, z + sz * splay], [x, y0 + h, z], rb, rt, 8), color, { ao: 0.2 })
  }
}

const fourLegs = (cx, cz, w, d) => [
  [cx - w, cz - d, -1, -1],
  [cx + w, cz - d, 1, -1],
  [cx - w, cz + d, -1, 1],
  [cx + w, cz + d, 1, 1],
]

function addFurniture(wood, matte, gloss, brass, leaves) {
  const rnd = seeded(33)
  const Y = FLOOR_Y

  // ---- Ruang tamu: sofa ----
  const sx = -1.05
  const sz = 0.95
  addLegs(wood, TEAK_DARK, fourLegs(sx, sz - 0.58, 0.6, 0.22), 0.12, Y, 0.03, 0.02)
  wood.add(rbox(1.44, 0.07, 0.62, 0.025), TEAK, { p: [sx, Y + 0.15, sz - 0.58] })
  const teal = '#2F8F86'
  const tealDark = '#26786F'
  for (const s of [-1, 1]) {
    matte.add(rbox(0.63, 0.17, 0.58, 0.065, 2), teal, { p: [sx + s * 0.32, Y + 0.27, sz - 0.55], ao: 0.3 })
    matte.add(rbox(0.64, 0.42, 0.18, 0.075, 2), tealDark, { r: [-0.14, 0, 0], p: [sx + s * 0.32, Y + 0.5, sz - 0.8], ao: 0.3 })
    matte.add(rbox(0.15, 0.36, 0.64, 0.07, 2), tealDark, { p: [sx + s * 0.71, Y + 0.33, sz - 0.57], ao: 0.3 })
  }
  matte.add(pillow(0.3, 0.3, 0.13), '#F2B544', { r: [-0.28, 0.25, 0.12], p: [sx - 0.46, Y + 0.49, sz - 0.62], ao: 0.12 })
  matte.add(pillow(0.28, 0.28, 0.12), '#F8E6CB', { r: [-0.28, -0.2, -0.1], p: [sx + 0.44, Y + 0.48, sz - 0.62], ao: 0.12 })
  // Meja tamu
  wood.add(rbox(1.0, 0.055, 0.56, 0.026, 2), HONEY, { p: [sx, Y + 0.27, sz + 0.25] })
  wood.add(rbox(0.82, 0.03, 0.4, 0.012), TEAK, { p: [sx, Y + 0.1, sz + 0.25] })
  addLegs(wood, TEAK_DARK, fourLegs(sx, sz + 0.25, 0.39, 0.19), 0.25, Y, 0.028, 0.02, 0.035)
  // Buku di rak bawah dan toples kue di atas meja
  matte.add(rbox(0.22, 0.03, 0.16, 0.006), '#D9694A', { r: [0, 0.2, 0], p: [sx - 0.15, Y + 0.13, sz + 0.25] })
  matte.add(rbox(0.2, 0.025, 0.15, 0.006), '#4C86A8', { r: [0, -0.1, 0], p: [sx - 0.15, Y + 0.158, sz + 0.25] })
  gloss.add(lathe([[0.001, 0], [0.06, 0], [0.068, 0.02], [0.068, 0.085], [0.05, 0.1], [0.001, 0.1]], 16), '#F3DDB3', { p: [sx + 0.33, Y + 0.3, sz + 0.2] })
  gloss.add(lathe([[0.056, 0], [0.058, 0.02], [0.02, 0.034], [0.018, 0.05], [0.001, 0.056]], 16), '#D2553D', { p: [sx + 0.33, Y + 0.4, sz + 0.2] })

  // ---- Kamar tidur ----
  const bx = 1.4
  const bz = -0.95
  wood.add(rbox(1.5, 0.16, 1.58, 0.03), TEAK, { p: [bx, Y + 0.19, bz] })
  addLegs(wood, TEAK_DARK, fourLegs(bx, bz, 0.66, 0.7), 0.12, Y, 0.045, 0.036, 0)
  for (const s of [-1, 1]) wood.add(rbox(0.075, 0.86, 0.09, 0.02), TEAK_DARK, { p: [bx + s * 0.72, Y + 0.43, bz - 0.75] })
  wood.add(rbox(1.44, 0.09, 0.075, 0.025), TEAK_DARK, { p: [bx, Y + 0.82, bz - 0.75] })
  for (let i = 0; i < 9; i++) {
    wood.add(rbox(0.105, 0.5, 0.035, 0.012), i % 2 ? HONEY : TEAK, { p: [bx - 0.58 + i * 0.145, Y + 0.54, bz - 0.75] })
  }
  // Nakas
  wood.add(rbox(0.42, 0.36, 0.4, 0.02), HONEY, { p: [2.28, Y + 0.27, -0.5] })
  wood.add(rbox(0.46, 0.035, 0.44, 0.014), TEAK, { p: [2.28, Y + 0.46, -0.5] })
  addLegs(wood, TEAK_DARK, fourLegs(2.28, -0.5, 0.16, 0.15), 0.1, Y, 0.022, 0.016, 0.01)
  for (const y of [0.18, 0.345]) {
    wood.add(rbox(0.35, 0.135, 0.02, 0.01), TEAK, { p: [2.28, Y + y, -0.295] })
    brass.add(ball(0.017, 0.017, 0.017, 10, 8), BRASS, { p: [2.28, Y + y, -0.275] })
  }
  // Lemari
  const w = [2.28, -1.53]
  wood.add(rbox(0.46, 1.42, 0.68, 0.02), TEAK, { p: [w[0], Y + 0.77, w[1]], ao: 0.25 })
  wood.add(rbox(0.53, 0.06, 0.75, 0.022), TEAK_DARK, { p: [w[0], Y + 1.5, w[1]] })
  wood.add(rbox(0.5, 0.08, 0.72, 0.015), TEAK_DARK, { p: [w[0], Y + 0.04, w[1]] })
  for (const s of [-1, 1]) {
    const z = w[1] + s * 0.165
    wood.add(rbox(0.03, 1.26, 0.31, 0.012), HONEY, { p: [w[0] - 0.235, Y + 0.78, z] })
    for (const [y, h] of [[0.46, 0.5], [1.09, 0.5]]) {
      wood.add(rbox(0.02, h, 0.2, 0.014), TEAK, { p: [w[0] - 0.252, Y + y, z] })
    }
    brass.add(limb([w[0] - 0.275, Y + 0.72, w[1] + s * 0.035], [w[0] - 0.275, Y + 0.84, w[1] + s * 0.035], 0.009, 0.009, 7), BRASS)
  }
  matte.add(rbox(0.34, 0.16, 0.42, 0.03), '#D8B98A', { p: [w[0], Y + 1.61, w[1]] })

  // ---- Ruang keluarga ----
  const fx = 1.28
  const fz = 1.3
  wood.add(rbox(0.86, 0.05, 0.5, 0.024, 2), HONEY, { p: [fx, Y + 0.23, fz] })
  addLegs(wood, TEAK_DARK, fourLegs(fx, fz, 0.33, 0.16), 0.2, Y + 0.02, 0.026, 0.02, 0.03)
  // Teko, cangkir, dan piring kue
  const top = Y + 0.256
  const mug = (x, z, c) => {
    gloss.add(lathe([[0.001, 0], [0.034, 0], [0.041, 0.012], [0.045, 0.075], [0.04, 0.077], [0.036, 0.062], [0.001, 0.06]], 16), c, { p: [x, top, z] })
    gloss.add(new THREE.TorusGeometry(0.024, 0.0065, 6, 14), c, { p: [x + 0.052, top + 0.04, z], ao: 0 })
    matte.add(cyl(0.037, 0.037, 0.004, 14), '#8A4B22', { p: [x, top + 0.064, z], ao: 0 })
  }
  mug(fx - 0.27, fz + 0.1, '#FDF6E8')
  mug(fx + 0.27, fz + 0.06, '#BFE6DC')
  gloss.add(lathe([[0.001, 0], [0.05, 0], [0.078, 0.03], [0.084, 0.065], [0.062, 0.108], [0.036, 0.118], [0.03, 0.128], [0.008, 0.136], [0.012, 0.15], [0.001, 0.158]], 18), '#E8785A', { p: [fx - 0.02, top, fz - 0.1] })
  gloss.add(limb([fx - 0.09, top + 0.05, fz - 0.1], [fx - 0.145, top + 0.108, fz - 0.1], 0.016, 0.009, 7), '#E8785A', { ao: 0 })
  gloss.add(new THREE.TorusGeometry(0.036, 0.0075, 6, 14), '#E8785A', { p: [fx + 0.075, top + 0.065, fz - 0.1], ao: 0 })
  gloss.add(lathe([[0.001, 0], [0.05, 0], [0.09, 0.014], [0.086, 0.018], [0.001, 0.008]], 18), '#FDF6E8', { p: [fx, top, fz + 0.13] })
  for (let i = 0; i < 5; i++) {
    matte.add(ball(0.027, 0.018, 0.018, 8, 6), i % 2 ? '#D9923F' : '#E5A853', {
      r: [0, i * 1.3, 0],
      p: [fx + Math.cos(i * 1.26) * 0.036, top + 0.026, fz + 0.13 + Math.sin(i * 1.26) * 0.036],
    })
  }
  // Lampu berdiri: tiang kuningan
  const lx = 2.1
  const lz = 0.72
  brass.add(lathe([[0.001, 0], [0.15, 0], [0.155, 0.015], [0.06, 0.034], [0.02, 0.05], [0.015, 0.3], [0.02, 0.32], [0.013, 0.34], [0.013, 1.12], [0.001, 1.12]], 18), BRASS, { p: [lx, Y, lz] })

  // ---- Teras: pot, lampu dinding, keset ----
  gloss.add(potProfile(1.05), '#C8673F', { p: [-2.15, 0, 2.42] })
  gloss.add(potProfile(0.95), '#F1E4CF', { p: [0.86, 0, 2.42] })
  addPlant(leaves, matte, [-2.15, 0.29, 2.42], 'broad', 1.15, rnd)
  addPlant(leaves, matte, [0.86, 0.26, 2.42], 'snake', 1.05, rnd)
  brass.add(limb([-2.48, 1.86, 2.0], [-2.48, 1.92, 2.13], 0.013, 0.013, 7), BRASS)
  brass.add(lathe([[0.001, 0.1], [0.075, 0.03], [0.08, 0.018], [0.062, 0.018]].reverse(), 14), '#4B4238', { p: [-2.48, 1.86, 2.14] })
  brass.add(cyl(0.05, 0.035, 0.016, 12), '#4B4238', { p: [-2.48, 1.7, 2.14] })
  matte.add(rbox(0.86, 0.018, 0.36, 0.008), '#B98352', { p: [-0.7, 0.112, 2.3] })
  matte.add(rbox(0.72, 0.012, 0.24, 0.005), '#8A5A34', { p: [-0.7, 0.12, 2.3] })
  // Sandal di teras
  for (const [x, z, c] of [[-1.42, 2.28, '#3E6FA8'], [-1.3, 2.28, '#3E6FA8'], [-1.62, 2.34, '#D9694A'], [-1.74, 2.33, '#D9694A']]) {
    matte.add(rbox(0.075, 0.022, 0.17, 0.01), c, { p: [x, 0.112, z] })
    matte.add(new THREE.TorusGeometry(0.03, 0.007, 5, 10, Math.PI), '#F8FAFC', { p: [x, 0.12, z - 0.02], ao: 0 })
  }
  // Teras dan fondasi
  matte.add(rbox(2.5, 0.12, 0.74, 0.03), '#D5CDC0', { p: [-0.7, 0.045, 2.3] })
  matte.add(rbox(5.2, 0.17, 4.2, 0.03), '#B7AEA2', { p: [0, 0.055, -0.03] })

  // Batang tirai
  brass.add(limb([-1.33, 2.27, -1.78], [0.63, 2.27, -1.78], 0.02, 0.02, 9), BRASS)
  for (const x of [-1.36, 0.66]) brass.add(ball(0.042, 0.042, 0.042, 12, 9), BRASS, { p: [x, 2.27, -1.78] })
}

/* ------------------------------------------------------------------ */
/* Bagian yang berubah mengikuti cerita                                */
/* ------------------------------------------------------------------ */

function buildWindowLeaf(sideSign) {
  const wood = new Bag()
  const c = sideSign * 0.28
  for (const y of [-0.45, 0.45]) wood.add(rbox(0.56, 0.08, 0.05, 0.012), HONEY, { p: [c, y, 0] })
  for (const x of [-0.24, 0.24]) wood.add(rbox(0.08, 0.98, 0.052, 0.012), HONEY, { p: [c + x, 0, 0] })
  wood.add(rbox(0.42, 0.03, 0.035, 0.008), TEAK, { p: [c, 0.14, 0] })
  wood.add(rbox(0.03, 0.84, 0.035, 0.008), TEAK, { p: [c, 0, 0] })
  wood.add(limb([c + sideSign * 0.235, -0.1, 0.045], [c + sideSign * 0.235, 0, 0.045], 0.011, 0.011, 7), '#F2C261')
  return { wood: wood.build(), glass: new THREE.PlaneGeometry(0.42, 0.84).translate(c, 0, 0) }
}

function buildRoster() {
  // Roster keramik berlubang di atas jendela
  const bag = new Bag(new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(-2.48, 2.1, 0.45))
  for (let i = 0; i < 6; i++) {
    const x = -0.56 + i * 0.224
    for (const s of [-1, 1]) {
      bag.add(box(0.214, 0.03, 0.1), '#FFFFFF', { p: [x, s * 0.105, 0], ao: 0 })
      bag.add(box(0.028, 0.24, 0.1), '#FFFFFF', { p: [x + s * 0.095, 0, 0], ao: 0 })
      bag.add(box(0.022, 0.25, 0.07), '#F1F5F4', { r: [0, 0, s * 0.72], p: [x, 0, 0], ao: 0 })
    }
  }
  return bag.build()
}

function buildCurtain() {
  const bag = new Bag()
  const fold = (u) => Math.sin(u * Math.PI * 9)
  bag.add(
    sheet((u, v) => {
      const flare = 0.62 + 0.38 * v
      return [(u - 0.5) * 0.7, 0.68 - v * 1.36, fold(u) * 0.036 * flare + Math.sin(u * 5 + v * 3) * 0.008]
    }, 44, 5),
    '#FFFFFF',
    { ao: 0.12, shade: (x) => 0.84 + 0.16 * fold(x / 0.7 + 0.5) }
  )
  for (let i = 0; i < 5; i++) {
    bag.add(new THREE.TorusGeometry(0.03, 0.006, 5, 10), '#F3D28B', { r: [0, Math.PI / 2, 0], p: [-0.3 + i * 0.15, 0.7, 0], ao: 0 })
  }
  return bag.build()
}

function buildBedding() {
  const linen = new Bag()
  const X = 1.4
  const Z = -0.95
  const Y = FLOOR_Y
  linen.add(rbox(1.38, 0.17, 1.46, 0.06, 2), '#FFFFFF', { p: [X, Y + 0.35, Z + 0.02], ao: 0.2 })
  for (const s of [-1, 1]) {
    linen.add(pillow(0.58, 0.36, 0.2), '#FFFFFF', { r: [-Math.PI / 2 + 0.36, 0, s * 0.05], p: [X + s * 0.33, Y + 0.52, Z - 0.5], ao: 0.12 })
  }
  linen.add(rbox(1.44, 0.035, 0.2, 0.016), '#F3FBF8', { p: [X, Y + 0.468, Z - 0.13], ao: 0 })

  // Selimut yang jatuh di kedua sisi ranjang
  const quilt = new Bag()
  quilt.add(
    sheet((u, v) => {
      const half = 0.72
      const drop = 0.2
      const t = (u - 0.5) * 2 * (half + drop)
      const over = Math.max(0, Math.abs(t) - half)
      const side = Math.sign(t)
      const along = v * 1.0
      const z = Z - 0.06 + Math.min(along, 0.835)
      const foot = Math.max(0, along - 0.835)
      const wrinkle = Math.sin(t * 7 + v * 4) * 0.005 + Math.sin(v * 16 + t * 2) * 0.004
      return [
        X + (over > 0 ? side * (half + 0.014 + Math.sin(v * 22) * 0.012 * (over / drop)) : t),
        Y + 0.462 + wrinkle - over - foot,
        z,
      ]
    }, 26, 16),
    '#FFFFFF',
    {
      ao: 0.18,
      // Motif kotak lembut
      shade: (x, _y, z) => (Math.abs(Math.sin(x * 11)) > 0.93 || Math.abs(Math.sin(z * 11)) > 0.93 ? 1.18 : 0.94),
    }
  )
  return { linen: linen.build(), quilt: quilt.build() }
}

function buildRug() {
  const bag = new Bag()
  const p = [1.32, FLOOR_Y + 0.012, 1.12]
  bag.add(rbox(1.96, 0.024, 1.42, 0.011), '#C9583F', { p, ao: 0 })
  bag.add(rbox(1.8, 0.026, 1.26, 0.011), '#FBE3B4', { p, ao: 0 })
  bag.add(rbox(1.7, 0.028, 1.16, 0.011), '#E9A94F', { p, ao: 0 })
  bag.add(rbox(1.52, 0.03, 0.98, 0.011), '#FBEBCB', { p, ao: 0 })
  // Motif belah ketupat
  for (let i = -3; i <= 3; i++) {
    for (const z of [-0.38, 0.38]) {
      bag.add(box(0.09, 0.005, 0.09), i % 2 ? '#C9583F' : '#3E8F86', { r: [0, Math.PI / 4, 0], p: [p[0] + i * 0.21, p[1] + 0.0155, p[2] + z], ao: 0 })
    }
  }
  // Rumbai
  for (let i = 0; i < 22; i++) {
    for (const s of [-1, 1]) {
      bag.add(box(0.05, 0.008, 0.018), '#FBE3B4', { p: [p[0] + s * 1.0, p[1] - 0.005, p[2] - 0.66 + i * 0.063], ao: 0 })
    }
  }
  return bag.build()
}

function buildEtiquetteProps() {
  // Kotak tisu dan tempat sampah tertutup: muncul saat etika batuk diterapkan
  const bag = new Bag()
  const t = [-1.05, FLOOR_Y + 0.298, 1.2]
  bag.add(rbox(0.25, 0.095, 0.15, 0.018), '#5FB7DB', { p: [t[0], t[1] + 0.048, t[2]] })
  bag.add(rbox(0.252, 0.026, 0.152, 0.01), '#FFFFFF', { p: [t[0], t[1] + 0.045, t[2]], ao: 0 })
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Matrix4().makeTranslation(t[0], t[1] + 0.088, t[2]).multiply(new THREE.Matrix4().makeRotationY(i * 1.05))
    bag.add(sheet((u, v) => [(u - 0.5) * 0.1 * (0.4 + v), v * 0.09, Math.sin(u * 6 + i) * 0.02 * v], 5, 3), '#FFFFFF', { m, ao: 0.1 })
  }
  const b = [-2.16, FLOOR_Y, 1.5]
  bag.add(lathe([[0.001, 0], [0.105, 0], [0.112, 0.012], [0.132, 0.3], [0.126, 0.305]], 18), '#3FA787', { p: b, ao: 0.25 })
  bag.add(lathe([[0.14, 0.3], [0.142, 0.322], [0.1, 0.362], [0.03, 0.378], [0.001, 0.38]], 18), '#2C7F68', { p: b, ao: 0 })
  bag.add(rbox(0.07, 0.016, 0.05, 0.006), '#4B5563', { p: [b[0] + 0.125, b[1] + 0.02, b[2]] })
  return bag.build()
}

function buildSmoking() {
  const bag = new Bag()
  const p = [2.28, FLOOR_Y + 0.478, -0.5]
  bag.add(lathe([[0.001, 0], [0.085, 0], [0.105, 0.045], [0.092, 0.046], [0.076, 0.014], [0.001, 0.012]], 18), '#7C8794', { p, ao: 0.1 })
  bag.add(ball(0.05, 0.01, 0.05, 8, 5), '#4B4F55', { p: [p[0], p[1] + 0.014, p[2]] })
  const cig = (a, b) => {
    const A = new THREE.Vector3(...a)
    const B = new THREE.Vector3(...b)
    const mid = A.clone().lerp(B, 0.3).toArray()
    const end = B.clone().add(B.clone().sub(A).normalize().multiplyScalar(0.012)).toArray()
    bag.add(limb(a, mid, 0.0095, 0.0095, 7), '#D99A55', { ao: 0 })
    bag.add(limb(mid, b, 0.0095, 0.0095, 7), '#FBFAF6', { ao: 0 })
    bag.add(limb(b, end, 0.009, 0.007, 7), '#FF7A3D', { ao: 0, shade: () => 2.2 })
  }
  cig([p[0] - 0.13, p[1] + 0.062, p[2] + 0.02], [p[0] - 0.02, p[1] + 0.05, p[2]])
  cig([p[0] + 0.11, p[1] + 0.064, p[2] + 0.06], [p[0] + 0.02, p[1] + 0.046, p[2] + 0.01])
  bag.add(rbox(0.07, 0.03, 0.1, 0.006), '#C94A3B', { r: [0, 0.5, 0], p: [p[0] + 0.12, p[1] + 0.015, p[2] - 0.11] })
  return bag.build()
}

function buildBedsidePlant() {
  const pot = new Bag()
  const leaves = new Bag()
  const p = [2.28, FLOOR_Y + 0.478, -0.5]
  pot.add(potProfile(0.52), '#F4FBF8', { p })
  addPlant(leaves, pot, [p[0], p[1] + 0.14, p[2]], 'broad', 0.72, seeded(3))
  return { pot: pot.build(), leaves: leaves.build() }
}

function buildHeart() {
  const s = new THREE.Shape()
  s.moveTo(0, -0.13)
  s.bezierCurveTo(-0.17, -0.01, -0.13, 0.13, -0.055, 0.12)
  s.bezierCurveTo(-0.02, 0.118, 0, 0.09, 0, 0.066)
  s.bezierCurveTo(0, 0.09, 0.02, 0.118, 0.055, 0.12)
  s.bezierCurveTo(0.13, 0.13, 0.17, -0.01, 0, -0.13)
  return new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.02, bevelSegments: 3, curveSegments: 8 }).center()
}

/** Basil TBC berbentuk batang agak melengkung. */
function buildBacillus() {
  const bag = new Bag()
  const pts = [[-0.075, -0.012, 0], [-0.028, 0.01, 0], [0.028, 0.01, 0], [0.075, -0.012, 0]]
  for (let i = 0; i < 3; i++) bag.add(limb(pts[i], pts[i + 1], 0.036, 0.036, 9), '#9BD13F', { ao: 0.3 })
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4
    const x = -0.07 + i * 0.0175
    bag.add(ball(0.0085, 0.0085, 0.0085, 5, 4), '#5F9422', { p: [x, Math.sin(a) * 0.036 + 0.004, Math.cos(a) * 0.036], ao: 0 })
  }
  return bag.build()
}

/** Berkas cahaya dari jendela belakang ke lantai, memudar lewat alpha per vertex. */
function buildSunShaft() {
  const pos = []
  const uv = []
  const col = []
  const idx = []
  const layers = 6
  for (let i = 0; i < layers; i++) {
    const y = 1.04 + (i / (layers - 1)) * 1.04
    const t = (y - 0.2) / 0.75
    const b = pos.length / 3
    pos.push(-1.08, y, -1.83, 0.38, y, -1.83, 0.38 - t * 0.1, 0.2, -1.83 + t, -1.08 - t * 0.1, 0.2, -1.83 + t)
    uv.push(0, 0.5, 1, 0.5, 1, 0.5, 0, 0.5)
    col.push(1, 1, 1, 0.42, 1, 1, 1, 0.42, 1, 1, 1, 0.03, 1, 1, 1, 0.03)
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3)
  }
  const g = makeGeometry(pos, null, uv, idx)
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 4))
  return g
}

/** Siluet pegunungan Garut di cakrawala. */
function buildMountains() {
  const pos = []
  const col = []
  const idx = []
  const c = new THREE.Color()
  const ring = (radius, base, peaks, low, high) => {
    const n = 120
    const start = pos.length / 3
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2
      let h = base + 0.35 * Math.sin(a * 5 + radius) + 0.22 * Math.sin(a * 11 + 1) + 0.1 * Math.sin(a * 23)
      for (const [pa, ph, pw] of peaks) {
        const d = Math.abs(Math.atan2(Math.sin(a - pa), Math.cos(a - pa)))
        h += ph * Math.pow(Math.max(0, 1 - d / pw), 1.5)
      }
      const x = Math.sin(a) * radius
      const z = -Math.cos(a) * radius
      pos.push(x, -2, z, x, h, z)
      c.set(low)
      col.push(c.r, c.g, c.b)
      c.set(high)
      col.push(c.r, c.g, c.b)
      if (i < n) {
        const b = start + i * 2
        idx.push(b, b + 1, b + 3, b, b + 3, b + 2)
      }
    }
  }
  ring(34, 1.7, [[0.62, 5.2, 0.42], [-1.0, 3.6, 0.5], [2.6, 4.2, 0.5], [-2.5, 3.4, 0.45]], '#4A3D66', '#7D5A7E')
  ring(29, 0.7, [[-0.5, 1.6, 0.4], [1.5, 2.2, 0.45], [3.6, 1.8, 0.5]], '#2B2B4C', '#4A3F68')
  const g = makeGeometry(pos, null, null, idx)
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
  return g
}

export function buildHouseAssets() {
  const wood = buildTimber()
  const matte = new Bag()
  const gloss = new Bag()
  const brass = new Bag()
  const leaves = new Bag()
  addFurniture(wood, matte, gloss, brass, leaves)
  const bedding = buildBedding()
  const bedside = buildBedsidePlant()
  const leafL = buildWindowLeaf(1)
  const leafR = buildWindowLeaf(-1)
  return {
    walls: buildWalls(),
    roof: buildRoof(),
    garden: buildGarden(),
    tree: buildTree(),
    wood: wood.build(),
    matte: matte.build(),
    gloss: gloss.build(),
    brass: brass.build(),
    leaves: leaves.build(),
    roster: buildRoster(),
    windowWoodL: leafL.wood,
    windowGlassL: leafL.glass,
    windowWoodR: leafR.wood,
    windowGlassR: leafR.glass,
    curtain: buildCurtain(),
    linen: bedding.linen,
    quilt: bedding.quilt,
    rug: buildRug(),
    etiquette: buildEtiquetteProps(),
    smoking: buildSmoking(),
    bedsidePot: bedside.pot,
    bedsideLeaves: bedside.leaves,
    heart: buildHeart(),
    bacillus: buildBacillus(),
    shaft: buildSunShaft(),
    mountains: buildMountains(),
  }
}
