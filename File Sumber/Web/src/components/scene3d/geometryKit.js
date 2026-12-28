import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

/**
 * Perangkat kecil untuk membuat geometri low-poly halus.
 * Semua bagian yang memakai material sama digabung menjadi satu mesh (satu draw call),
 * dan warnanya disimpan per vertex sehingga tidak perlu material terpisah.
 */

const UP = new THREE.Vector3(0, 1, 0)
const tmpColor = new THREE.Color()

/** Kotak dengan tepi membulat. seg 0 = kotak biasa (12 segitiga), 1 = bevel (108), 2 = empuk (300). */
export function rbox(w, h, d, r = 0.02, seg = 1) {
  const half = [w / 2, h / 2, d / 2]
  const size = [w, h, d]
  if (seg === 0) r = 0
  const rad = Math.min(r, Math.min(...half) * 0.98)
  const n = seg * 2 + 1
  const q = (i) => {
    if (seg === 0) return 0
    return i <= seg
      ? -Math.tan(((seg - i) * Math.PI) / 4 / seg)
      : Math.tan(((i - seg - 1) * Math.PI) / 4 / seg)
  }
  const sideOf = (i) => (i <= seg ? -1 : 1)
  const pos = []
  const nor = []
  const uv = []
  const idx = []
  for (let a = 0; a < 3; a++) {
    const b = (a + 1) % 3
    const c = (a + 2) % 3
    // Serat kayu selalu mengikuti sisi terpanjang
    const grainOnB = size[b] >= size[c]
    for (const s of [-1, 1]) {
      const base = pos.length / 3
      for (let j = 0; j <= n; j++) {
        for (let i = 0; i <= n; i++) {
          const dir = [0, 0, 0]
          dir[a] = s
          dir[b] = q(i)
          dir[c] = q(j)
          const len = Math.hypot(dir[0], dir[1], dir[2])
          const p = [0, 0, 0]
          p[a] = s * (half[a] - rad) + (dir[a] / len) * rad
          p[b] = sideOf(i) * (half[b] - rad) + (dir[b] / len) * rad
          p[c] = sideOf(j) * (half[c] - rad) + (dir[c] / len) * rad
          pos.push(p[0], p[1], p[2])
          nor.push(dir[0] / len, dir[1] / len, dir[2] / len)
          uv.push(grainOnB ? p[b] : p[c], grainOnB ? p[c] : p[b])
        }
      }
      for (let j = 0; j < n; j++) {
        for (let i = 0; i < n; i++) {
          const v0 = base + j * (n + 1) + i
          const v1 = v0 + 1
          const v2 = v0 + n + 1
          const v3 = v2 + 1
          if (s > 0) idx.push(v0, v1, v3, v0, v3, v2)
          else idx.push(v0, v3, v1, v0, v2, v3)
        }
      }
    }
  }
  return makeGeometry(pos, nor, uv, idx)
}

export function makeGeometry(pos, nor, uv, idx) {
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  if (uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  if (nor) g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3))
  else g.computeVertexNormals()
  return g
}

export function lathe(points, seg = 16) {
  return new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), seg)
}

export function cyl(rt, rb, h, seg = 10) {
  return new THREE.CylinderGeometry(rt, rb, h, seg)
}

export function ball(rx, ry = rx, rz = rx, ws = 10, hs = 8) {
  return new THREE.SphereGeometry(1, ws, hs).scale(rx, ry, rz)
}

/** Kapsul meruncing dari titik a ke titik b: dipakai untuk lengan, kaki, dan dahan. */
export function limb(a, b, ra, rb, seg = 8, flatEnd = false) {
  const va = new THREE.Vector3(...a)
  const vb = new THREE.Vector3(...b)
  const dir = vb.clone().sub(va)
  const len = dir.length()
  const pts = [
    [0.0001, -ra],
    [ra * 0.5, -ra * 0.87],
    [ra * 0.87, -ra * 0.5],
    [ra, 0],
    [rb, len],
    ...(flatEnd
      ? [[rb * 0.9, len + 0.004], [0.0001, len]]
      : [[rb * 0.87, len + rb * 0.5], [rb * 0.5, len + rb * 0.87], [0.0001, len + rb]]),
  ]
  const g = lathe(pts, seg)
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize()))
  g.translate(va.x, va.y, va.z)
  return g
}

/** Bantal yang menipis ke tepi. */
export function pillow(w, h, d, n = 8) {
  const pos = []
  const uv = []
  const idx = []
  for (const s of [1, -1]) {
    const base = pos.length / 3
    for (let j = 0; j <= n; j++) {
      for (let i = 0; i <= n; i++) {
        const x = (i / n) * 2 - 1
        const y = (j / n) * 2 - 1
        const puff = Math.pow(Math.max(0, (1 - x ** 4) * (1 - y ** 4)), 0.55)
        const pinchX = 1 - 0.07 * (1 - y * y)
        const pinchY = 1 - 0.07 * (1 - x * x)
        pos.push((x * w * pinchX) / 2, (y * h * pinchY) / 2, (s * puff * d) / 2)
        uv.push(x * w, y * h)
      }
    }
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const v0 = base + j * (n + 1) + i
        const v2 = v0 + n + 1
        if (s > 0) idx.push(v0, v0 + 1, v2 + 1, v0, v2 + 1, v2)
        else idx.push(v0, v2 + 1, v0 + 1, v0, v2, v2 + 1)
      }
    }
  }
  return makeGeometry(pos, null, uv, idx)
}

/** Permukaan dari fungsi (u, v) -> [x, y, z]; dipakai untuk kain, tirai, dan daun. */
export function sheet(fn, nu, nv) {
  const pos = []
  const uv = []
  const idx = []
  for (let j = 0; j <= nv; j++) {
    for (let i = 0; i <= nu; i++) {
      const u = i / nu
      const v = j / nv
      pos.push(...fn(u, v))
      uv.push(u, v)
    }
  }
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const v0 = j * (nu + 1) + i
      const v2 = v0 + nu + 1
      idx.push(v0, v0 + 1, v2 + 1, v0, v2 + 1, v2)
    }
  }
  return makeGeometry(pos, null, uv, idx)
}

/** Helai daun: melebar di tengah, melengkung ke luar, dengan lipatan tulang daun. */
export function leaf(length, width, bend = 0.5, segs = 4) {
  return sheet(
    (u, v) => {
      const side = u * 2 - 1
      const w = Math.sin(Math.PI * Math.pow(v, 0.75)) * width * 0.5 + (v < 0.02 ? width * 0.06 : 0)
      const a = bend * v
      return [side * w, Math.cos(a) * v * length + Math.abs(side) * w * 0.25, Math.sin(a) * v * length]
    },
    2,
    segs
  )
}

/** Acak yang selalu sama supaya bentuknya konsisten di setiap perangkat. */
export function seeded(seed = 1) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/** Pengumpul bagian-bagian mesh yang nantinya digabung menjadi satu geometri. */
export class Bag {
  constructor(base) {
    this.parts = []
    this.base = base || null
  }

  /**
   * opts: p posisi, r rotasi Euler, s skala, m matriks tambahan,
   * ao = seberapa gelap bagian bawah (bayangan kontak yang "dipanggang" ke warna).
   */
  add(geo, color, { p, r, s, m, ao = 0.14, shade } = {}) {
    if (s) geo.scale(...(Array.isArray(s) ? s : [s, s, s]))
    if (r) geo.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...r)))
    if (p) geo.translate(...p)

    const position = geo.attributes.position
    const count = position.count
    geo.computeBoundingBox()
    const y0 = geo.boundingBox.min.y
    const span = Math.max(1e-4, geo.boundingBox.max.y - y0)
    const col = new Float32Array(count * 3)
    tmpColor.set(color)
    for (let i = 0; i < count; i++) {
      const t = (position.getY(i) - y0) / span
      let k = 1 - ao * (1 - t) * (1 - t)
      if (shade) k *= shade(position.getX(i), position.getY(i), position.getZ(i))
      col[i * 3] = tmpColor.r * k
      col[i * 3 + 1] = tmpColor.g * k
      col[i * 3 + 2] = tmpColor.b * k
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3))

    if (m) geo.applyMatrix4(m)
    if (this.base) geo.applyMatrix4(this.base)
    if (!geo.attributes.uv) {
      geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2))
    }
    if (!geo.index) {
      geo.setIndex(Array.from({ length: count }, (_, i) => i))
    }
    this.parts.push(geo)
    return this
  }

  build() {
    const merged = mergeGeometries(this.parts, false)
    this.parts.forEach((g) => g.dispose())
    this.parts = []
    merged.computeBoundingSphere()
    return merged
  }
}
