import React, { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Html, Environment, Lightformer, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import { getRoomTooltips, getUiCopy } from '../../data/contentSu'
import { createProceduralTextures, disposeProceduralTextures } from './proceduralTextures'
import { RoomPin, ToonButton } from '../ToonUI'
import { buildHouseAssets } from './houseAssets'
import { NECK_Y, buildArm, buildBody, buildFace, buildHead, buildMask } from './characterAssets'
import GestureHand from './GestureHand'

function detectMobile3DProfile() {
  if (typeof window === 'undefined') {
    return { isMobile: false, isLowPower: false }
  }
  const coarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false
  const narrowScreen = window.innerWidth < 768
  const isMobile = coarsePointer || narrowScreen
  const cores = navigator.hardwareConcurrency || 8
  const mem = navigator.deviceMemory || 8
  const isLowPower = isMobile && (cores <= 4 || mem <= 4)
  return { isMobile, isLowPower }
}

/** Menyesuaikan pose kamera (posisi, arah, fov) dengan bentuk layar. */
function fitPose(pose, aspect) {
  const portrait = aspect < 0.92 && pose.mobilePos && pose.mobileTarget
  const pos = portrait ? pose.mobilePos : pose.pos
  const target = portrait ? pose.mobileTarget : pose.target
  let fov = portrait && pose.mobileFov ? pose.mobileFov : pose.fov
  let pullback = 1
  if (!portrait && aspect < 1.25) {
    const narrow = THREE.MathUtils.clamp((1.25 - aspect) / 0.8, 0, 1)
    // FOV dibatasi 62 derajat supaya ruangan sempit tidak melengkung
    fov = Math.min(62, fov + Math.round(narrow * 14))
    // Mundur hanya pada pandangan luar, agar kamera di dalam rumah tidak menembus dinding
    if (Math.hypot(pos[0] - target[0], pos[1] - target[1], pos[2] - target[2]) > 4.2) pullback = 1 + narrow * 0.24
  }
  const at = new THREE.Vector3(...target)
  return { pos: new THREE.Vector3(...pos).sub(at).multiplyScalar(pullback).add(at), target: at, fov }
}

/**
 * `travel` (ref, -1..1) menggeser kamera ke arah ruangan sebelumnya atau berikutnya mengikuti
 * gulir dan geseran jari, seperti berjalan. Saat nilainya kembali 0, kamera pulang ke tempatnya.
 */
function SmoothCameraRig({ pose, prevPose, nextPose, travel, cameraResetSeq = 0, interactive, controlsRef, onCameraSettled, onUserMove }) {
  const { camera, size } = useThree()
  const aspect = size.width / Math.max(1, size.height)
  const key = `${JSON.stringify(pose)}|${aspect.toFixed(3)}|${cameraResetSeq}`
  const base = useMemo(() => fitPose(pose, aspect), [key])
  const prev = useMemo(() => prevPose && fitPose(prevPose, aspect), [prevPose, aspect])
  const next = useMemo(() => nextPose && fitPose(nextPose, aspect), [nextPose, aspect])
  const desiredPos = useRef(base.pos.clone())
  const desiredTarget = useRef(base.target.clone())
  const desiredFov = useRef(base.fov)
  const currTarget = useRef(base.target.clone())
  const userDragging = useRef(false)
  const settledRef = useRef(false)
  const onSettledRef = useRef(onCameraSettled)
  onSettledRef.current = onCameraSettled
  const onMoveRef = useRef(onUserMove)
  onMoveRef.current = onUserMove

  useEffect(() => {
    userDragging.current = false
    settledRef.current = false
  }, [key])

  useEffect(() => {
    const ctrl = controlsRef.current
    if (!ctrl) return
    const onStart = () => {
      userDragging.current = true
      onMoveRef.current?.()
    }
    ctrl.addEventListener('start', onStart)
    return () => ctrl.removeEventListener('start', onStart)
  }, [controlsRef, interactive])

  useFrame((_, delta) => {
    // Batas longgar agar kamera tetap tiba tepat waktu pada perangkat ber-fps rendah
    const dt = Math.min(delta, 0.2)
    const step = 1 - Math.exp(-4.6 * dt)
    if (interactive && userDragging.current) {
      return
    }
    const t = travel?.current || 0
    const side = t > 0 ? next : t < 0 ? prev : null
    const k = side ? Math.min(1, Math.abs(t)) * 0.8 : 0
    desiredPos.current.copy(base.pos)
    desiredTarget.current.copy(base.target)
    desiredFov.current = base.fov
    if (side) {
      desiredPos.current.lerp(side.pos, k)
      desiredTarget.current.lerp(side.target, k)
      desiredFov.current = THREE.MathUtils.lerp(base.fov, side.fov, k)
    }
    camera.position.lerp(desiredPos.current, step)
    if (Math.abs(camera.fov - desiredFov.current) > 0.05) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, desiredFov.current, step)
      camera.updateProjectionMatrix()
    }
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget.current, step)
      controlsRef.current.update()
    } else {
      currTarget.current.lerp(desiredTarget.current, step)
      camera.lookAt(currTarget.current)
    }

    if (!settledRef.current && !k) {
      const activeTarget = controlsRef.current ? controlsRef.current.target : currTarget.current
      const posDist = camera.position.distanceTo(desiredPos.current)
      const targetDist = activeTarget.distanceTo(desiredTarget.current)
      const fovDiff = Math.abs(camera.fov - desiredFov.current)
      if (posDist < 0.055 && targetDist < 0.055 && fovDiff < 0.4) {
        camera.position.copy(desiredPos.current)
        activeTarget.copy(desiredTarget.current)
        if (Math.abs(camera.fov - desiredFov.current) > 0.01) {
          camera.fov = desiredFov.current
          camera.updateProjectionMatrix()
        }
        if (controlsRef.current) {
          controlsRef.current.update()
        } else {
          camera.lookAt(currTarget.current)
        }
        settledRef.current = true
        onSettledRef.current?.()
      }
    }
  })

  return null
}

const damp = (dt, speed) => 1 - Math.exp(-speed * Math.min(dt, 0.05))

/** Mesh yang warnanya berubah halus mengikuti kondisi rumah. */
function TintMesh({ geometry, color, children, ...props }) {
  const ref = useRef()
  const target = useMemo(() => new THREE.Color(color), [color])
  useFrame((_, dt) => {
    ref.current?.material.color.lerp(target, damp(dt, 4))
  })
  return (
    <mesh ref={ref} geometry={geometry} {...props}>
      {children || <meshStandardMaterial vertexColors roughness={0.85} />}
    </mesh>
  )
}

/** Isyarat 0..1 dari benda yang sedang menunggu disentuh (lihat Hotspot). */
const hintFor = (pull, id) => (pull?.current.hintId === id ? pull.current.hint : 0)

function HingedWindows({ isOpen, assets, mats, pull }) {
  const leftLeaf = useRef()
  const rightLeaf = useRef()

  useFrame((_, dt) => {
    const target = isOpen ? 1.28 : Math.max((pull?.current[1] || 0) * 1.1, hintFor(pull, 1) * 0.34)
    const step = damp(dt, 5)
    if (leftLeaf.current) {
      leftLeaf.current.rotation.y = THREE.MathUtils.lerp(leftLeaf.current.rotation.y, -target, step)
    }
    if (rightLeaf.current) {
      rightLeaf.current.rotation.y = THREE.MathUtils.lerp(rightLeaf.current.rotation.y, target, step)
    }
  })

  return (
    <>
      <TintMesh geometry={assets.roster} color={isOpen ? '#F2FBF7' : '#8B95A5'} />
      <group position={[-2.48, 1.35, 0.45]} rotation={[0, Math.PI / 2, 0]}>
        <group ref={leftLeaf} position={[-0.58, 0, 0.04]}>
          <mesh geometry={assets.windowWoodL} material={mats.wood} />
          <mesh geometry={assets.windowGlassL} material={mats.glass} />
        </group>
        <group ref={rightLeaf} position={[0.58, 0, 0.04]}>
          <mesh geometry={assets.windowWoodR} material={mats.wood} />
          <mesh geometry={assets.windowGlassR} material={mats.glass} />
        </group>
      </group>
    </>
  )
}

function SunlightCurtain({ isOpen, assets, tex, pull }) {
  const left = useRef()
  const right = useRef()
  const glass = useRef()
  const shaft = useRef()
  const pool = useRef()

  useFrame(({ clock }, dt) => {
    const step = damp(dt, 5)
    const gap = isOpen ? 1 : Math.max((pull?.current[2] || 0) * 0.85, hintFor(pull, 2) * 0.3)
    for (const [ref, side] of [[left, -1], [right, 1]]) {
      if (!ref.current) continue
      ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, side * (0.4 + gap * 0.4), step)
      ref.current.scale.x = THREE.MathUtils.lerp(ref.current.scale.x, 1.2 - gap * 0.8, step)
      ref.current.scale.z = THREE.MathUtils.lerp(ref.current.scale.z, 1 + gap * 0.35, step)
    }
    if (glass.current) {
      glass.current.emissiveIntensity = THREE.MathUtils.lerp(glass.current.emissiveIntensity, isOpen ? 0.7 : 0.04, step)
    }
    const glow = isOpen ? 0.3 + Math.sin(clock.elapsedTime * 1.4) * 0.03 : 0
    if (shaft.current) {
      shaft.current.material.opacity = THREE.MathUtils.lerp(shaft.current.material.opacity, glow, step)
      shaft.current.visible = shaft.current.material.opacity > 0.01
    }
    if (pool.current) {
      pool.current.material.opacity = THREE.MathUtils.lerp(pool.current.material.opacity, glow * 1.3, step)
      pool.current.visible = pool.current.material.opacity > 0.01
    }
  })

  return (
    <>
      <group position={[-0.35, 1.55, -1.92]}>
        <mesh>
          <planeGeometry args={[1.52, 1.14]} />
          <meshStandardMaterial ref={glass} color="#39415C" emissive="#FFC47E" emissiveIntensity={0.04} roughness={0.2} side={THREE.DoubleSide} />
        </mesh>
        <group ref={left} position={[-0.4, 0.02, 0.17]}>
          <mesh geometry={assets.curtain}>
            <meshStandardMaterial vertexColors color="#2F9C8F" roughness={0.9} side={THREE.DoubleSide} />
          </mesh>
        </group>
        <group ref={right} position={[0.4, 0.02, 0.17]}>
          <mesh geometry={assets.curtain}>
            <meshStandardMaterial vertexColors color="#2F9C8F" roughness={0.9} side={THREE.DoubleSide} />
          </mesh>
        </group>
      </group>
      <mesh ref={shaft} geometry={assets.shaft} visible={false} renderOrder={5}>
        <meshBasicMaterial
          map={tex.lightBand}
          vertexColors
          color="#FFC987"
          transparent
          opacity={0}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          fog={false}
        />
      </mesh>
      <mesh ref={pool} position={[-0.5, FLOOR_TOP + 0.006, -0.12]} rotation={[-Math.PI / 2, 0, 0]} visible={false} renderOrder={4}>
        <planeGeometry args={[1.5, 1.35]} />
        <meshBasicMaterial
          map={tex.lightPool}
          color="#FFB765"
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </>
  )
}

const FLOOR_TOP = 0.17

const GERM_SPOTS = [
  [-1.3, 0.8, -1.2],
  [-0.4, 1.15, -1.0],
  [0.02, 0.7, -1.3],
  [-0.9, 1.45, -0.5],
  [-0.6, 1.62, -1.5],
  [-1.6, 1.0, -0.7],
  [-0.75, 0.78, -1.45],
  [-1.75, 1.42, -1.25],
]

function GermParticles({ killed, assets }) {
  const ref = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const life = useRef(1)

  useFrame(({ clock }, dt) => {
    const inst = ref.current
    if (!inst) return
    life.current = THREE.MathUtils.lerp(life.current, killed ? 0 : 1, damp(dt, 3.2))
    inst.visible = life.current > 0.01
    if (!inst.visible) return
    const t = clock.elapsedTime
    GERM_SPOTS.forEach(([x, y, z], i) => {
      dummy.position.set(x + Math.sin(t * 0.5 + i) * 0.05, y + Math.sin(t * 1.3 + i) * 0.06, z)
      dummy.rotation.set(Math.sin(t * 0.7 + i) * 0.5, t * 0.35 + i * 1.3, Math.cos(t * 0.9 + i) * 0.6)
      dummy.scale.setScalar(life.current * (1 + Math.sin(t * 2.6 + i) * 0.07))
      dummy.updateMatrix()
      inst.setMatrixAt(i, dummy.matrix)
    })
    inst.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[assets.bacillus, null, GERM_SPOTS.length]} frustumCulled={false}>
      <meshStandardMaterial vertexColors emissive="#5C8F14" emissiveIntensity={0.45} roughness={0.4} />
    </instancedMesh>
  )
}

function DropletSimulation({ isSafe, isMobile }) {
  const ref = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const count = isMobile ? 18 : 28

  useFrame(({ clock }) => {
    const inst = ref.current
    if (!inst) return
    inst.visible = !isSafe
    if (isSafe) return
    const t = clock.elapsedTime
    for (let i = 0; i < count; i++) {
      const p = (t * (0.6 + (i % 3) * 0.08) + i / count) % 1
      const a = i * 2.39996
      const spread = 0.02 + p * 0.17 * (0.35 + ((i * 5) % 7) / 9)
      dummy.position.set(
        -1.29 + p * 0.78,
        1.04 + Math.sin(a) * spread - p * p * 0.12,
        0.95 + Math.cos(a) * spread
      )
      dummy.scale.setScalar((0.008 + (i % 4) * 0.004) * Math.min(1, p * 8) * (1 - p * 0.45))
      dummy.updateMatrix()
      inst.setMatrixAt(i, dummy.matrix)
    }
    inst.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[null, null, count]} visible={!isSafe} frustumCulled={false}>
      <sphereGeometry args={[1, 8, 6]} />
      <meshStandardMaterial color="#FFC08A" emissive="#F07C3A" emissiveIntensity={0.75} roughness={0.2} />
    </instancedMesh>
  )
}

function SmokePuffs({ isClean, tex }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.visible = !isClean
    if (isClean) return
    const t = clock.elapsedTime
    ref.current.children.forEach((m, i) => {
      const p = (t * 0.2 + i / 7) % 1
      m.position.set(
        2.2 + Math.sin(t * 0.8 + p * 6) * 0.07 * p - p * 0.14,
        0.72 + p * 1.15,
        -0.46 + Math.cos(t * 0.7 + p * 5) * 0.07 * p
      )
      m.scale.setScalar(0.1 + p * 0.5)
      m.material.opacity = Math.min(1, p * 7) * (1 - p) * 0.62
      m.material.rotation = i + t * 0.15
    })
  })

  return (
    <group ref={ref} visible={!isClean}>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <sprite key={i}>
          <spriteMaterial map={tex.softDot} color="#C9CEDA" transparent opacity={0} depthWrite={false} />
        </sprite>
      ))}
    </group>
  )
}

/** Asbak melompat kecil di atas nakas saat menunggu disingkirkan. */
function Ashtray({ pull, ...props }) {
  const ref = useRef()
  useFrame(() => {
    if (ref.current) ref.current.position.y = Math.abs(Math.sin(hintFor(pull, 4) * Math.PI * 1.5)) * 0.05
  })
  return <mesh ref={ref} {...props} />
}

function EmpathyHeart({ visible, geometry }) {
  const ref = useRef()
  const mat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#FF6F61', emissive: '#E8412F', emissiveIntensity: 0.5, roughness: 0.3 }),
    []
  )
  useEffect(() => () => mat.dispose(), [mat])
  const size = useRef(0)
  useFrame(({ clock }, dt) => {
    if (!ref.current) return
    size.current = THREE.MathUtils.lerp(size.current, visible ? 1 : 0, damp(dt, 5))
    ref.current.visible = size.current > 0.01
    const t = clock.elapsedTime
    ref.current.position.y = 1.37 + Math.sin(t * 1.8) * 0.035
    ref.current.rotation.y = Math.sin(t * 0.9) * 0.45
    ref.current.scale.setScalar(size.current * (0.62 + Math.max(0, Math.sin(t * 3.6)) * 0.07))
  })
  return <mesh ref={ref} geometry={geometry} material={mat} position={[1.35, 1.37, 0.74]} visible={false} />
}

/** Karakter: badan, kepala, wajah, dan lengan masing-masing satu mesh gabungan. */
function Person({ look, position, rotationY = 0, mood = 'happy', mask = false, arms = ['relax', 'relax'], coughing = false, material, pull, offerMask = false, leanX = 0 }) {
  const root = useRef()
  const headRef = useRef()
  const maskRef = useRef()
  const seed = position[0] * 7 + position[2]

  const base = useMemo(() => ({ body: buildBody(look), head: buildHead(look) }), [look])
  const face = useMemo(() => buildFace(mood, look), [mood, look])
  const maskGeo = useMemo(() => (mask || offerMask ? buildMask() : null), [mask, offerMask])
  const armL = useMemo(() => buildArm(-1, arms[0], look), [arms[0], look])
  const armR = useMemo(() => buildArm(1, arms[1], look), [arms[1], look])

  useEffect(() => () => Object.values(base).forEach((g) => g.dispose()), [base])
  useEffect(() => () => face.dispose(), [face])
  useEffect(() => () => maskGeo?.dispose(), [maskGeo])
  useEffect(() => () => armL.dispose(), [armL])
  useEffect(() => () => armR.dispose(), [armR])

  useFrame(({ clock }, dt) => {
    if (!root.current || !headRef.current) return
    const t = clock.elapsedTime + seed
    const step = damp(dt, 4)
    // Batuk berirama: dua hentakan pendek lalu jeda
    const beat = (t * 0.6) % 1
    const jolt = coughing && beat < 0.36 ? Math.abs(Math.sin((beat / 0.18) * Math.PI)) : 0
    root.current.position.x = THREE.MathUtils.lerp(root.current.position.x, position[0] + (leanX ? leanX * hintFor(pull, 5) : 0), step)
    root.current.position.z = THREE.MathUtils.lerp(root.current.position.z, position[2], step)
    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, rotationY, step)
    root.current.rotation.x = 0
    root.current.scale.y = 1 + Math.sin(t * 1.7) * 0.006
    headRef.current.rotation.x = (mood === 'sad' ? 0.2 : 0) + jolt * 0.2 + Math.sin(t * 0.9) * 0.02
    headRef.current.rotation.z = Math.sin(t * 0.7) * 0.03
    if (maskRef.current) {
      // Belum dipakai: masker melayang di depan wajah dan mendekat ke mulut
      const away = mask ? 0 : 0.2 - hintFor(pull, 3) * 0.14
      const near = damp(dt, 7)
      maskRef.current.position.z = THREE.MathUtils.lerp(maskRef.current.position.z, away, near)
      maskRef.current.position.y = THREE.MathUtils.lerp(maskRef.current.position.y, mask ? 0 : -0.03 + Math.sin(t * 2.2) * 0.008, near)
    }
  })

  return (
    <group ref={root} position={position} rotation={[0, rotationY, 0]}>
      <mesh geometry={base.body} material={material} />
      <mesh geometry={armL} material={material} />
      <mesh geometry={armR} material={material} />
      <group ref={headRef} position={[0, NECK_Y, 0]}>
        <mesh geometry={base.head} material={material} />
        <mesh geometry={face} material={material} />
        {maskGeo && <mesh ref={maskRef} geometry={maskGeo} material={material} />}
      </group>
    </group>
  )
}

const LOOKS = {
  son: { skin: '#E9AE82', hair: '#2B1E1A', style: 'short', shirt: '#EE7B45', trim: '#FFE1C4', pants: '#3C4A66' },
  sister: { skin: '#F0BD94', hair: '#33221C', style: 'bob', shirt: '#4B9CD3', trim: '#EAF6FF', pants: '#F2E3CC', skirt: true, female: true },
  mother: { skin: '#EDB88D', hair: '#35A08E', style: 'hijab', shirt: '#F4E6D2', trim: '#E8C99A', pants: '#2C8375', skirt: true, female: true, longSleeve: true },
  uncle: { skin: '#D99B6E', hair: '#241A17', style: 'curly', shirt: '#F3B03E', trim: '#FFF3D6', pants: '#5B4A3E' },
}

const DUSK = [[0, '#131632'], [0.2, '#242350'], [0.35, '#583F6E'], [0.44, '#B25C68'], [0.5, '#E88454'], [0.56, '#463759'], [0.68, '#22243F'], [1, '#141729']]
const DAY = [[0, '#4FB4EC'], [0.24, '#86D0F4'], [0.4, '#C4EBF6'], [0.485, '#FFF2CF'], [0.52, '#D6F0DC'], [0.66, '#A6DDB6'], [1, '#8FD3A4']]

function skyTexture(stops) {
  const canvas = document.createElement('canvas')
  canvas.width = 16
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 256)
    stops.forEach(([at, color]) => grad.addColorStop(at, color))
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 16, 256)
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

const pair = (a, b) => [new THREE.Color(a), new THREE.Color(b)]
const HUES = {
  fog: pair('#2B2744', '#D9F1EC'),
  ground: pair('#2A2C4A', '#8CCB9A'),
  hemiSky: pair('#A9B6EA', '#D5EEFF'),
  hemiGround: pair('#5A3E33', '#9CB68A'),
  ambientOff: pair('#A3AEC4', '#F1F4EE'),
  ambientOn: pair('#FFEAD5', '#FFF6E6'),
  keyOff: pair('#B4BEF5', '#FFEFD2'),
  keyOn: pair('#FFD0A0', '#FFF0D2'),
  hills: [new THREE.Color(1, 1, 1), new THREE.Color(4.6, 12.5, 3.6)],
}

/**
 * Senja menjadi pagi mengikuti skor rumah: langit, kabut, bukit, tanah, dan semua lampu
 * bergerak bersama menuju `level` (0..1). Jumlah lampu tetap, jadi shader tidak dikompilasi ulang.
 */
function DayCycle({ level, sunny, health, caring, tex, assets }) {
  const day = useRef(level)
  const lit = useRef(sunny ? 1 : 0)
  const dome = useRef()
  const glow = useRef()
  const hills = useRef()
  const ground = useRef()
  const hemi = useRef()
  const ambient = useRef()
  const key = useRef()
  const rim = useRef()
  const room = useRef()
  const porch = useRef()
  const lamp = useRef()
  const mixed = useMemo(() => new THREE.Color(), [])
  const sky = useMemo(() => ({ dusk: skyTexture(DUSK), day: skyTexture(DAY) }), [])
  useEffect(() => () => Object.values(sky).forEach((t) => t.dispose()), [sky])

  useFrame(({ scene }, dt) => {
    const d = (day.current = THREE.MathUtils.lerp(day.current, level, damp(dt, 1.5)))
    const s = (lit.current = THREE.MathUtils.lerp(lit.current, sunny ? 1 : 0, damp(dt, 3)))
    const tint = (color, [a, b], t = d) => color.copy(a).lerp(b, t)

    dome.current.material.opacity = d
    dome.current.visible = d > 0.004
    glow.current.position.set(-7.5 + d * 1.2, 5.2 + d * 5.4, -31)
    glow.current.scale.setScalar(1 - d * 0.22)
    tint(hills.current.material.color, HUES.hills, d * d)
    tint(ground.current.material.color, HUES.ground)
    if (scene.fog) tint(scene.fog.color, HUES.fog)

    tint(hemi.current.color, HUES.hemiSky)
    tint(hemi.current.groundColor, HUES.hemiGround)
    hemi.current.intensity = 0.55 + d * 0.5
    tint(ambient.current.color, HUES.ambientOff).lerp(tint(mixed, HUES.ambientOn), s)
    ambient.current.intensity = 0.3 + health * 0.26 + s * 0.14 + d * 0.2
    tint(key.current.color, HUES.keyOff).lerp(tint(mixed, HUES.keyOn), s)
    key.current.intensity = 1.15 + s * 1.1 + health * 0.3 + d * 0.25
    rim.current.intensity = 0.5 + d * 0.25
    room.current.intensity = (1.2 + s * 0.9) * (1 - d * 0.45)
    porch.current.intensity = 1.5 * (1 - d * 0.85)
    lamp.current.intensity = THREE.MathUtils.lerp(lamp.current.intensity, caring ? 2.6 - d * 1.2 : 0, damp(dt, 4))
  })

  return (
    <>
      <color attach="background" args={['#1D203B']} />
      <fog attach="fog" args={['#2B2744', 16, 40]} />
      <mesh scale={[-1, 1, 1]}>
        <sphereGeometry args={[42, 32, 24]} />
        <meshBasicMaterial map={sky.dusk} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>
      <mesh ref={dome} scale={[-1, 1, 1]} renderOrder={-3} visible={false}>
        <sphereGeometry args={[41.5, 32, 24]} />
        <meshBasicMaterial map={sky.day} side={THREE.BackSide} transparent opacity={0} depthWrite={false} fog={false} toneMapped={false} />
      </mesh>
      {/* Matahari dengan pendar halus + siluet pegunungan Garut */}
      <mesh ref={glow} position={[-7.5, 5.2, -31]} renderOrder={-1}>
        <planeGeometry args={[27, 27]} />
        <meshBasicMaterial map={tex.sunGlow} transparent depthWrite={false} fog={false} />
      </mesh>
      <mesh ref={hills} geometry={assets.mountains}>
        <meshBasicMaterial vertexColors side={THREE.DoubleSide} fog={false} />
      </mesh>
      <mesh ref={ground} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.37, 0]}>
        <circleGeometry args={[30, 48]} />
        <meshStandardMaterial color="#2A2C4A" roughness={1} />
      </mesh>

      <hemisphereLight ref={hemi} args={['#A9B6EA', '#5A3E33', 0.55]} />
      <ambientLight ref={ambient} />
      <directionalLight ref={key} position={[-6.5, 6.2, 4.2]} />
      <directionalLight ref={rim} position={[4.5, 5.2, 6.5]} intensity={0.5} color="#D5DCFF" />
      <pointLight ref={room} position={[0, 3.4, 1.2]} distance={10} color="#FFC58A" />
      <pointLight ref={porch} position={[-2.2, 1.75, 2.35]} distance={4.6} color="#FFD27A" />
      <pointLight ref={lamp} position={[2.1, 1.42, 0.78]} intensity={0} distance={5.2} color="#FFDF9E" />
    </>
  )
}

/** Kotak sentuh (tak terlihat) dan tangan peraga untuk tiap benda misi. */
const HOTSPOTS = {
  1: { box: [-2.48, 1.35, 0.45], size: [0.5, 1.35, 1.45], dot: [-2.36, 1.32, 0.45], drag: true, move: [46, 12] },
  2: { box: [-0.35, 1.55, -1.72], size: [1.95, 1.45, 0.35], dot: [-0.35, 1.78, -1.66], drag: true, move: [54, 0] },
  3: { box: [-1.45, 0.95, 0.95], size: [0.7, 1.55, 0.7], dot: [-1.2, 1.04, 1.0], grip: true, move: [-30, 0], from: [26, 30] },
  4: { box: [2.24, 0.78, -0.48], size: [0.75, 0.8, 0.75], dot: [2.28, 0.74, -0.5] },
  5: { box: [1.24, 0.9, 0.84], size: [1.6, 1.5, 0.7], dot: [1.74, 0.86, 1.0] },
}

const HINT_CYCLE = 3.2
const swell = (t, from, to) => (t <= from || t >= to ? 0 : Math.sin(((t - from) / (to - from)) * Math.PI) ** 1.4)

function Hotspot({ id, label, pull, grab, onUse }) {
  const spot = HOTSPOTS[id]
  const gl = useThree((state) => state.gl)
  const useRefLatest = useRef(onUse)
  useRefLatest.current = onUse
  const hand = useRef()
  const clockRef = useRef(0)
  const calm = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])
  const grips = Boolean(spot.drag || spot.grip)

  // Satu irama untuk tangan dan bendanya: tangan bergerak, benda ikut menanggapi
  useFrame((_, dt) => {
    clockRef.current += Math.min(dt, 0.05)
    const t = clockRef.current % HINT_CYCLE
    const held = grab.current
    const go = calm || held ? 0 : grips ? swell(t, 0.7, 2.3) : swell(t, 0.7, 1.25)
    pull.current.hintId = id
    pull.current.hint = calm || held ? 0 : grips ? go : swell(t, 0.95, 1.9)
    if (!hand.current) return
    const [fx, fy] = spot.from || (grips ? [0, 0] : [10, 14])
    const [mx, my] = spot.move || [-10, -14]
    hand.current.style.transform = `translate(${fx + mx * go}px, ${fy + my * go}px) scale(${1 - go * (grips ? 0 : 0.1)})`
    hand.current.style.opacity = held ? 0 : Math.min(1, clockRef.current * 3)
  })
  useEffect(() => {
    const state = pull.current
    return () => {
      state.hintId = null
      state.hint = 0
    }
  }, [pull])

  useEffect(
    () => () => {
      gl.domElement.style.cursor = ''
    },
    [gl]
  )

  // Ketuk langsung bekerja; jendela dan tirai juga bisa ditarik sampai terbuka
  const begin = (x0, y0) => {
    grab.current = true
    let far = 0
    const move = (e) => {
      far = Math.max(far, Math.hypot(e.clientX - x0, e.clientY - y0))
      if (spot.drag) pull.current[id] = Math.min(1, Math.hypot(e.clientX - x0, e.clientY - y0) / 150)
    }
    const end = (e) => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', end)
      window.removeEventListener('pointercancel', end)
      const used = e.type === 'pointerup' && (far < 12 || (spot.drag && pull.current[id] > 0.35))
      pull.current[id] = 0
      setTimeout(() => {
        grab.current = false
      }, 0)
      if (used) useRefLatest.current()
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', end)
    window.addEventListener('pointercancel', end)
  }

  return (
    <>
      <mesh
        position={spot.box}
        onPointerDown={(e) => {
          e.stopPropagation()
          begin(e.nativeEvent.clientX, e.nativeEvent.clientY)
        }}
        onPointerOver={() => {
          gl.domElement.style.cursor = spot.drag ? 'grab' : 'pointer'
        }}
        onPointerOut={() => {
          gl.domElement.style.cursor = ''
        }}
      >
        <boxGeometry args={spot.size} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
      </mesh>
      <Html position={spot.dot} center zIndexRange={[15, 5]}>
        <button
          type="button"
          className="tour-spot"
          aria-label={label}
          onPointerDown={(e) => {
            e.stopPropagation()
            begin(e.clientX, e.clientY)
          }}
          onClick={(e) => {
            // Papan ketik dan pembaca layar tidak mengirim pointerdown
            if (e.detail === 0) useRefLatest.current()
          }}
        >
          <span ref={hand} className={`tour-hand ${grips ? 'is-grip' : ''}`} style={{ opacity: 0 }}>
            <GestureHand grip={grips} />
          </span>
        </button>
      </Html>
    </>
  )
}

function AtmosphericHouseScene({
  lang = 'id',
  fixedMap,
  dayLevel = 0,
  interactive,
  selectedTooltip,
  onSelectTooltip,
  hotspot,
  hotspotLabel,
  onHotspot,
  pull,
  grab,
  isMobile = false,
}) {
  const ui = getUiCopy(lang).tour
  const roomTooltips = getRoomTooltips(lang)
  const tex = useMemo(() => createProceduralTextures({ isMobile }), [isMobile])
  useEffect(() => () => disposeProceduralTextures(tex), [tex])

  const assets = useMemo(() => buildHouseAssets(), [])
  useEffect(() => () => Object.values(assets).forEach((g) => g.dispose()), [assets])

  const mats = useMemo(() => {
    const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o })
    return {
      wood: std({ map: tex.wood, roughness: 0.52 }),
      wall: std({ map: tex.wallPlaster, roughness: 0.92 }),
      matte: std({ roughness: 0.84 }),
      skin: std({ roughness: 0.68 }),
      gloss: std({ roughness: 0.24 }),
      brass: std({ roughness: 0.3, metalness: 0.75 }),
      leaf: std({ roughness: 0.62, side: THREE.DoubleSide }),
      glass: new THREE.MeshStandardMaterial({
        color: '#CDEBFA',
        roughness: 0.08,
        metalness: 0.1,
        transparent: true,
        opacity: 0.26,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    }
  }, [tex])
  useEffect(() => () => Object.values(mats).forEach((m) => m.dispose()), [mats])

  const fixedCount = Object.values(fixedMap).filter(Boolean).length
  const healthRatio = fixedCount / 5
  const open = !!fixedMap[1]
  const sunny = !!fixedMap[2]
  const polite = !!fixedMap[3]
  const smokeFree = !!fixedMap[4]
  const caring = !!fixedMap[5]

  return (
    <>
      <DayCycle level={dayLevel} sunny={sunny} health={healthRatio} caring={caring} tex={tex} assets={assets} />

      {/* Procedural Offline IBL Environment for Warm Dusk Wood/Tile/Glass/Brass Reflections */}
      <Environment resolution={isMobile ? 64 : 128}>
        <Lightformer
          form="rect"
          intensity={fixedMap[2] ? 1.45 : 0.75}
          color="#FDBA74"
          scale={[12, 5, 1]}
          position={[-4, 3, -7]}
          target={[0, 1, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.7}
          color="#818CF8"
          scale={[12, 6, 1]}
          position={[0, 7, 2]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={fixedMap[1] ? 0.95 : 0.35}
          color="#C4B5FD"
          scale={5}
          position={[-8, 3, 1]}
          target={[0, 1, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.65}
          color="#FDE68A"
          scale={[6, 4, 1]}
          position={[5, 3, 6]}
          target={[0, 0, 0]}
        />
      </Environment>

      {/* Halaman dan pohon */}
      <TintMesh geometry={assets.garden} color={healthRatio > 0.35 ? '#FFFFFF' : '#93A59F'} />
      <TintMesh geometry={assets.tree} color={open ? '#FFFFFF' : '#7F9691'}>
        <meshStandardMaterial vertexColors roughness={0.8} side={THREE.DoubleSide} />
      </TintMesh>

      {/* Lantai tegel */}
      <TintMesh
        color={sunny ? '#FFFFFF' : '#C9CFDB'}
        position={[0, FLOOR_TOP, -0.03]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[5.0, 4.0]} />
        <meshStandardMaterial map={tex.ceramicTile} roughness={0.36} />
      </TintMesh>
      {/* Bangunan dan perabot: satu mesh per material */}
      <mesh geometry={assets.walls} material={mats.wall} />
      <mesh geometry={assets.wood} material={mats.wood} />
      <mesh geometry={assets.matte} material={mats.matte} />
      <mesh geometry={assets.gloss} material={mats.gloss} />
      <mesh geometry={assets.brass} material={mats.brass} />
      <mesh geometry={assets.leaves} material={mats.leaf} />
      <mesh geometry={assets.roof} material={mats.matte} />

      {/* Genteng kaca */}
      <group position={[0, 2.72, -1.55]} rotation={[0.38, 0, 0]}>
        <mesh position={[-0.35, 0.015, 0.1]}>
          <boxGeometry args={[1.2, 0.16, 0.84]} />
          <meshStandardMaterial
            color={sunny ? '#FFF1C9' : '#53607D'}
            emissive="#FFC766"
            emissiveIntensity={sunny ? 0.75 : 0}
            roughness={0.15}
          />
        </mesh>
      </group>

      {/* Gambar dinding */}
      <mesh position={[-1.78, 1.55, -1.834]}>
        <planeGeometry args={[0.49, 0.65]} />
        <meshStandardMaterial map={tex.healthPoster} roughness={0.5} />
      </mesh>
      <mesh position={[1.45, 1.72, -1.832]}>
        <circleGeometry args={[0.185, 32]} />
        <meshStandardMaterial map={tex.clockFace} roughness={0.4} />
      </mesh>
      <mesh position={[1.28, 1.08, 0.383]}>
        <planeGeometry args={[0.47, 0.33]} />
        <meshStandardMaterial map={tex.familyPhoto} color={caring ? '#FFFFFF' : '#94A3B8'} roughness={0.45} />
      </mesh>

      {/* Lampu teras dan kap lampu ruang keluarga */}
      <mesh position={[-2.48, 1.78, 2.14]}>
        <cylinderGeometry args={[0.052, 0.036, 0.15, 12]} />
        <meshStandardMaterial color="#FFF0C9" emissive="#FFB84D" emissiveIntensity={1.3} />
      </mesh>
      <mesh position={[2.1, 1.3, 0.72]}>
        <cylinderGeometry args={[0.135, 0.215, 0.27, 24, 1, true]} />
        <meshStandardMaterial
          color={caring ? '#FFF1D0' : '#A7A9B8'}
          emissive="#FFC35C"
          emissiveIntensity={caring ? 0.95 : 0.06}
          side={THREE.DoubleSide}
          roughness={0.9}
        />
      </mesh>

      {/* 1. Ventilasi */}
      <HingedWindows isOpen={open} assets={assets} mats={mats} pull={pull} />

      {/* 2. Cahaya */}
      <SunlightCurtain isOpen={sunny} assets={assets} tex={tex} pull={pull} />
      <GermParticles killed={sunny} assets={assets} />

      {/* 3. Etika batuk */}
      <mesh geometry={assets.etiquette} visible={polite}>
        <meshStandardMaterial vertexColors roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      <Person
        look={LOOKS.son}
        material={mats.skin}
        position={[-1.45, FLOOR_TOP, 0.95]}
        rotationY={Math.PI / 2}
        mood={polite ? 'calm' : 'cough'}
        mask={polite}
        offerMask={hotspot === 3}
        pull={pull}
        coughing={!polite}
        arms={polite ? ['relax', 'cover'] : ['chest', 'relax']}
      />
      <Person
        look={LOOKS.sister}
        material={mats.skin}
        position={[-0.45, FLOOR_TOP, 0.95]}
        rotationY={-Math.PI / 2}
        mood={polite ? 'happy' : 'sad'}
      />
      <DropletSimulation isSafe={polite} isMobile={isMobile} />

      {/* 4. Kamar bebas asap rokok */}
      <TintMesh geometry={assets.linen} color={smokeFree ? '#FFFFFF' : '#A3A49C'} />
      <TintMesh geometry={assets.quilt} color={smokeFree ? '#4DB6A4' : '#6F7A82'}>
        <meshStandardMaterial vertexColors roughness={0.9} side={THREE.DoubleSide} />
      </TintMesh>
      <Ashtray geometry={assets.smoking} material={mats.matte} visible={!smokeFree} pull={pull} />
      <group visible={smokeFree}>
        <mesh geometry={assets.bedsidePot} material={mats.gloss} />
        <mesh geometry={assets.bedsideLeaves} material={mats.leaf} />
      </group>
      <SmokePuffs isClean={smokeFree} tex={tex} />

      {/* 5. Dukungan keluarga: saling menjauh saat ada stigma, berdekatan saat saling mendukung */}
      <TintMesh geometry={assets.rug} color={caring ? '#FFFFFF' : '#8A90A3'} />
      <Person
        look={LOOKS.mother}
        material={mats.skin}
        position={caring ? [1.12, FLOOR_TOP + 0.025, 0.82] : [0.74, FLOOR_TOP + 0.025, 0.84]}
        rotationY={caring ? 0.42 : -0.5}
        pull={pull}
        leanX={caring ? 0 : 0.13}
        mood={caring ? 'happy' : 'sad'}
        arms={caring ? ['relax', 'reach'] : ['relax', 'relax']}
      />
      <Person
        look={LOOKS.uncle}
        material={mats.skin}
        position={caring ? [1.58, FLOOR_TOP + 0.025, 0.82] : [1.74, FLOOR_TOP + 0.025, 0.84]}
        rotationY={caring ? -0.36 : 0.35}
        pull={pull}
        leanX={caring ? 0 : -0.13}
        mood={caring ? 'happy' : 'sad'}
        arms={caring ? ['reach', 'relax'] : ['relax', 'chest']}
      />
      <EmpathyHeart visible={caring} geometry={assets.heart} />

      <group>
        {/* Penanda ruangan pada mode jelajah */}
        {interactive &&
          roomTooltips.map((tip) => {
            const isFixed = !!fixedMap[tip.id]
            const isOpen = selectedTooltip === tip.id
            return (
              <Html key={tip.id} position={tip.pos} center zIndexRange={[25, 10]}>
                <RoomPin
                  number={tip.id}
                  done={isFixed}
                  open={isOpen}
                  title={tip.name}
                  aria-label={`${tip.name} (${isFixed ? ui.statusHealthy : ui.statusInitial})`}
                  onClick={(e) => {
                    e.stopPropagation()
                    onSelectTooltip(isOpen ? null : tip.id)
                  }}
                />
              </Html>
            )
          })}

        {hotspot && <Hotspot key={hotspot} id={hotspot} label={hotspotLabel} pull={pull} grab={grab} onUse={onHotspot} />}
      </group>
    </>
  )
}

/**
 * Menggambar mengikuti layar, paling banyak sekitar 60 kali per detik. Tanpa ini HP berlayar 120 Hz
 * bekerja dua kali lipat untuk gerakan yang tampak sama. `calm` dipakai saat papan hasil menutupi rumah.
 */
function FramePacer({ running, calm }) {
  const advance = useThree((state) => state.advance)
  const elapsed = useRef(0)
  useEffect(() => {
    if (!running) return undefined
    const gap = calm ? 30 : 10
    let raf = 0
    let last = 0
    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (now - last < gap) return
      elapsed.current += last ? Math.min((now - last) / 1000, 0.25) : 0.016
      last = now
      advance(elapsed.current)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [running, calm, advance])
  return null
}

function AnchorProjector({ anchor3D, enabled = true, onProjectRef }) {
  const { camera, size } = useThree()
  const projected = useRef(new THREE.Vector3())

  useFrame(() => {
    if (!enabled) return
    const cb = onProjectRef?.current
    if (!cb) return
    if (!anchor3D) {
      cb({ visible: false, x: 0, y: 0, width: size.width, height: size.height })
      return
    }
    projected.current.set(anchor3D[0], anchor3D[1], anchor3D[2]).project(camera)
    const visible = projected.current.z >= -1 && projected.current.z <= 1
    const x = (projected.current.x * 0.5 + 0.5) * size.width
    const y = (-projected.current.y * 0.5 + 0.5) * size.height
    cb({ visible, x, y, width: size.width, height: size.height })
  })

  return null
}

export default function HouseDiorama3D({
  lang = 'id',
  fixedMap,
  dayLevel = 0,
  pose,
  prevPose,
  nextPose,
  travel,
  initialCamPos,
  cameraResetSeq = 0,
  interactive,
  hotspot,
  hotspotLabel,
  onHotspot,
  pull,
  grab,
  anchor3D,
  projectAnchor = true,
  onAnchorProjectRef,
  onCameraSettled,
  onUserMove,
  onSceneReady,
  selectedTooltip,
  onSelectTooltip,
  calm = false,
}) {
  const ui = getUiCopy(lang).tour
  const controlsRef = useRef()
  const readyFiredRef = useRef(false)
  const [canvasDom, setCanvasDom] = useState(null)
  const [profile] = useState(() => detectMobile3DProfile())
  const [dpr, setDpr] = useState(() => (profile.isMobile ? (profile.isLowPower ? 1 : 1.2) : 1.5))
  const [isTabVisible, setIsTabVisible] = useState(
    () => (typeof document === 'undefined' ? true : document.visibilityState !== 'hidden')
  )
  const [contextLost, setContextLost] = useState(false)
  const [canvasKey, setCanvasKey] = useState(0)

  useEffect(() => {
    const onVisibility = () => {
      setIsTabVisible(document.visibilityState !== 'hidden')
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    if (!canvasDom) return
    const onLost = (e) => {
      e.preventDefault()
      setContextLost(true)
    }
    const onRestored = () => {
      setContextLost(false)
    }
    canvasDom.addEventListener('webglcontextlost', onLost, false)
    canvasDom.addEventListener('webglcontextrestored', onRestored, false)
    return () => {
      canvasDom.removeEventListener('webglcontextlost', onLost)
      canvasDom.removeEventListener('webglcontextrestored', onRestored)
    }
  }, [canvasDom])

  return (
    <div className={`relative h-full w-full ${interactive ? 'touch-none' : ''}`}>
      <Canvas
        key={canvasKey}
        frameloop="never"
        dpr={dpr}
        // Ukur dari ukuran tata letak, bukan hasil transform animasi transisi, agar kanvas selalu penuh
        resize={{ offsetSize: true }}
        gl={{
          antialias: !profile.isLowPower,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        camera={{ position: initialCamPos || pose.pos, fov: pose.fov, near: 0.1, far: 70 }}
        onCreated={({ gl }) => {
          setCanvasDom(gl.domElement)
          if (readyFiredRef.current) return
          readyFiredRef.current = true
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              onSceneReady?.()
            })
          })
        }}
        onPointerMissed={() => onSelectTooltip && onSelectTooltip(null)}
        className={`h-full w-full ${interactive ? 'touch-none cursor-grab active:cursor-grabbing' : hotspot ? 'touch-none' : 'pointer-events-none'}`}
      >
        <FramePacer running={isTabVisible} calm={calm} />
        <PerformanceMonitor
          ms={250}
          iterations={8}
          onDecline={() =>
            setDpr((curr) => Math.max(profile.isMobile ? 0.85 : 1, Number((curr - 0.2).toFixed(2))))
          }
          onIncline={() =>
            setDpr((curr) => Math.min(profile.isMobile ? 1.25 : 1.75, Number((curr + 0.15).toFixed(2))))
          }
        />
        <AtmosphericHouseScene
          lang={lang}
          fixedMap={fixedMap}
          dayLevel={dayLevel}
          interactive={interactive}
          selectedTooltip={selectedTooltip}
          onSelectTooltip={onSelectTooltip}
          hotspot={hotspot}
          hotspotLabel={hotspotLabel}
          onHotspot={onHotspot}
          pull={pull}
          grab={grab}
          isMobile={profile.isMobile}
        />
        {interactive && (
          <OrbitControls
            ref={controlsRef}
            enableZoom
            minDistance={profile.isMobile ? 1.8 : 1.4}
            maxDistance={profile.isMobile ? 16.5 : 15.5}
            enablePan={false}
            enableDamping
            dampingFactor={0.08}
            rotateSpeed={profile.isMobile ? 0.72 : 1}
            zoomSpeed={profile.isMobile ? 0.85 : 1}
            minPolarAngle={0.32}
            maxPolarAngle={Math.PI / 2 - 0.08}
          />
        )}
        <SmoothCameraRig
          pose={pose}
          prevPose={prevPose}
          nextPose={nextPose}
          travel={travel}
          cameraResetSeq={cameraResetSeq}
          interactive={interactive}
          controlsRef={controlsRef}
          onCameraSettled={onCameraSettled}
          onUserMove={onUserMove}
        />
        <AnchorProjector
          anchor3D={anchor3D}
          enabled={projectAnchor}
          onProjectRef={onAnchorProjectRef}
        />
      </Canvas>

      {contextLost && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#131632]/95 px-6 text-center text-white">
          <p className="text-lg font-extrabold">{ui.contextLostTitle}</p>
          <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-white/85">
            {ui.contextLostDesc}
          </p>
          <ToonButton
            tone="leaf"
            className="mt-4"
            onClick={() => {
              setContextLost(false)
              setCanvasKey((k) => k + 1)
            }}
          >
            {ui.reload3dBtn}
          </ToonButton>
        </div>
      )}
    </div>
  )
}
