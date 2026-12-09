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
  // 1. Ceramic Floor Tiles (Cream ivory with subtle warm marble grain & clean grout)
  const tileC = makeCanvas(256, 256)
  const tctx = tileC.getContext('2d')
  tctx.fillStyle = '#EAE3D2'
  tctx.fillRect(0, 0, 256, 256)
  // Subtle speckled stone variation
  for (let i = 0; i < 650; i++) {
    const x = (i * 73) % 256
    const y = (i * 137) % 256
    const r = 1 + (i % 4)
    tctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(168,155,132,0.12)'
    tctx.fillRect(x, y, r, r)
  }
  // Grout grid lines (2x2 tiles per repeat)
  tctx.strokeStyle = 'rgba(120, 113, 108, 0.45)'
  tctx.lineWidth = 4
  tctx.strokeRect(2, 2, 124, 124)
  tctx.strokeRect(130, 2, 124, 124)
  tctx.strokeRect(2, 130, 124, 124)
  tctx.strokeRect(130, 130, 124, 124)
  const ceramicTile = configureTex(tileC, 4.5, 3.8, true, aniso)

  // 2. Warm Teak Wood Grain (Kayu Jati)
  const woodC = makeCanvas(256, 256)
  const wctx = woodC.getContext('2d')
  wctx.fillStyle = '#8B5A2B'
  wctx.fillRect(0, 0, 256, 256)
  for (let y = 0; y < 256; y += 2) {
    const wave = Math.sin(y * 0.08) * 14
    const shade = (y * 19) % 28
    wctx.fillStyle = `rgba(${58 + shade}, ${32 + Math.floor(shade * 0.6)}, 14, 0.28)`
    wctx.fillRect(0, y, 256, 2)
    wctx.fillStyle = 'rgba(220, 170, 110, 0.08)'
    wctx.fillRect((y * 11 + wave) % 256, y, 60, 1)
  }
  const woodDark = configureTex(woodC, 1.5, 1.5, true, aniso)

  // Lighter honey teak wood
  const woodLightC = makeCanvas(256, 256)
  const wlctx = woodLightC.getContext('2d')
  wlctx.fillStyle = '#B87B44'
  wlctx.fillRect(0, 0, 256, 256)
  for (let y = 0; y < 256; y += 2) {
    wlctx.fillStyle = y % 4 === 0 ? 'rgba(92, 52, 20, 0.2)' : 'rgba(245, 210, 165, 0.12)'
    wlctx.fillRect(0, y, 256, 2)
  }
  const woodLight = configureTex(woodLightC, 1.5, 1.5, true, aniso)

  // 3. Indonesian Terracotta Clay Roof Tiles (Genteng Tanah Liat)
  const roofC = makeCanvas(256, 256)
  const rctx = roofC.getContext('2d')
  rctx.fillStyle = '#B54D28'
  rctx.fillRect(0, 0, 256, 256)
  const cols = 8
  const rows = 4
  const cw = 256 / cols
  const rh = 256 / rows
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const grad = rctx.createLinearGradient(c * cw, 0, (c + 1) * cw, 0)
      grad.addColorStop(0, '#8E3619')
      grad.addColorStop(0.45, '#C95A31')
      grad.addColorStop(0.8, '#A94420')
      grad.addColorStop(1, '#7C2D12')
      rctx.fillStyle = grad
      rctx.fillRect(c * cw, r * rh, cw, rh)
      // Horizontal overlapping tile lip shadow
      rctx.fillStyle = 'rgba(40, 12, 5, 0.42)'
      rctx.fillRect(c * cw, (r + 1) * rh - 5, cw, 5)
      rctx.fillStyle = 'rgba(255, 195, 160, 0.14)'
      rctx.fillRect(c * cw + 4, r * rh + 2, cw - 8, 3)
    }
  }
  const roofTiles = configureTex(roofC, 4.5, 1.4, true, aniso)

  // Roof Bump Map for 3D clay tile depth
  const roofBumpC = makeCanvas(256, 256)
  const rbctx = roofBumpC.getContext('2d')
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const g = rbctx.createLinearGradient(c * cw, 0, (c + 1) * cw, 0)
      g.addColorStop(0, '#303030')
      g.addColorStop(0.5, '#F0F0F0')
      g.addColorStop(1, '#303030')
      rbctx.fillStyle = g
      rbctx.fillRect(c * cw, r * rh, cw, rh)
      rbctx.fillStyle = '#101010'
      rbctx.fillRect(c * cw, (r + 1) * rh - 4, cw, 4)
    }
  }
  const roofBump = configureTex(roofBumpC, 4.5, 1.4, false, aniso)

  // 4. Subtle Stucco Wall Plaster Texture
  const wallC = makeCanvas(256, 256)
  const pctx = wallC.getContext('2d')
  pctx.fillStyle = '#F6F1E7'
  pctx.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 1800; i++) {
    const x = (i * 97) % 256
    const y = (i * 53) % 256
    pctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(180,168,148,0.14)'
    pctx.fillRect(x, y, 2, 2)
  }
  const wallPlaster = configureTex(wallC, 3, 2, true, aniso)

  // 5. Woven Linen Fabric (Sofa, Curtains, Bedding, Rug)
  const fabC = makeCanvas(128, 128)
  const fctx = fabC.getContext('2d')
  fctx.fillStyle = '#E5E7EB'
  fctx.fillRect(0, 0, 128, 128)
  for (let y = 0; y < 128; y += 4) {
    fctx.fillStyle = 'rgba(0,0,0,0.06)'
    fctx.fillRect(0, y, 128, 1)
  }
  for (let x = 0; x < 128; x += 4) {
    fctx.fillStyle = 'rgba(255,255,255,0.12)'
    fctx.fillRect(x, 0, 1, 128)
  }
  const fabricWeave = configureTex(fabC, 4, 4, false, aniso)

  // 6. Natural Garden Grass Texture
  const grassC = makeCanvas(256, 256)
  const gctx = grassC.getContext('2d')
  gctx.fillStyle = '#3B7A57'
  gctx.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 1500; i++) {
    const x = (i * 83) % 256
    const y = (i * 127) % 256
    gctx.fillStyle = i % 3 === 0 ? 'rgba(134,239,172,0.24)' : i % 3 === 1 ? 'rgba(20,83,45,0.28)' : 'rgba(74,222,128,0.18)'
    gctx.fillRect(x, y, 2, 5)
  }
  const grassTex = configureTex(grassC, 4, 4, true, aniso)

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
    woodDark,
    woodLight,
    roofTiles,
    roofBump,
    wallPlaster,
    fabricWeave,
    grassTex,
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
