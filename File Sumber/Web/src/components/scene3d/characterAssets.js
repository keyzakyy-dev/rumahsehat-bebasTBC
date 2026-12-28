import * as THREE from 'three'
import { Bag, ball, cyl, lathe, limb } from './geometryKit'

/** Titik tumpu kepala (pangkal leher) dan pusat kepala pada koordinat karakter. */
export const NECK_Y = 0.79
const HEAD_Y = 0.945 - NECK_Y
const HEAD_R = 0.145

const smooth = (a, b, x) => THREE.MathUtils.smoothstep(x, a, b)

/** Rambut/kerudung: bola yang ditekan ke dalam kepala pada area wajah, sehingga garis rambut terbentuk rapi. */
function hairShell(radiusAt) {
  const g = new THREE.SphereGeometry(1, 30, 20)
  g.rotateY(-Math.PI / 2)
  const pos = g.attributes.position
  const d = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    d.fromBufferAttribute(pos, i).normalize()
    const [r, sy = 1] = radiusAt(d, Math.atan2(d.x, d.z))
    pos.setXYZ(i, d.x * r, d.y * r * sy, d.z * r)
  }
  g.computeVertexNormals()
  return g
}

const HAIR = {
  // Belahan samping dengan poni menyapu
  short: (d, az) => {
    const a = Math.abs(az)
    const front = 0.44 + Math.sin(az * 1.5 + 0.7) * 0.16
    const line = THREE.MathUtils.lerp(
      THREE.MathUtils.lerp(front, 0.02, smooth(0.85, 1.25, a)),
      -0.48,
      smooth(1.55, 1.95, a)
    )
    const k = smooth(line - 0.07, line + 0.07, d.y)
    const volume = 0.159 + 0.013 * smooth(0.2, 0.95, d.y) + Math.sin(az * 11 + d.y * 5) * 0.0022
    return [THREE.MathUtils.lerp(0.128, volume, k)]
  },
  // Rambut ikal pendek
  curly: (d, az) => {
    const a = Math.abs(az)
    const line = THREE.MathUtils.lerp(0.46, -0.42, smooth(0.9, 1.75, a))
    const k = smooth(line - 0.08, line + 0.08, d.y)
    const curl = Math.sin(az * 9) * Math.sin(d.y * 13) * 0.007
    return [THREE.MathUtils.lerp(0.128, 0.166 + curl, k)]
  },
  // Rambut bob sebahu
  bob: (d, az) => {
    const a = Math.abs(az)
    const line = THREE.MathUtils.lerp(0.4 - Math.abs(Math.sin(az * 2 + 0.5)) * 0.06, -1.1, smooth(0.88, 1.08, a))
    const k = smooth(line - 0.07, line + 0.07, d.y)
    const volume = 0.16 + 0.012 * smooth(0.3, -0.5, d.y) + Math.sin(az * 14) * 0.002
    return [THREE.MathUtils.lerp(0.128, volume, k), d.y < 0 ? 1.18 : 1]
  },
  // Kerudung dengan bukaan wajah oval
  hijab: (d) => {
    const e = Math.hypot(d.x / 0.7, (d.y + 0.08) / 0.78)
    const k = d.z > 0 ? smooth(0.92, 1.06, e) : 1
    return [THREE.MathUtils.lerp(0.126, 0.166 + 0.008 * smooth(0, -0.8, d.y), k), d.y < 0 ? 1.06 : 1]
  },
}

export function buildHead({ skin, hair, style }) {
  const bag = new Bag()
  const head = ball(HEAD_R, HEAD_R * 1.02, HEAD_R * 0.98, 22, 16)
  const pos = head.attributes.position
  for (let i = 0; i < pos.count; i++) {
    // Pipi sedikit penuh, dagu sedikit mengecil
    const y = pos.getY(i) / HEAD_R
    const k = y < 0 ? 1 + 0.045 * Math.sin(Math.PI * Math.min(1, -y * 1.5)) - 0.1 * y * y : 1
    pos.setX(i, pos.getX(i) * k)
  }
  head.computeVertexNormals()
  bag.add(head, skin, { p: [0, HEAD_Y, 0], ao: 0.1 })
  bag.add(cyl(0.046, 0.054, 0.1, 10), skin, { p: [0, 0.01, 0], ao: 0, shade: () => 0.86 })
  bag.add(ball(0.017, 0.015, 0.014, 8, 6), skin, { p: [0, HEAD_Y - 0.022, 0.144], shade: () => 0.93 })
  if (style === 'short' || style === 'curly') {
    for (const s of [-1, 1]) {
      bag.add(ball(0.018, 0.032, 0.024, 8, 6), skin, { p: [s * 0.146, HEAD_Y - 0.012, -0.004], shade: () => 0.94 })
    }
  }
  bag.add(hairShell(HAIR[style]), hair, { p: [0, HEAD_Y, -0.004], ao: 0.22 })
  if (style === 'hijab') {
    // Juntaian kerudung menutup bahu dan dada
    bag.add(
      lathe([[0.14, -0.13], [0.17, -0.145], [0.176, -0.13], [0.158, -0.05], [0.128, 0.02], [0.1, 0.075]], 20),
      hair,
      { s: [1, 1, 0.86], ao: 0.12 }
    )
  }
  if (style === 'bob') {
    bag.add(ball(0.014, 0.014, 0.02, 6, 5), '#34D399', { p: [0.118, HEAD_Y + 0.082, 0.082] })
  }
  return bag.build()
}

/** Ekspresi wajah: happy, calm, sad, cough. Dipisah dari kepala agar mudah diganti. */
export function buildFace(mood, { female = false, brow = '#2A1D18' } = {}) {
  const bag = new Bag()
  const y = HEAD_Y
  for (const s of [-1, 1]) {
    if (mood === 'cough') {
      // Mata terpejam saat batuk
      bag.add(limb([s * 0.032, y + 0.004, 0.141], [s * 0.066, y + 0.016, 0.13], 0.0042, 0.0042, 5), '#1F1512', { ao: 0 })
      bag.add(limb([s * 0.032, y + 0.004, 0.141], [s * 0.066, y - 0.006, 0.13], 0.0042, 0.0042, 5), '#1F1512', { ao: 0 })
    } else {
      const open = mood === 'sad' ? 0.8 : 1
      bag.add(ball(0.0155, 0.0215 * open, 0.009, 10, 8), '#1F1512', { p: [s * 0.05, y + 0.006, 0.1335], r: [0, s * 0.34, 0], ao: 0 })
      bag.add(ball(0.0055, 0.0065, 0.004, 6, 5), '#FFFFFF', { p: [s * 0.05 + 0.005, y + 0.014, 0.142], ao: 0 })
      if (female) {
        bag.add(limb([s * 0.058, y + 0.022, 0.134], [s * 0.074, y + 0.028, 0.126], 0.003, 0.0016, 5), '#1F1512', { ao: 0 })
      }
    }
    const inner = mood === 'sad' || mood === 'cough' ? 0.055 : 0.045
    const outer = mood === 'sad' || mood === 'cough' ? 0.04 : 0.046
    bag.add(limb([s * 0.032, y + inner, 0.136], [s * 0.07, y + outer, 0.124], 0.0048, 0.0032, 5), brow, { ao: 0 })
    bag.add(ball(0.021, 0.013, 0.004, 10, 6), '#EE9A80', { p: [s * 0.087, y - 0.036, 0.1135], r: [0.18, s * 0.66, 0], ao: 0 })
  }
  if (mood === 'cough') {
    bag.add(ball(0.021, 0.025, 0.01, 10, 8), '#7A2C22', { p: [0, y - 0.066, 0.127], r: [0.42, 0, 0], ao: 0 })
    bag.add(ball(0.013, 0.01, 0.007, 8, 6), '#D9705F', { p: [0, y - 0.076, 0.131], r: [0.42, 0, 0], ao: 0 })
  } else if (mood === 'happy') {
    const smile = new THREE.TorusGeometry(0.03, 0.0052, 5, 12, Math.PI * 0.8)
    bag.add(smile, '#9C3B2C', { r: [0.32, 0, Math.PI * 1.1], p: [0, y - 0.047, 0.1335], ao: 0 })
  } else if (mood === 'sad') {
    const frown = new THREE.TorusGeometry(0.024, 0.0048, 5, 10, Math.PI * 0.7)
    bag.add(frown, '#8A3A2D', { r: [0.42, 0, Math.PI * 0.15], p: [0, y - 0.086, 0.121], ao: 0 })
  }
  return bag.build()
}

/** Masker medis mengikuti lekuk wajah, lengkap dengan lipatan dan tali telinga. */
export function buildMask() {
  const bag = new Bag()
  const g = new THREE.SphereGeometry(0.1535, 14, 8, Math.PI / 2 - 0.86, 1.72, 1.6, 0.86).scale(1, 1, 1.07)
  bag.add(g, '#7CC8EE', {
    p: [0, HEAD_Y, 0.004],
    ao: 0,
    shade: (x, yy) => {
      const t = (HEAD_Y - yy) / 0.12
      return t < 0.1 || t > 0.94 ? 1.22 : 0.94 + 0.1 * Math.cos(t * 22)
    },
  })
  for (const s of [-1, 1]) {
    bag.add(limb([s * 0.114, HEAD_Y - 0.016, 0.1], [s * 0.15, HEAD_Y + 0.008, 0.004], 0.0035, 0.0035, 5), '#F8FAFC', { ao: 0 })
    bag.add(limb([s * 0.086, HEAD_Y - 0.092, 0.084], [s * 0.148, HEAD_Y - 0.026, 0.0], 0.0035, 0.0035, 5), '#F8FAFC', { ao: 0 })
  }
  return bag.build()
}

export function buildBody({ skin, shirt, trim, pants, skirt = false }) {
  const bag = new Bag()
  for (const s of [-1, 1]) {
    // Bertelanjang kaki di dalam rumah, seperti kebiasaan sehari-hari
    bag.add(ball(0.042, 0.03, 0.076, 10, 7), skin, { p: [s * 0.075, 0.028, 0.032], ao: 0.25 })
    bag.add(limb([s * 0.075, 0.075, 0], [s * 0.07, 0.34, 0], 0.047, 0.07, 10), skirt ? skin : pants, { ao: 0.25 })
    if (!skirt) {
      bag.add(cyl(0.056, 0.058, 0.03, 10), pants, { p: [s * 0.075, 0.07, 0], shade: () => 0.82 })
    }
  }
  if (skirt) {
    const g = lathe([[0.13, 0.055], [0.168, 0.06], [0.172, 0.09], [0.146, 0.25], [0.126, 0.32], [0.1, 0.4]], 22)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getZ(i), p.getX(i))
      const k = 1 + 0.045 * Math.sin(a * 9) * THREE.MathUtils.clamp((0.4 - p.getY(i)) * 3, 0, 1)
      p.setX(i, p.getX(i) * k)
      p.setZ(i, p.getZ(i) * k * 0.88)
    }
    g.computeVertexNormals()
    bag.add(g, pants, { ao: 0.25 })
  }
  bag.add(
    lathe(
      [[0.12, 0.335], [0.15, 0.328], [0.156, 0.35], [0.15, 0.45], [0.141, 0.56], [0.142, 0.64], [0.13, 0.7], [0.1, 0.742], [0.06, 0.765], [0.045, 0.768]],
      20
    ),
    shirt,
    { s: [1, 1, 0.8], ao: 0.2 }
  )
  // Kerah dan lis bawah baju
  bag.add(new THREE.TorusGeometry(0.058, 0.0125, 6, 18), trim, { r: [Math.PI / 2 - 0.12, 0, 0], p: [0, 0.762, 0.002], ao: 0 })
  for (const y of [0.69, 0.62, 0.55]) {
    bag.add(ball(0.0075, 0.0075, 0.004, 6, 5), trim, { p: [0, y, y > 0.65 ? 0.107 : 0.1145], ao: 0 })
  }
  return bag.build()
}

/** Pose lengan: relax, cover (etika batuk), reach (merangkul), chest (memegang dada). */
export function buildArm(side, pose, { skin, shirt, longSleeve = false }) {
  const bag = new Bag()
  const s = side
  const shoulder = [s * 0.13, 0.685, 0]
  let elbow = [s * 0.18, 0.53, -0.004]
  let hand = [s * 0.18, 0.395, 0.05]
  if (pose === 'cover') {
    elbow = [s * 0.15, 0.79, 0.2]
    hand = [s * -0.075, 0.85, 0.205]
  } else if (pose === 'reach') {
    elbow = [s * 0.235, 0.565, 0.05]
    hand = [s * 0.33, 0.62, 0.15]
  } else if (pose === 'chest') {
    elbow = [s * 0.19, 0.545, 0.05]
    hand = [s * 0.045, 0.64, 0.135]
  }
  const mid = elbow.map((v, i) => shoulder[i] + (v - shoulder[i]) * 0.72)
  bag.add(limb(shoulder, longSleeve ? elbow : mid, 0.057, longSleeve ? 0.045 : 0.054, 14, !longSleeve), shirt, { ao: 0 })
  bag.add(limb(longSleeve ? elbow : mid, elbow, longSleeve ? 0.045 : 0.037, longSleeve ? 0.045 : 0.036, 12), longSleeve ? shirt : skin, { ao: 0 })
  bag.add(limb(elbow, hand, longSleeve ? 0.045 : 0.036, longSleeve ? 0.04 : 0.028, 12, longSleeve), longSleeve ? shirt : skin, { ao: 0 })
  const dir = new THREE.Vector3(...hand).sub(new THREE.Vector3(...elbow)).normalize()
  const palm = [hand[0] + dir.x * 0.032, hand[1] + dir.y * 0.032, hand[2] + dir.z * 0.032]
  bag.add(ball(0.034, 0.037, 0.03, 10, 7), skin, { p: palm, ao: 0 })
  bag.add(limb(palm, [palm[0] - s * 0.022, palm[1] + 0.008, palm[2] + 0.03], 0.012, 0.01, 6), skin, { ao: 0 })
  return bag.build()
}
