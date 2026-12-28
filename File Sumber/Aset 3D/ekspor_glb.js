// Mengekspor rumah 3D dari kode web menjadi .glb dengan nama objek per ruangan.
import * as THREE from 'three'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { Bag } from '@scene/geometryKit.js'
import { buildHouseAssets } from '@scene/houseAssets.js'
import { createProceduralTextures } from '@scene/proceduralTextures.js'
import { NECK_Y, buildArm, buildBody, buildFace, buildHead, buildMask } from '@scene/characterAssets.js'

// Setiap bagian (kaki meja, laci, dll.) dicatat supaya mesh gabungan bisa dibagi per ruangan
Bag.prototype.build = function build() {
  let at = 0
  const parts = this.parts.map((g) => {
    g.computeBoundingBox()
    const p = { start: at, count: g.index.count, box: g.boundingBox.clone() }
    at += g.index.count
    return p
  })
  const merged = mergeGeometries(this.parts, false)
  merged.userData.parts = parts
  this.parts = []
  return merged
}

const a = buildHouseAssets()
const tex = createProceduralTextures({ isMobile: false })
const F = 0.17
const DS = THREE.DoubleSide
const mat = (name, o) => Object.assign(new THREE.MeshStandardMaterial(o), { name })
const vc = (name, o) => mat(name, { vertexColors: true, ...o })
const M = {
  wood: vc('Kayu_Jati', { map: tex.wood, roughness: 0.52 }),
  wall: vc('Dinding_Plaster', { map: tex.wallPlaster, roughness: 0.92 }),
  matte: vc('Matte', { roughness: 0.84 }),
  skin: vc('Tokoh', { roughness: 0.68 }),
  gloss: vc('Mengilap', { roughness: 0.24 }),
  brass: vc('Kuningan', { roughness: 0.3, metalness: 0.75 }),
  leaf: vc('Daun', { roughness: 0.62, side: DS }),
  plain: vc('Kain_dan_Taman', { roughness: 0.85 }),
  glass: mat('Kaca', { color: '#CDEBFA', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.26, side: DS }),
}
const scene = new THREE.Scene()
scene.name = 'Rumah_Sehat_Bebas_TBC'
const G = {}
for (const n of ['01_Struktur_Rumah', '02_Jendela_Ventilasi', '03_Tirai_Cahaya_Matahari', '04_Ruang_Tamu', '05_Kamar_Tidur', '06_Ruang_Keluarga', '07_Karakter_Manusia', '08_Halaman_dan_Tanaman', '09_Kondisi_Sebelum']) {
  const g = new THREE.Group()
  g.name = n
  scene.add(g)
  G[n.slice(0, 2)] = g
}
const add = (to, name, geo, material, set) => {
  const m = new THREE.Mesh(geo, material)
  m.name = name
  if (set) set(m)
  to.add(m)
  return m
}

const ruang = (b) => {
  const c = b.getCenter(new THREE.Vector3())
  const s = b.getSize(new THREE.Vector3())
  if (c.x < -2.3 && c.x > -2.8 && c.z > -0.4 && c.z < 1.3 && c.y > 0.7 && c.y < 2.4 && s.z < 1.7) return '02'
  if (c.z < -1.65 && c.x > -1.4 && c.x < 0.7 && c.y > 0.9 && c.y < 2.4 && s.x < 2.2) return '03'
  // Pagar berada di luar dinding, setinggi apa pun panjangnya
  if (c.y < 1.2 && (c.z < -2.12 || Math.abs(c.x) > 2.72)) return '08'
  if (s.y > 2) return c.x > 0.3 ? '05' : '01'
  if (Math.max(s.x, s.z) > 1.95 || c.y > 1.9) return '01'
  if (c.x > 2.75 || c.x < -2.35 || c.z > 2.08) return '08'
  if (c.x > 0.3 && c.z < 0.24) return '05'
  if (c.x > 0.3 && c.z > 0.34) return '06'
  if (c.x < 0.2) return '04'
  return '01'
}
const LABEL = { '01': 'Struktur', '02': 'Jendela', '03': 'Jendela_Belakang', '04': 'Ruang_Tamu', '05': 'Kamar_Tidur', '06': 'Ruang_Keluarga', '08': 'Teras' }
const bagi = (geo, nama, material) => {
  const kel = {}
  for (const p of geo.userData.parts) (kel[ruang(p.box)] ??= []).push(p)
  const idx = geo.index.array
  for (const [k, list] of Object.entries(kel)) {
    const map = new Map()
    const out = []
    const src = []
    for (const p of list) for (let i = p.start; i < p.start + p.count; i++) {
      const v = idx[i]
      if (!map.has(v)) { map.set(v, src.length); src.push(v) }
      out.push(map.get(v))
    }
    const g = new THREE.BufferGeometry()
    for (const [n, at] of Object.entries(geo.attributes)) {
      const arr = new Float32Array(src.length * at.itemSize)
      src.forEach((v, i) => { for (let c = 0; c < at.itemSize; c++) arr[i * at.itemSize + c] = at.array[v * at.itemSize + c] })
      g.setAttribute(n, new THREE.BufferAttribute(arr, at.itemSize))
    }
    g.setIndex(out)
    add(G[k], `${nama}_${LABEL[k]}`, g, material)
  }
}

add(G['01'], 'Dinding', a.walls, M.wall)
add(G['01'], 'Atap_Genteng', a.roof, M.matte)
bagi(a.wood, 'Kayu', M.wood)
bagi(a.matte, 'Perabot', M.matte)
bagi(a.gloss, 'Keramik', M.gloss)
bagi(a.brass, 'Kuningan', M.brass)
bagi(a.leaves, 'Daun', M.leaf)
add(G['01'], 'Lantai_Tegel', new THREE.PlaneGeometry(5, 4), mat('Lantai_Tegel', { map: tex.ceramicTile, roughness: 0.36 }), (m) => { m.position.set(0, F, -0.03); m.rotation.x = -Math.PI / 2 })
const sky = new THREE.Group()
sky.name = 'Genteng_Kaca_Pivot'
sky.position.set(0, 2.72, -1.55)
sky.rotation.x = 0.38
G['01'].add(sky)
add(sky, 'Genteng_Kaca', new THREE.BoxGeometry(1.2, 0.16, 0.84), mat('Genteng_Kaca', { color: '#FFF1C9', emissive: '#FFC766', emissiveIntensity: 0.75, roughness: 0.15 }), (m) => m.position.set(-0.35, 0.015, 0.1))
add(G['04'], 'Poster_TOSS_TBC', new THREE.PlaneGeometry(0.49, 0.65), mat('Poster_TOSS_TBC', { map: tex.healthPoster, roughness: 0.5 }), (m) => m.position.set(-1.78, 1.55, -1.834))
add(G['05'], 'Jam_Dinding', new THREE.CircleGeometry(0.185, 32), mat('Jam_Dinding', { map: tex.clockFace, roughness: 0.4 }), (m) => m.position.set(1.45, 1.72, -1.832))
add(G['06'], 'Foto_Keluarga', new THREE.PlaneGeometry(0.47, 0.33), mat('Foto_Keluarga', { map: tex.familyPhoto, roughness: 0.45 }), (m) => m.position.set(1.28, 1.08, 0.383))
add(G['01'], 'Lampu_Teras', new THREE.CylinderGeometry(0.052, 0.036, 0.15, 12), mat('Lampu_Teras', { color: '#FFF0C9', emissive: '#FFB84D', emissiveIntensity: 1.3 }), (m) => m.position.set(-2.48, 1.78, 2.14))
add(G['06'], 'Kap_Lampu', new THREE.CylinderGeometry(0.135, 0.215, 0.27, 24, 1, true), mat('Kap_Lampu', { color: '#FFF1D0', emissive: '#FFC35C', emissiveIntensity: 0.95, side: DS, roughness: 0.9 }), (m) => m.position.set(2.1, 1.3, 0.72))
add(G['08'], 'Halaman', a.garden, M.plain)
add(G['08'], 'Pohon', a.tree, vc('Pohon', { roughness: 0.8, side: DS }))
add(G['06'], 'Karpet', a.rug, M.plain)
add(G['05'], 'Seprai_dan_Bantal', a.linen, M.plain)
add(G['05'], 'Selimut', a.quilt, vc('Selimut', { color: '#4DB6A4', roughness: 0.9, side: DS }))
add(G['05'], 'Pot_Nakas', a.bedsidePot, M.gloss)
add(G['05'], 'Daun_Nakas', a.bedsideLeaves, M.leaf)
add(G['04'], 'Perlengkapan_Etika_Batuk', a.etiquette, vc('Etika_Batuk', { roughness: 0.6, side: DS }))
add(G['06'], 'Hati', a.heart, mat('Hati', { color: '#FF6F61', emissive: '#E8412F', emissiveIntensity: 0.5, roughness: 0.3 }), (m) => { m.position.set(1.35, 1.37, 0.74); m.scale.setScalar(0.62) })

// Jendela: poros di engsel, animasi 0 sampai 40 pada 24 gambar per detik
const T = 40 / 24
const tracks = []
const jendela = new THREE.Group()
jendela.name = 'Jendela_Kusen_Pivot'
jendela.position.set(-2.48, 1.35, 0.45)
jendela.rotation.y = Math.PI / 2
G['02'].add(jendela)
add(G['02'], 'Roster', a.roster, vc('Roster', { color: '#F2FBF7', roughness: 0.85 }))
for (const [n, s, w, g] of [['Jendela_Kiri', -1, a.windowWoodL, a.windowGlassL], ['Jendela_Kanan', 1, a.windowWoodR, a.windowGlassR]]) {
  const p = new THREE.Group()
  p.name = n
  p.position.set(s * 0.58, 0, 0.04)
  p.rotation.y = s * 1.28
  add(p, n + '_Kayu', w, M.wood)
  add(p, n + '_Kaca', g, M.glass)
  jendela.add(p)
  const q0 = new THREE.Quaternion()
  const q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, s * 1.28, 0))
  tracks.push(new THREE.QuaternionKeyframeTrack(n + '.quaternion', [0, T], [...q0.toArray(), ...q1.toArray()]))
}
// Tirai
const tirai = new THREE.Group()
tirai.name = 'Tirai_Utama'
tirai.position.set(-0.35, 1.55, -1.92)
G['03'].add(tirai)
add(tirai, 'Kaca_Jendela_Belakang', new THREE.PlaneGeometry(1.52, 1.14), mat('Kaca_Matahari', { color: '#39415C', emissive: '#FFC47E', emissiveIntensity: 0.7, roughness: 0.2, side: DS }))
const kain = vc('Kain_Tirai', { color: '#2F9C8F', roughness: 0.9, side: DS })
for (const [n, s] of [['Tirai_Kiri', -1], ['Tirai_Kanan', 1]]) {
  const p = new THREE.Group()
  p.name = n
  p.position.set(s * 0.8, 0.02, 0.17)
  p.scale.set(0.4, 1, 1.35)
  add(p, n + '_Kain', a.curtain, kain)
  tirai.add(p)
  tracks.push(new THREE.VectorKeyframeTrack(n + '.position', [0, T], [s * 0.4, 0.02, 0.17, s * 0.8, 0.02, 0.17]))
  tracks.push(new THREE.VectorKeyframeTrack(n + '.scale', [0, T], [1.2, 1, 1, 0.4, 1, 1.35]))
}

const LOOKS = {
  Anak_Laki: { skin: '#E9AE82', hair: '#2B1E1A', style: 'short', shirt: '#EE7B45', trim: '#FFE1C4', pants: '#3C4A66' },
  Anak_Perempuan: { skin: '#F0BD94', hair: '#33221C', style: 'bob', shirt: '#4B9CD3', trim: '#EAF6FF', pants: '#F2E3CC', skirt: true, female: true },
  Ibu: { skin: '#EDB88D', hair: '#35A08E', style: 'hijab', shirt: '#F4E6D2', trim: '#E8C99A', pants: '#2C8375', skirt: true, female: true, longSleeve: true },
  Paman: { skin: '#D99B6E', hair: '#241A17', style: 'curly', shirt: '#F3B03E', trim: '#FFF3D6', pants: '#5B4A3E' },
}
const tokoh = (to, n, x, y, z, r, mood, arms, mask, akhir = '') => {
  const L = LOOKS[n]
  const g = new THREE.Group()
  g.name = n + akhir
  g.position.set(x, y, z)
  g.rotation.y = r
  add(g, `${n}${akhir}_Badan`, buildBody(L), M.skin)
  add(g, `${n}${akhir}_Lengan_Kiri`, buildArm(-1, arms[0], L), M.skin)
  add(g, `${n}${akhir}_Lengan_Kanan`, buildArm(1, arms[1], L), M.skin)
  const h = new THREE.Group()
  h.name = `${n}${akhir}_Kepala_Pivot`
  h.position.y = NECK_Y
  add(h, `${n}${akhir}_Kepala`, buildHead(L), M.skin)
  add(h, `${n}${akhir}_Wajah`, buildFace(mood, L), M.skin)
  if (mask) add(h, `${n}${akhir}_Masker`, buildMask(), M.skin)
  g.add(h)
  to.add(g)
}
const R = Math.PI / 2
tokoh(G['07'], 'Anak_Laki', -1.45, F, 0.95, R, 'calm', ['relax', 'cover'], true)
tokoh(G['07'], 'Anak_Perempuan', -0.45, F, 0.95, -R, 'happy', ['relax', 'relax'])
tokoh(G['07'], 'Ibu', 1.12, F + 0.025, 0.82, 0.42, 'happy', ['relax', 'reach'])
tokoh(G['07'], 'Paman', 1.58, F + 0.025, 0.82, -0.36, 'happy', ['reach', 'relax'])
const S = G['09']
tokoh(S, 'Anak_Laki', -1.45, F, 0.95, R, 'cough', ['chest', 'relax'], false, '_Batuk')
tokoh(S, 'Anak_Perempuan', -0.45, F, 0.95, -R, 'sad', ['relax', 'relax'], false, '_Sedih')
tokoh(S, 'Ibu', 0.74, F + 0.025, 0.84, -0.5, 'sad', ['relax', 'relax'], false, '_Sedih')
tokoh(S, 'Paman', 1.74, F + 0.025, 0.84, 0.35, 'sad', ['relax', 'chest'], false, '_Sedih')
add(S, 'Asbak_dan_Rokok', a.smoking, M.matte)
const kuman = vc('Kuman', { emissive: '#5C8F14', emissiveIntensity: 0.45, roughness: 0.4 })
;[[-1.3, 0.8, -1.2], [-0.4, 1.15, -1.0], [0.02, 0.7, -1.3], [-0.9, 1.45, -0.5], [-0.6, 1.62, -1.5], [-1.6, 1.0, -0.7], [-0.75, 0.78, -1.45], [-1.75, 1.42, -1.25]].forEach((p, i) =>
  add(S, `Kuman_${i + 1}`, a.bacillus, kuman, (m) => { m.position.set(...p); m.rotation.set(Math.sin(i) * 0.5, i * 1.3, Math.cos(i) * 0.6) }))
const tetes = mat('Percikan', { color: '#FFC08A', emissive: '#F07C3A', emissiveIntensity: 0.75, roughness: 0.2 })
const bola = new THREE.SphereGeometry(1, 8, 6)
for (let i = 0; i < 14; i++) {
  const p = (i + 0.5) / 14
  const t = i * 2.39996
  const sp = 0.02 + p * 0.17 * (0.35 + ((i * 5) % 7) / 9)
  add(S, `Percikan_${i + 1}`, bola, tetes, (m) => { m.position.set(-1.29 + p * 0.78, 1.04 + Math.sin(t) * sp - p * p * 0.12, 0.95 + Math.cos(t) * sp); m.scale.setScalar((0.008 + (i % 4) * 0.004) * (1 - p * 0.45)) })
}

const clip = new THREE.AnimationClip('Buka_Jendela_dan_Tirai', T, tracks)
const hitung = (o) => { let n = 0; o.traverse((m) => { if (m.isMesh) n += (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3 }); return Math.round(n) }
const b64 = (buf) => new Promise((r) => { const f = new FileReader(); f.onload = () => r(f.result.split(',')[1]); f.readAsDataURL(new Blob([buf])) })
const simpan = async (obj, anims = []) => b64(await new GLTFExporter().parseAsync(obj, { binary: true, animations: anims, onlyVisible: false }))
window.hasil = (async () => {
  const info = {}
  for (const g of Object.values(G)) { let n = 0; g.traverse((m) => { if (m.isMesh) n++ }); info[g.name] = { mesh: n, segitiga: hitung(g) } }
  const glb = await simpan(scene, [clip])
  const satuan = {}
  for (const g of Object.values(G)) {
    const milik = tracks.filter((t) => g.getObjectByName(t.name.split('.')[0]))
    satuan[g.name] = await simpan(g, milik.length ? [new THREE.AnimationClip('Buka', T, milik)] : [])
  }
  return { info, total: hitung(scene), glb, satuan }
})()
