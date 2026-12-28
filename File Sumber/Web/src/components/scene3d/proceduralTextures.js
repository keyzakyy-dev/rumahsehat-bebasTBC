import * as THREE from 'three'

function makeCanvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

function configureTex(canvas, repeatX = 1, repeatY = 1, isColor = true, anisotropy = 4) {
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(repeatX, repeatY)
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace
  }
  tex.anisotropy = anisotropy
  tex.needsUpdate = true
  return tex
}

export function createProceduralTextures({ isMobile = false } = {}) {
  const aniso = isMobile ? 1 : 4
  // 1. Tegel kunci bermotif lembut (2x2 ubin per ulangan)
  const T = isMobile ? 256 : 512
  const tileC = makeCanvas(T, T)
  const tctx = tileC.getContext('2d')
  const u = T / 2
  for (let ty = 0; ty < 2; ty++) {
    for (let tx = 0; tx < 2; tx++) {
      tctx.save()
      tctx.translate(tx * u, ty * u)
      tctx.beginPath()
      tctx.rect(0, 0, u, u)
      tctx.clip()
      tctx.fillStyle = (tx + ty) % 2 ? '#F3EADA' : '#EFE4D1'
      tctx.fillRect(0, 0, u, u)
      // Seperempat lingkaran di tiap sudut, menyatu menjadi lingkaran antar ubin
      for (const [cx, cy] of [[0, 0], [u, 0], [0, u], [u, u]]) {
        tctx.fillStyle = '#CFDACB'
        tctx.beginPath()
        tctx.arc(cx, cy, u * 0.36, 0, Math.PI * 2)
        tctx.fill()
        tctx.fillStyle = '#F3EADA'
        tctx.beginPath()
        tctx.arc(cx, cy, u * 0.27, 0, Math.PI * 2)
        tctx.fill()
        tctx.fillStyle = '#E6C6AF'
        tctx.beginPath()
        tctx.arc(cx, cy, u * 0.11, 0, Math.PI * 2)
        tctx.fill()
      }
      // Bunga empat kelopak di tengah
      tctx.translate(u / 2, u / 2)
      for (let k = 0; k < 4; k++) {
        tctx.rotate(Math.PI / 2)
        tctx.fillStyle = '#E6C6AF'
        tctx.beginPath()
        tctx.ellipse(0, -u * 0.13, u * 0.055, u * 0.12, 0, 0, Math.PI * 2)
        tctx.fill()
      }
      tctx.fillStyle = '#B9CBBB'
      tctx.beginPath()
      tctx.arc(0, 0, u * 0.045, 0, Math.PI * 2)
      tctx.fill()
      tctx.restore()
      tctx.strokeStyle = 'rgba(140, 124, 108, 0.42)'
      tctx.lineWidth = T / 128
      tctx.strokeRect(tx * u, ty * u, u, u)
    }
  }
  const ceramicTile = configureTex(tileC, 6, 4.8, true, isMobile ? 2 : 8)

  // 2. Serat kayu terang; warna jati/madu berasal dari warna vertex
  const woodC = makeCanvas(256, 256)
  const wctx = woodC.getContext('2d')
  wctx.fillStyle = '#F4ECE2'
  wctx.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 46; i++) {
    const y0 = (i * 256) / 46 + ((i * 37) % 5)
    const amp = 1.5 + ((i * 13) % 7) * 0.7
    const f = 1 + (i % 2)
    wctx.strokeStyle = i % 3 === 0 ? 'rgba(96, 58, 28, 0.2)' : i % 3 === 1 ? 'rgba(96, 58, 28, 0.1)' : 'rgba(255, 255, 255, 0.4)'
    wctx.lineWidth = 1 + (i % 4) * 0.7
    wctx.beginPath()
    for (let x = 0; x <= 256; x += 8) {
      const y = y0 + Math.sin((x / 256) * Math.PI * 2 * f + i) * amp
      if (x === 0) wctx.moveTo(x, y)
      else wctx.lineTo(x, y)
    }
    wctx.stroke()
  }
  const wood = configureTex(woodC, 1.1, 2.2, true, aniso)

  // 4. Subtle Stucco Wall Plaster Texture
  const wallC = makeCanvas(256, 256)
  const pctx = wallC.getContext('2d')
  pctx.fillStyle = '#FBF8F2'
  pctx.fillRect(0, 0, 256, 256)
  // Acak berbenih: pola modulo biasa membentuk garis putus-putus diagonal di dinding
  let seed = 11
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 1800; i++) {
    const x = rnd() * 256
    const y = rnd() * 256
    pctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(180,168,148,0.05)'
    pctx.fillRect(x, y, 2, 2)
  }
  const wallPlaster = configureTex(wallC, 0.9, 0.9, true, aniso)

  // 5. Gradasi lembut untuk bayangan kontak, debu, asap, dan cahaya
  const radial = (size, stops) => {
    const c = makeCanvas(size, size)
    const x = c.getContext('2d')
    const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    stops.forEach(([o, col]) => g.addColorStop(o, col))
    x.fillStyle = g
    x.fillRect(0, 0, size, size)
    return configureTex(c, 1, 1, true, 1)
  }
  const softDot = radial(64, [[0, 'rgba(255,255,255,1)'], [0.35, 'rgba(255,255,255,0.62)'], [0.7, 'rgba(255,255,255,0.16)'], [1, 'rgba(255,255,255,0)']])
  const sunGlow = radial(256, [
    [0, 'rgba(255,246,220,1)'],
    [0.085, 'rgba(255,236,190,1)'],
    [0.1, 'rgba(255,205,140,0.62)'],
    [0.28, 'rgba(255,164,100,0.3)'],
    [0.6, 'rgba(250,120,90,0.09)'],
    [1, 'rgba(250,120,90,0)'],
  ])

  // 6. Tepi berkas cahaya memudar + bayangan kisi jendela di lantai
  const bandC = makeCanvas(64, 4)
  const bctx = bandC.getContext('2d')
  const bg0 = bctx.createLinearGradient(0, 0, 64, 0)
  bg0.addColorStop(0, 'rgba(255,255,255,0)')
  bg0.addColorStop(0.22, 'rgba(255,255,255,1)')
  bg0.addColorStop(0.46, 'rgba(255,255,255,0.92)')
  bg0.addColorStop(0.5, 'rgba(255,255,255,0.4)')
  bg0.addColorStop(0.54, 'rgba(255,255,255,0.92)')
  bg0.addColorStop(0.78, 'rgba(255,255,255,1)')
  bg0.addColorStop(1, 'rgba(255,255,255,0)')
  bctx.fillStyle = bg0
  bctx.fillRect(0, 0, 64, 4)
  const lightBand = configureTex(bandC, 1, 1, true, 1)
  lightBand.wrapS = THREE.ClampToEdgeWrapping

  const poolC = makeCanvas(128, 128)
  const plctx = poolC.getContext('2d')
  plctx.filter = 'blur(4px)'
  plctx.fillStyle = '#FFFFFF'
  for (const [px, py, pw, ph] of [[14, 14, 46, 34], [68, 14, 46, 34], [14, 56, 46, 58], [68, 56, 46, 58]]) {
    plctx.fillRect(px, py, pw, ph)
  }
  const lightPool = configureTex(poolC, 1, 1, true, 1)

  // 7. Illustrated Wall Clock Face
  const clockC = makeCanvas(256, 256)
  const cctx = clockC.getContext('2d')
  cctx.fillStyle = '#FFFDF5'
  cctx.fillRect(0, 0, 256, 256)
  cctx.strokeStyle = '#78350F'
  cctx.lineWidth = 10
  cctx.beginPath()
  cctx.arc(128, 128, 114, 0, Math.PI * 2)
  cctx.stroke()
  // Hour ticks
  for (let h = 0; h < 12; h++) {
    const a = (h / 12) * Math.PI * 2 - Math.PI / 2
    const r1 = h % 3 === 0 ? 84 : 92
    cctx.strokeStyle = '#1E293B'
    cctx.lineWidth = h % 3 === 0 ? 6 : 3
    cctx.beginPath()
    cctx.moveTo(128 + Math.cos(a) * r1, 128 + Math.sin(a) * r1)
    cctx.lineTo(128 + Math.cos(a) * 104, 128 + Math.sin(a) * 104)
    cctx.stroke()
  }
  // Clock hands (07:10 morning time!)
  cctx.strokeStyle = '#0F172A'
  cctx.lineWidth = 8
  cctx.lineCap = 'round'
  cctx.beginPath()
  cctx.moveTo(128, 128)
  cctx.lineTo(128 - 44, 128 + 26) // Hour hand ~7:30
  cctx.stroke()
  cctx.lineWidth = 5
  cctx.beginPath()
  cctx.moveTo(128, 128)
  cctx.lineTo(128 + 64, 128 - 32) // Minute hand
  cctx.stroke()
  cctx.fillStyle = '#EA580C'
  cctx.beginPath()
  cctx.arc(128, 128, 8, 0, Math.PI * 2)
  cctx.fill()
  const clockFace = configureTex(clockC, 1, 1, true, aniso)

  // 8. Illustrated Living Room Health Poster ("RUMAH SEHAT BEBAS TBC")
  const posterC = makeCanvas(256, 320)
  const po = posterC.getContext('2d')
  po.fillStyle = '#F0FDFA'
  po.fillRect(0, 0, 256, 320)
  po.fillStyle = '#0F766E'
  po.fillRect(0, 0, 256, 78)
  po.fillStyle = '#FFFFFF'
  po.font = 'bold 24px sans-serif'
  po.textAlign = 'center'
  po.fillText('TOSS TBC', 128, 36)
  po.font = 'bold 16px sans-serif'
  po.fillText('RUMAH SEHAT', 128, 62)
  // Little sun + house icon
  po.fillStyle = '#F59E0B'
  po.beginPath()
  po.arc(196, 128, 22, 0, Math.PI * 2)
  po.fill()
  po.fillStyle = '#C2410C'
  po.beginPath()
  po.moveTo(64, 185)
  po.lineTo(128, 132)
  po.lineTo(192, 185)
  po.closePath()
  po.fill()
  po.fillStyle = '#FEF3C7'
  po.fillRect(80, 185, 96, 74)
  po.fillStyle = '#0D9488'
  po.fillRect(114, 212, 28, 47)
  po.fillStyle = '#0F766E'
  po.font = 'bold 15px sans-serif'
  po.fillText('Buka Jendela · Etika Batuk', 128, 294)
  const healthPoster = configureTex(posterC, 1, 1, true, aniso)

  // 9. Warm Illustrated Family Portrait for Family Room Frame
  const famC = makeCanvas(256, 192)
  const fm = famC.getContext('2d')
  const bg = fm.createLinearGradient(0, 0, 0, 192)
  bg.addColorStop(0, '#FEF3C7')
  bg.addColorStop(1, '#FDE68A')
  fm.fillStyle = bg
  fm.fillRect(0, 0, 256, 192)
  // Soft hills
  fm.fillStyle = '#86EFAC'
  fm.beginPath()
  fm.ellipse(128, 188, 160, 52, 0, 0, Math.PI * 2)
  fm.fill()
  // Warm family silhouettes (3 figures smiling together)
  const drawSil = (cx, cy, r, bodyColor) => {
    fm.fillStyle = bodyColor
    fm.beginPath()
    fm.ellipse(cx, cy + r * 2.1, r * 1.2, r * 1.7, 0, 0, Math.PI * 2)
    fm.fill()
    fm.fillStyle = '#FDBA74'
    fm.beginPath()
    fm.arc(cx, cy, r, 0, Math.PI * 2)
    fm.fill()
    fm.fillStyle = '#1E293B'
    fm.beginPath()
    fm.arc(cx, cy - r * 0.2, r, Math.PI, Math.PI * 2)
    fm.fill()
  }
  drawSil(86, 86, 20, '#0F766E')
  drawSil(170, 88, 19, '#EA580C')
  drawSil(128, 108, 15, '#F59E0B')
  // Little warm heart above them
  fm.fillStyle = '#EA580C'
  fm.beginPath()
  fm.arc(122, 44, 8, 0, Math.PI * 2)
  fm.arc(134, 44, 8, 0, Math.PI * 2)
  fm.moveTo(114, 47)
  fm.lineTo(128, 64)
  fm.lineTo(142, 47)
  fm.fill()
  const familyPhoto = configureTex(famC, 1, 1, true, aniso)

  return {
    ceramicTile,
    wood,
    wallPlaster,
    softDot,
    sunGlow,
    lightBand,
    lightPool,
    clockFace,
    healthPoster,
    familyPhoto,
  }
}

export function disposeProceduralTextures(texMap) {
  if (!texMap) return
  Object.values(texMap).forEach((tex) => {
    if (tex && typeof tex.dispose === 'function') {
      tex.dispose()
    }
  })
}
