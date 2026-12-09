import React, { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  OrbitControls,
  Html,
  RoundedBox,
  Stars,
  ContactShadows,
  Environment,
  Lightformer,
  PerformanceMonitor,
} from '@react-three/drei'
import * as THREE from 'three'
import { getRoomTooltips, getUiCopy } from '../../data/contentSu'
import { createProceduralTextures, disposeProceduralTextures } from './proceduralTextures'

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

function SmoothCameraRig({
  camPos,
  camTarget,
  fov = 44,
  mobileCamPos,
  mobileCamTarget,
  mobileFov,
  cameraResetSeq = 0,
  interactive,
  controlsRef,
  onCameraSettled,
}) {
  const { camera, size } = useThree()
  const desiredPos = useRef(new THREE.Vector3(...camPos))
  const desiredTarget = useRef(new THREE.Vector3(...camTarget))
  const desiredFov = useRef(fov)
  const currTarget = useRef(new THREE.Vector3(...camTarget))
  const userDragging = useRef(false)
  const settledRef = useRef(false)
  const prevStepKeyRef = useRef('')
  const onSettledRef = useRef(onCameraSettled)
  onSettledRef.current = onCameraSettled

  const px = camPos[0]
  const py = camPos[1]
  const pz = camPos[2]
  const tx = camTarget[0]
  const ty = camTarget[1]
  const tz = camTarget[2]
  const mpx = mobileCamPos?.[0]
  const mpy = mobileCamPos?.[1]
  const mpz = mobileCamPos?.[2]
  const mtx = mobileCamTarget?.[0]
  const mty = mobileCamTarget?.[1]
  const mtz = mobileCamTarget?.[2]

  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height)
    const usePortraitPreset = aspect < 0.92 && mpx !== undefined && mtx !== undefined

    let basePx = usePortraitPreset ? mpx : px
    let basePy = usePortraitPreset ? mpy : py
    let basePz = usePortraitPreset ? mpz : pz
    let baseTx = usePortraitPreset ? mtx : tx
    let baseTy = usePortraitPreset ? mty : ty
    let baseTz = usePortraitPreset ? mtz : tz
    let responsiveFov = usePortraitPreset && mobileFov ? mobileFov : fov
    let pullback = 1

    if (!usePortraitPreset && aspect < 1.25) {
      const narrowFactor = THREE.MathUtils.clamp((1.25 - aspect) / 0.8, 0, 1)
      // Cap FOV at 62 deg to avoid fisheye distortion in narrow interior POVs
      responsiveFov = Math.min(62, fov + Math.round(narrowFactor * 14))

      const dist = Math.hypot(basePx - baseTx, basePy - baseTy, basePz - baseTz)
      // Pull camera back only on exterior wide views so interior POVs never clip behind walls
      if (dist > 4.2) {
        pullback = 1 + narrowFactor * 0.24
      }
    }

    desiredPos.current.set(
      baseTx + (basePx - baseTx) * pullback,
      baseTy + (basePy - baseTy) * pullback,
      baseTz + (basePz - baseTz) * pullback
    )
    desiredTarget.current.set(baseTx, baseTy, baseTz)
    desiredFov.current = responsiveFov

    const stepKey = `${basePx}|${basePy}|${basePz}|${baseTx}|${baseTy}|${baseTz}|${responsiveFov}|${cameraResetSeq}`
    if (prevStepKeyRef.current !== stepKey) {
      prevStepKeyRef.current = stepKey
      userDragging.current = false
      settledRef.current = false
    }
  }, [px, py, pz, tx, ty, tz, fov, mpx, mpy, mpz, mtx, mty, mtz, mobileFov, cameraResetSeq, size.width, size.height])

  useEffect(() => {
    const ctrl = controlsRef.current
    if (!ctrl) return
    const onStart = () => {
      userDragging.current = true
    }
    ctrl.addEventListener('start', onStart)
    return () => ctrl.removeEventListener('start', onStart)
  }, [controlsRef, interactive])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const step = 1 - Math.exp(-4.6 * dt)
    if (interactive && userDragging.current) {
      return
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

    if (!settledRef.current) {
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

function HingedWindows({ isOpen, tex, isMobile = false, castDetailShadow = true }) {
  const leftLeaf = useRef()
  const rightLeaf = useRef()

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const target = isOpen ? 1.28 : 0
    const step = 1 - Math.exp(-5 * dt)
    if (leftLeaf.current) {
      leftLeaf.current.rotation.y = THREE.MathUtils.lerp(leftLeaf.current.rotation.y, -target, step)
    }
    if (rightLeaf.current) {
      rightLeaf.current.rotation.y = THREE.MathUtils.lerp(rightLeaf.current.rotation.y, target, step)
    }
  })

  const renderLeaf = (sideSign) => (
    <group position={[sideSign * 0.28, 0, 0]}>
      {/* Outer stiles & rails (real hollow wooden window sash) */}
      <mesh position={[0, 0.45, 0]} castShadow={castDetailShadow}>
        <boxGeometry args={[0.56, 0.08, 0.055]} />
        <meshStandardMaterial map={tex.woodLight} roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.45, 0]} castShadow={castDetailShadow}>
        <boxGeometry args={[0.56, 0.08, 0.055]} />
        <meshStandardMaterial map={tex.woodLight} roughness={0.5} />
      </mesh>
      <mesh position={[-0.24, 0, 0]} castShadow={castDetailShadow}>
        <boxGeometry args={[0.08, 0.84, 0.055]} />
        <meshStandardMaterial map={tex.woodLight} roughness={0.5} />
      </mesh>
      <mesh position={[0.24, 0, 0]} castShadow={castDetailShadow}>
        <boxGeometry args={[0.08, 0.84, 0.055]} />
        <meshStandardMaterial map={tex.woodLight} roughness={0.5} />
      </mesh>
      {/* Horizontal mullion bar */}
      <mesh position={[0, 0.04, 0]}>
        <boxGeometry args={[0.42, 0.035, 0.04]} />
        <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
      </mesh>
      {/* Glass Pane: avoid expensive full-scene transmission pass on mobile GPUs */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.42, 0.82, 0.015]} />
        {isMobile ? (
          <meshStandardMaterial
            color={isOpen ? '#BAE6FD' : '#475569'}
            roughness={0.14}
            metalness={0.18}
            transparent
            opacity={0.44}
          />
        ) : (
          <meshPhysicalMaterial
            color={isOpen ? '#BAE6FD' : '#475569'}
            roughness={0.08}
            metalness={0.05}
            transmission={0.35}
            transparent
            opacity={0.48}
          />
        )}
      </mesh>
      {/* Brass Window Latch Handle */}
      <mesh position={[sideSign * 0.2, -0.05, 0.045]}>
        <cylinderGeometry args={[0.016, 0.016, 0.1, 8]} />
        <meshStandardMaterial color="#D97706" metalness={0.85} roughness={0.25} />
      </mesh>
    </group>
  )

  return (
    <group position={[-2.48, 1.35, 0.45]} rotation={[0, Math.PI / 2, 0]}>
      {/* Main Teak Frame + Recessed Sill */}
      <mesh position={[0, 0.56, 0]} castShadow>
        <boxGeometry args={[1.42, 0.1, 0.18]} />
        <meshStandardMaterial map={tex.woodDark} roughness={0.55} />
      </mesh>
      <mesh position={[0, -0.57, 0.02]} castShadow>
        <boxGeometry args={[1.5, 0.09, 0.24]} />
        <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
      </mesh>
      <mesh position={[-0.65, 0, 0]} castShadow>
        <boxGeometry args={[0.1, 1.06, 0.18]} />
        <meshStandardMaterial map={tex.woodDark} roughness={0.55} />
      </mesh>
      <mesh position={[0.65, 0, 0]} castShadow>
        <boxGeometry args={[0.1, 1.06, 0.18]} />
        <meshStandardMaterial map={tex.woodDark} roughness={0.55} />
      </mesh>

      {/* Real Slotted Wooden Ventilation Roster (Bovenlicht) above window */}
      <group position={[0, 0.78, 0]}>
        <mesh position={[0, 0.11, 0]}>
          <boxGeometry args={[1.4, 0.05, 0.16]} />
          <meshStandardMaterial map={tex.woodDark} roughness={0.55} />
        </mesh>
        {[-0.5, -0.3, -0.1, 0.1, 0.3, 0.5].map((rx, idx) => (
          <mesh key={idx} position={[rx, 0, 0]} rotation={[0.45, 0, 0]}>
            <boxGeometry args={[0.14, 0.16, 0.03]} />
            <meshStandardMaterial
              color={isOpen ? '#5EEAD4' : '#64748B'}
              emissive={isOpen ? '#0D9488' : '#000000'}
              emissiveIntensity={isOpen ? 0.3 : 0}
              roughness={0.5}
            />
          </mesh>
        ))}
      </group>

      {/* Left hinged leaf */}
      <group ref={leftLeaf} position={[-0.58, 0, 0.04]}>
        {renderLeaf(1)}
      </group>

      {/* Right hinged leaf */}
      <group ref={rightLeaf} position={[0.58, 0, 0.04]}>
        {renderLeaf(-1)}
      </group>
    </group>
  )
}

function PleatedCurtainPanel({ tex, color, isMobile = false, castDetailShadow = true }) {
  // 4 soft cylindrical fabric pleats for realistic cloth depth
  return (
    <group>
      {[-0.24, -0.08, 0.08, 0.24].map((x, idx) => (
        <mesh key={idx} position={[x, 0, idx % 2 === 0 ? 0.02 : -0.015]} castShadow={castDetailShadow}>
          <cylinderGeometry args={[0.095, 0.105, 1.32, isMobile ? 8 : 12]} />
          <meshStandardMaterial
            color={color}
            bumpMap={isMobile ? null : tex.fabricWeave}
            bumpScale={0.015}
            roughness={0.85}
          />
        </mesh>
      ))}
    </group>
  )
}

function SunlightCurtain({ isOpen, tex, isMobile = false, castDetailShadow = true }) {
  const leftCurtain = useRef()
  const rightCurtain = useRef()
  const beamRef = useRef()

  useFrame(({ clock }, delta) => {
    const step = 1 - Math.exp(-5 * delta)
    if (leftCurtain.current) {
      leftCurtain.current.position.x = THREE.MathUtils.lerp(leftCurtain.current.position.x, isOpen ? -0.74 : -0.36, step)
      leftCurtain.current.scale.x = THREE.MathUtils.lerp(leftCurtain.current.scale.x, isOpen ? 0.36 : 1.05, step)
    }
    if (rightCurtain.current) {
      rightCurtain.current.position.x = THREE.MathUtils.lerp(rightCurtain.current.position.x, isOpen ? 0.74 : 0.36, step)
      rightCurtain.current.scale.x = THREE.MathUtils.lerp(rightCurtain.current.scale.x, isOpen ? 0.36 : 1.05, step)
    }
    if (beamRef.current) {
      const targetOp = isOpen ? 0.22 + Math.sin(clock.elapsedTime * 2) * 0.035 : 0
      beamRef.current.material.opacity = THREE.MathUtils.lerp(beamRef.current.material.opacity, targetOp, step)
    }
  })

  return (
    <group position={[-0.35, 1.55, -1.92]}>
      {/* Wooden Frame around sunlit back window */}
      <mesh position={[0, 0.59, 0.03]}>
        <boxGeometry args={[1.64, 0.08, 0.14]} />
        <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.59, 0.04]}>
        <boxGeometry args={[1.68, 0.08, 0.18]} />
        <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
      </mesh>
      <mesh position={[-0.78, 0, 0.03]}>
        <boxGeometry args={[0.08, 1.15, 0.14]} />
        <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
      </mesh>
      <mesh position={[0.78, 0, 0.03]}>
        <boxGeometry args={[0.08, 1.15, 0.14]} />
        <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
      </mesh>
      {/* Window Mullion Cross */}
      <mesh position={[0, 0, 0.02]}>
        <boxGeometry args={[0.04, 1.12, 0.05]} />
        <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.05, 0.02]}>
        <boxGeometry args={[1.5, 0.04, 0.05]} />
        <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
      </mesh>

      {/* Glass backing */}
      <mesh>
        <boxGeometry args={[1.5, 1.12, 0.02]} />
        <meshStandardMaterial
          color={isOpen ? '#FED7AA' : '#1E293B'}
          emissive={isOpen ? '#FB923C' : '#000000'}
          emissiveIntensity={isOpen ? 0.78 : 0}
          roughness={0.15}
        />
      </mesh>

      {/* Brass Curtain Rod + Finials */}
      <mesh position={[0, 0.72, 0.14]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.024, 0.024, 1.98, 12]} />
        <meshStandardMaterial color="#B45309" metalness={0.75} roughness={0.28} />
      </mesh>
      <mesh position={[-1.0, 0.72, 0.14]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color="#D97706" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[1.0, 0.72, 0.14]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color="#D97706" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Left & Right Pleated Curtains */}
      <group ref={leftCurtain} position={[-0.36, 0.02, 0.15]}>
        <PleatedCurtainPanel tex={tex} color="#0F766E" isMobile={isMobile} castDetailShadow={castDetailShadow} />
      </group>
      <group ref={rightCurtain} position={[0.36, 0.02, 0.15]}>
        <PleatedCurtainPanel tex={tex} color="#0F766E" isMobile={isMobile} castDetailShadow={castDetailShadow} />
      </group>

      {/* Soft Volumetric Golden Late-Afternoon Sunbeam */}
      <mesh ref={beamRef} position={[0, -0.58, 1.38]} rotation={[-0.95, 0, 0]}>
        <coneGeometry args={[1.55, 3.35, 28, 1, true]} />
        <meshBasicMaterial
          color="#FDBA74"
          transparent
          opacity={0}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

function AirflowParticles({ active, isMobile = false }) {
  const meshRef = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const count = isMobile ? 14 : 20
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        offset: (i / count) * 4.7,
        y: 0.72 + (i % 5) * 0.24,
        z: -0.25 + ((i * 7) % 10) * 0.17,
        speed: 0.95 + (i % 4) * 0.2,
      })),
    [count]
  )

  useFrame(({ clock }) => {
    const inst = meshRef.current
    if (!inst) return
    const t = clock.elapsedTime
    for (let i = 0; i < seeds.length; i++) {
      const s = seeds[i]
      if (active) {
        const progress = (t * s.speed + s.offset) % 4.7
        dummy.position.set(
          -2.45 + progress,
          s.y + Math.sin(t * 3 + i) * 0.08,
          s.z + Math.cos(t * 2 + i) * 0.07
        )
        dummy.scale.set(2.1, 0.28, 0.28)
      } else {
        dummy.position.set(
          -1.5 + Math.sin(t * 0.35 + i) * 1.1,
          0.78 + (i % 4) * 0.28 + Math.cos(t * 0.5 + i) * 0.07,
          -0.3 + ((i * 5) % 8) * 0.22
        )
        dummy.scale.setScalar(0.5)
      }
      dummy.rotation.set(0, 0, 0)
      dummy.updateMatrix()
      inst.setMatrixAt(i, dummy.matrix)
    }
    inst.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]} frustumCulled={false}>
      <sphereGeometry args={[0.068, isMobile ? 8 : 12, isMobile ? 8 : 12]} />
      <meshStandardMaterial
        color={active ? '#5EEAD4' : '#94A3B8'}
        emissive={active ? '#2DD4BF' : '#334155'}
        emissiveIntensity={active ? 0.65 : 0.2}
        transparent
        opacity={active ? 0.72 : 0.38}
      />
    </instancedMesh>
  )
}

function GermParticles({ killed }) {
  const meshRef = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const scalesRef = useRef([1, 1, 1, 1, 1, 1])
  const positions = useMemo(
    () => [
      [-1.3, 0.75, -1.2],
      [-0.4, 1.15, -1.0],
      [0.3, 0.65, -1.3],
      [-0.9, 1.45, -0.5],
      [0.1, 1.32, -0.4],
      [-1.5, 0.95, -0.7],
    ],
    []
  )

  useFrame(({ clock }, delta) => {
    const inst = meshRef.current
    if (!inst) return
    if (killed && scalesRef.current[0] <= 0.004) {
      inst.visible = false
      return
    }
    inst.visible = true
    const t = clock.elapsedTime
    const step = 1 - Math.exp(-4 * Math.min(delta, 0.05))
    for (let i = 0; i < positions.length; i++) {
      const targetScale = killed ? 0.001 : 1 + Math.sin(t * 3 + i) * 0.14
      const curr = THREE.MathUtils.lerp(scalesRef.current[i], targetScale, step)
      scalesRef.current[i] = curr
      dummy.position.set(
        positions[i][0],
        positions[i][1] + Math.sin(t * 1.6 + i) * 0.07,
        positions[i][2]
      )
      dummy.rotation.set(0, t * 0.8 + i, 0)
      dummy.scale.setScalar(curr)
      dummy.updateMatrix()
      inst.setMatrixAt(i, dummy.matrix)
    }
    inst.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[null, null, positions.length]} frustumCulled={false}>
      <icosahedronGeometry args={[0.088, 1]} />
      <meshStandardMaterial color="#84CC16" emissive="#4D7C0F" emissiveIntensity={0.65} roughness={0.35} />
    </instancedMesh>
  )
}

function SemiRealisticPerson({
  position,
  rotation = [0, 0, 0],
  shirtColor = '#0F766E',
  pantsColor = '#334155',
  skinColor = '#F3BA8B',
  hairColor = '#1E1B18',
  hasMask = false,
  coughArm = false,
  tex,
  isMobile = false,
  castDetailShadow = true,
}) {
  const seg = isMobile ? 10 : 16
  const headSeg = isMobile ? 12 : 20
  return (
    <group position={position} rotation={rotation}>
      {/* Legs & Shoes */}
      <mesh position={[-0.08, 0.18, 0]} castShadow={castDetailShadow}>
        <capsuleGeometry args={[0.055, 0.24, 4, isMobile ? 8 : 12]} />
        <meshStandardMaterial color={pantsColor} roughness={0.85} />
      </mesh>
      <mesh position={[0.08, 0.18, 0]} castShadow={castDetailShadow}>
        <capsuleGeometry args={[0.055, 0.24, 4, isMobile ? 8 : 12]} />
        <meshStandardMaterial color={pantsColor} roughness={0.85} />
      </mesh>
      <RoundedBox args={[0.1, 0.06, 0.16]} radius={0.02} position={[-0.08, 0.03, 0.03]} castShadow={castDetailShadow}>
        <meshStandardMaterial color="#1E293B" roughness={0.6} />
      </RoundedBox>
      <RoundedBox args={[0.1, 0.06, 0.16]} radius={0.02} position={[0.08, 0.03, 0.03]} castShadow={castDetailShadow}>
        <meshStandardMaterial color="#1E293B" roughness={0.6} />
      </RoundedBox>

      {/* Tapered Shirt Torso with Fabric Texture */}
      <mesh position={[0, 0.54, 0]} castShadow={castDetailShadow}>
        <cylinderGeometry args={[0.145, 0.17, 0.42, seg]} />
        <meshStandardMaterial
          color={shirtColor}
          bumpMap={isMobile ? null : tex?.fabricWeave}
          bumpScale={0.01}
          roughness={0.8}
        />
      </mesh>
      {/* Rounded Shoulders */}
      <mesh position={[-0.14, 0.71, 0]} castShadow={castDetailShadow}>
        <sphereGeometry args={[0.068, isMobile ? 8 : 12, isMobile ? 8 : 12]} />
        <meshStandardMaterial color={shirtColor} roughness={0.8} />
      </mesh>
      <mesh position={[0.14, 0.71, 0]} castShadow={castDetailShadow}>
        <sphereGeometry args={[0.068, isMobile ? 8 : 12, isMobile ? 8 : 12]} />
        <meshStandardMaterial color={shirtColor} roughness={0.8} />
      </mesh>
      {/* Subtle Shirt Collar */}
      <mesh position={[0, 0.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.068, 0.022, 6, seg]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.7} />
      </mesh>

      {/* Left Arm (Relaxed) */}
      <group position={[-0.18, 0.68, 0]} rotation={[0.15, 0, 0.16]}>
        <mesh position={[0, -0.14, 0]} castShadow={castDetailShadow}>
          <capsuleGeometry args={[0.044, 0.22, 4, isMobile ? 8 : 10]} />
          <meshStandardMaterial color={shirtColor} roughness={0.8} />
        </mesh>
        <mesh position={[0, -0.29, 0.02]}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshStandardMaterial color={skinColor} roughness={0.65} />
        </mesh>
      </group>

      {/* Right Arm (Raised to elbow-cover mouth when coughArm active) */}
      {coughArm ? (
        <group position={[0.17, 0.7, 0.04]} rotation={[0.85, -0.55, 0.85]}>
          <mesh position={[0, -0.11, 0.08]} castShadow={castDetailShadow}>
            <capsuleGeometry args={[0.044, 0.24, 4, isMobile ? 8 : 10]} />
            <meshStandardMaterial color={shirtColor} roughness={0.8} />
          </mesh>
          <mesh position={[0, -0.24, 0.1]}>
            <sphereGeometry args={[0.044, 8, 8]} />
            <meshStandardMaterial color={skinColor} roughness={0.65} />
          </mesh>
        </group>
      ) : (
        <group position={[0.18, 0.68, 0]} rotation={[0.15, 0, -0.16]}>
          <mesh position={[0, -0.14, 0]} castShadow={castDetailShadow}>
            <capsuleGeometry args={[0.044, 0.22, 4, isMobile ? 8 : 10]} />
            <meshStandardMaterial color={shirtColor} roughness={0.8} />
          </mesh>
          <mesh position={[0, -0.29, 0.02]}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshStandardMaterial color={skinColor} roughness={0.65} />
          </mesh>
        </group>
      )}

      {/* Neck */}
      <mesh position={[0, 0.79, 0]} castShadow={castDetailShadow}>
        <cylinderGeometry args={[0.052, 0.06, 0.09, isMobile ? 8 : 12]} />
        <meshStandardMaterial color={skinColor} roughness={0.6} />
      </mesh>

      {/* Sculpted Head + Ears + Hair + Expressive Face */}
      <group position={[0, 0.94, 0]}>
        <mesh castShadow={castDetailShadow}>
          <sphereGeometry args={[0.145, headSeg, headSeg]} />
          <meshStandardMaterial color={skinColor} roughness={0.58} />
        </mesh>
        {/* Ears */}
        <mesh position={[-0.14, -0.01, -0.01]}>
          <sphereGeometry args={[0.032, 8, 8]} />
          <meshStandardMaterial color={skinColor} roughness={0.6} />
        </mesh>
        <mesh position={[0.14, -0.01, -0.01]}>
          <sphereGeometry args={[0.032, 8, 8]} />
          <meshStandardMaterial color={skinColor} roughness={0.6} />
        </mesh>
        {/* Sculpted Hair Crown + Side Hair */}
        <mesh position={[0, 0.04, -0.02]} castShadow={castDetailShadow}>
          <sphereGeometry args={[0.152, headSeg, isMobile ? 10 : 16, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
          <meshStandardMaterial color={hairColor} roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.01, -0.08]}>
          <sphereGeometry args={[0.125, isMobile ? 10 : 14, isMobile ? 10 : 14]} />
          <meshStandardMaterial color={hairColor} roughness={0.78} />
        </mesh>
        {/* Expressive Eyes with tiny white specular catchlight */}
        <mesh position={[-0.048, 0.01, 0.128]}>
          <sphereGeometry args={[0.017, 8, 8]} />
          <meshStandardMaterial color="#0F172A" roughness={0.2} />
        </mesh>
        <mesh position={[0.048, 0.01, 0.128]}>
          <sphereGeometry args={[0.017, 8, 8]} />
          <meshStandardMaterial color="#0F172A" roughness={0.2} />
        </mesh>
        <mesh position={[-0.043, 0.015, 0.142]}>
          <sphereGeometry args={[0.005, 6, 6]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[0.053, 0.015, 0.142]}>
          <sphereGeometry args={[0.005, 6, 6]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
        {/* Subtle Nose */}
        <mesh position={[0, -0.015, 0.142]}>
          <sphereGeometry args={[0.016, 8, 8]} />
          <meshStandardMaterial color="#E5A272" roughness={0.6} />
        </mesh>

        {/* Pleated Medical Mask OR Gentle Warm Smile */}
        {hasMask ? (
          <group position={[0, -0.045, 0.12]}>
            <RoundedBox args={[0.17, 0.095, 0.045]} radius={0.018}>
              <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.2} roughness={0.6} />
            </RoundedBox>
            {/* Nose wire strip */}
            <mesh position={[0, 0.04, 0.022]}>
              <boxGeometry args={[0.14, 0.012, 0.01]} />
              <meshStandardMaterial color="#E0F2FE" />
            </mesh>
            {/* White Ear Loops */}
            <mesh position={[-0.09, 0.01, -0.06]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.042, 0.006, 6, 10]} />
              <meshStandardMaterial color="#F8FAFC" />
            </mesh>
            <mesh position={[0.09, 0.01, -0.06]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.042, 0.006, 6, 10]} />
              <meshStandardMaterial color="#F8FAFC" />
            </mesh>
          </group>
        ) : (
          <mesh position={[0, -0.055, 0.128]} rotation={[0.15, 0, Math.PI]}>
            <torusGeometry args={[0.028, 0.007, 6, 10, Math.PI]} />
            <meshStandardMaterial color="#9A3412" roughness={0.6} />
          </mesh>
        )}
      </group>
    </group>
  )
}

function DropletSimulation({ isSafe, isMobile = false }) {
  const meshRef = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const seeds = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        phase: i / 12,
        spreadY: ((i % 3) - 1) * 0.13,
        spreadZ: ((i % 4) - 1.5) * 0.09,
      })),
    []
  )

  useFrame(({ clock }) => {
    const inst = meshRef.current
    if (!inst) return
    if (isSafe) {
      inst.visible = false
      return
    }
    inst.visible = true
    const t = clock.elapsedTime
    for (let i = 0; i < seeds.length; i++) {
      const p = (t * 0.85 + seeds[i].phase) % 1
      dummy.position.set(
        -1.35 + p * 0.88,
        0.99 + seeds[i].spreadY * p - p * p * 0.18,
        0.95 + seeds[i].spreadZ * p
      )
      dummy.scale.setScalar((1 - p) * 0.9 + 0.2)
      dummy.rotation.set(0, 0, 0)
      dummy.updateMatrix()
      inst.setMatrixAt(i, dummy.matrix)
    }
    inst.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[null, null, seeds.length]} visible={!isSafe} frustumCulled={false}>
      <sphereGeometry args={[0.042, isMobile ? 7 : 10, isMobile ? 7 : 10]} />
      <meshStandardMaterial color="#FB923C" emissive="#EA580C" emissiveIntensity={1.0} roughness={0.2} />
    </instancedMesh>
  )
}

function SmokePuffs({ isClean, isMobile = false }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    if (isClean) {
      ref.current.visible = false
      return
    }
    ref.current.visible = true
    const t = clock.elapsedTime
    ref.current.children.forEach((m, i) => {
      const p = (t * 0.45 + i * 0.2) % 1
      m.position.set(2.26 + Math.sin(t * 2 + i) * 0.07, 0.72 + p * 1.12, -0.48 + Math.cos(t + i) * 0.06)
      m.scale.setScalar(0.5 + p * 1.1)
      m.material.opacity = (1 - p) * 0.58
    })
  })

  return (
    <group ref={ref} visible={!isClean}>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.095, isMobile ? 8 : 12, isMobile ? 8 : 12]} />
          <meshStandardMaterial color="#94A3B8" transparent opacity={0.5} roughness={1} />
        </mesh>
      ))}
    </group>
  )
}

function EmpathyEmblem({ visible }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.visible = visible
    if (visible) {
      ref.current.position.y = 1.52 + Math.sin(clock.elapsedTime * 2.4) * 0.06
      ref.current.rotation.y = clock.elapsedTime * 0.85
    }
  })
  return (
    <group ref={ref} position={[1.28, 1.52, 0.85]}>
      <mesh>
        <octahedronGeometry args={[0.14, 1]} />
        <meshStandardMaterial color="#F5B94E" emissive="#EA580C" emissiveIntensity={0.85} metalness={0.35} roughness={0.2} />
      </mesh>
    </group>
  )
}

function PottedPlant({ position, castDetailShadow = true, isMobile = false }) {
  const seg = isMobile ? 10 : 16
  return (
    <group position={position}>
      {/* Rimmed Terracotta Pot + Rich Soil */}
      <mesh position={[0, 0.15, 0]} castShadow={castDetailShadow}>
        <cylinderGeometry args={[0.17, 0.12, 0.3, seg]} />
        <meshStandardMaterial color="#B54D28" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.29, 0]} castShadow={castDetailShadow}>
        <cylinderGeometry args={[0.19, 0.18, 0.05, seg]} />
        <meshStandardMaterial color="#C95A31" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.155, 0.155, 0.02, seg]} />
        <meshStandardMaterial color="#451A03" roughness={0.95} />
      </mesh>
      {/* Layered Leaf Clusters */}
      <mesh position={[0, 0.44, 0]} castShadow={castDetailShadow}>
        <dodecahedronGeometry args={[0.21, isMobile ? 0 : 1]} />
        <meshStandardMaterial color="#15803D" roughness={0.7} />
      </mesh>
      <mesh position={[0.11, 0.52, 0.07]} castShadow={castDetailShadow}>
        <dodecahedronGeometry args={[0.14, isMobile ? 0 : 1]} />
        <meshStandardMaterial color="#22C55E" roughness={0.68} />
      </mesh>
      <mesh position={[-0.1, 0.49, -0.06]} castShadow={castDetailShadow}>
        <dodecahedronGeometry args={[0.13, isMobile ? 0 : 1]} />
        <meshStandardMaterial color="#16A34A" roughness={0.7} />
      </mesh>
    </group>
  )
}

function CeramicMug({ position, color = '#FEF3C7', castDetailShadow = true, isMobile = false }) {
  const seg = isMobile ? 10 : 16
  return (
    <group position={position}>
      <mesh castShadow={castDetailShadow}>
        <cylinderGeometry args={[0.044, 0.038, 0.09, seg]} />
        <meshStandardMaterial color={color} roughness={0.25} metalness={0.05} />
      </mesh>
      {/* Coffee/Tea surface */}
      <mesh position={[0, 0.038, 0]}>
        <cylinderGeometry args={[0.038, 0.038, 0.01, seg]} />
        <meshStandardMaterial color="#78350F" roughness={0.2} />
      </mesh>
      {/* Mug handle */}
      <mesh position={[0.045, 0, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.025, 0.008, 6, isMobile ? 10 : 14, Math.PI]} />
        <meshStandardMaterial color={color} roughness={0.25} />
      </mesh>
    </group>
  )
}

function TwilightSkyDome() {
  const skyTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 16
    canvas.height = 256
    const ctx = canvas.getContext('2d')
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 0, 256)
      grad.addColorStop(0.0, '#131632')
      grad.addColorStop(0.2, '#242350')
      grad.addColorStop(0.35, '#583F6E')
      grad.addColorStop(0.44, '#B25C68')
      grad.addColorStop(0.5, '#E88454')
      grad.addColorStop(0.56, '#463759')
      grad.addColorStop(0.68, '#22243F')
      grad.addColorStop(1.0, '#141729')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, 16, 256)
    }
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    return texture
  }, [])

  useEffect(() => () => skyTexture.dispose(), [skyTexture])

  return (
    <mesh scale={[-1, 1, 1]}>
      <sphereGeometry args={[42, 32, 24]} />
      <meshBasicMaterial map={skyTexture} side={THREE.BackSide} depthWrite={false} fog={false} />
    </mesh>
  )
}

function AtmosphericHouseScene({
  lang = 'id',
  fixedMap,
  interactive,
  selectedTooltip,
  onSelectTooltip,
  onNarrateTooltip,
  isMobile = false,
}) {
  const ui = getUiCopy(lang).tour
  const roomTooltips = getRoomTooltips(lang)
  const tex = useMemo(() => createProceduralTextures({ isMobile }), [isMobile])
  useEffect(() => () => disposeProceduralTextures(tex), [tex])

  const castDetailShadow = !isMobile
  const fixedCount = Object.values(fixedMap).filter(Boolean).length
  const healthRatio = fixedCount / 5

  const ambientInt = 0.28 + healthRatio * 0.26 + (fixedMap[2] ? 0.14 : 0)
  const keyInt = 0.72 + (fixedMap[2] ? 1.25 : 0.25) + healthRatio * 0.3

  return (
    <>
      <color attach="background" args={['#1D203B']} />
      <fog attach="fog" args={['#2B2744', 15, 36]} />
      <TwilightSkyDome />
      <Stars
        radius={28}
        depth={14}
        count={isMobile ? 80 : 220}
        factor={1.4}
        saturation={0.25}
        fade
        speed={isMobile ? 0.1 : 0.2}
      />

      {/* Low Golden-Hour Sunset Glow along Western Dusk Horizon */}
      <group position={[-3.2, 2.35, -12.5]}>
        <mesh>
          <sphereGeometry args={[0.92, 24, 24]} />
          <meshBasicMaterial color="#FDBA74" fog={false} />
        </mesh>
        <mesh position={[0, -0.15, -0.3]}>
          <circleGeometry args={[4.4, 36]} />
          <meshBasicMaterial color="#FB923C" transparent opacity={0.22} depthWrite={false} fog={false} />
        </mesh>
        <mesh position={[0, -0.25, -0.5]}>
          <circleGeometry args={[7.8, 36]} />
          <meshBasicMaterial color="#F97316" transparent opacity={0.1} depthWrite={false} fog={false} />
        </mesh>
      </group>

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

      <hemisphereLight args={['#93A5DF', '#47302A', 0.48]} />
      <ambientLight intensity={ambientInt} color={fixedMap[2] ? '#FFEAD5' : '#94A3B8'} />
      <directionalLight
        position={[-6.5, 4.4, -3.5]}
        intensity={keyInt}
        color={fixedMap[2] ? '#FDBA74' : '#A5B4FC'}
        castShadow
        shadow-mapSize-width={isMobile ? 512 : 1024}
        shadow-mapSize-height={isMobile ? 512 : 1024}
        shadow-bias={-0.0005}
      />

      {/* Soft Front Twilight Sky Fill so Porch & Facade stay legible against Sunset */}
      <directionalLight position={[4.5, 5.2, 6.5]} intensity={0.42} color="#C7D2FE" />

      {/* Warm Late-Afternoon Sunlight Pool just behind Back Window (Step 3 active) */}
      {fixedMap[2] && !interactive && (
        <group position={[-0.35, 1.65, -3.55]}>
          <mesh>
            <sphereGeometry args={[0.52, 20, 20]} />
            <meshBasicMaterial color="#FDBA74" />
          </mesh>
          <mesh position={[0, -0.2, -0.4]}>
            <circleGeometry args={[3.2, 32]} />
            <meshBasicMaterial color="#FB923C" transparent opacity={0.22} />
          </mesh>
        </group>
      )}

      {/* Warm Practical Interior Dusk Lights + Porch Evening Lantern */}
      <pointLight position={[0, 3.6, 1.2]} intensity={fixedMap[2] ? 1.85 : 1.05} distance={10} color="#FDBA74" />
      <pointLight position={[-0.7, 2.05, 2.55]} intensity={1.35} distance={5.2} color="#FCD34D" />
      {fixedMap[5] && (
        <pointLight position={[2.06, 1.52, 0.72]} intensity={2.4} distance={5.2} color="#FDE68A" />
      )}

      {/* Outdoor Tree & Twilight Breeze Backdrop outside Left Window */}
      <pointLight
        position={[-4.2, 2.3, 0.45]}
        intensity={fixedMap[1] ? 2.6 : 0.45}
        distance={8}
        color="#93C5FD"
      />
      <group position={[-3.95, -0.02, 0.28]}>
        {/* Sculpted Branching Tree Trunk */}
        <mesh position={[0, 0.65, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.16, 1.35, 12]} />
          <meshStandardMaterial map={tex.woodDark} roughness={0.85} />
        </mesh>
        <mesh position={[0.16, 1.12, 0.18]} rotation={[0.4, 0, -0.45]} castShadow>
          <cylinderGeometry args={[0.04, 0.07, 0.55, 8]} />
          <meshStandardMaterial map={tex.woodDark} roughness={0.85} />
        </mesh>
        {/* Layered Semi-Realistic Foliage Clusters */}
        <mesh position={[0, 1.58, 0]} castShadow>
          <dodecahedronGeometry args={[0.68, 2]} />
          <meshStandardMaterial
            color={fixedMap[1] ? '#22C55E' : '#14532D'}
            emissive={fixedMap[1] ? '#15803D' : '#000000'}
            emissiveIntensity={fixedMap[1] ? 0.2 : 0}
            roughness={0.78}
          />
        </mesh>
        <mesh position={[0.38, 1.32, 0.42]} castShadow>
          <dodecahedronGeometry args={[0.44, 2]} />
          <meshStandardMaterial color={fixedMap[1] ? '#4ADE80' : '#166534'} roughness={0.75} />
        </mesh>
        <mesh position={[-0.36, 1.4, -0.25]} castShadow>
          <dodecahedronGeometry args={[0.48, 2]} />
          <meshStandardMaterial color={fixedMap[1] ? '#16A34A' : '#14532D'} roughness={0.78} />
        </mesh>
        {fixedMap[1] && !interactive && (
          <mesh position={[-1.4, 1.6, 0.1]} rotation={[0, Math.PI / 2, 0]}>
            <circleGeometry args={[3.1, 32]} />
            <meshBasicMaterial color="#7DD3FC" transparent opacity={0.18} />
          </mesh>
        )}
      </group>

      {/* Twilight Stage Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.35, 0]} receiveShadow>
        <circleGeometry args={[14, 48]} />
        <meshStandardMaterial color="#1E213A" roughness={0.92} />
      </mesh>

      <group position={[0, 0, 0]}>
        {/* Soft Grounded Contact Shadows inside House Floor (Desktop only to avoid 60fps multi-pass blur on mobile GPUs) */}
        {!isMobile && (
          <ContactShadows
            position={[0, 0.175, -0.05]}
            opacity={0.45}
            scale={6.5}
            blur={1.8}
            far={2.2}
            resolution={256}
            color="#0F172A"
          />
        )}

        {/* Textured Natural Grass Platform */}
        <RoundedBox args={[6.8, 0.32, 5.8]} radius={0.14} position={[0, -0.18, 0.2]} receiveShadow>
          <meshStandardMaterial
            map={tex.grassTex}
            color={healthRatio > 0.35 ? '#86EFAC' : '#4B7F66'}
            roughness={0.9}
          />
        </RoundedBox>

        {/* Stone Foundation + Glossy Ceramic Tiled Interior Floor */}
        <mesh position={[0, 0.06, -0.05]} receiveShadow>
          <boxGeometry args={[5.14, 0.16, 4.14]} />
          <meshStandardMaterial color="#94A3B8" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.15, -0.05]} receiveShadow>
          <boxGeometry args={[4.94, 0.04, 3.94]} />
          <meshStandardMaterial
            map={tex.ceramicTile}
            color={fixedMap[2] ? '#FFFBEB' : '#CBD5E1'}
            roughness={0.32}
            metalness={0.04}
          />
        </mesh>

        {/* Porch Step with Stone Trim + Subtle Warm Twilight Porch Lantern */}
        <RoundedBox args={[2.35, 0.12, 0.68]} radius={0.02} position={[-0.7, 0.04, 2.28]} receiveShadow>
          <meshStandardMaterial color="#CBD5E1" roughness={0.75} />
        </RoundedBox>
        <group position={[-0.7, 2.22, 2.02]}>
          <mesh>
            <boxGeometry args={[0.26, 0.05, 0.14]} />
            <meshStandardMaterial color="#1E293B" roughness={0.4} metalness={0.5} />
          </mesh>
          <mesh position={[0, -0.04, 0.02]}>
            <cylinderGeometry args={[0.06, 0.045, 0.05, 12]} />
            <meshStandardMaterial color="#FEF3C7" emissive="#F59E0B" emissiveIntensity={1.25} roughness={0.2} />
          </mesh>
        </group>
        <PottedPlant position={[-2.15, 0.0, 2.3]} castDetailShadow={castDetailShadow} isMobile={isMobile} />
        <PottedPlant position={[0.75, 0.0, 2.3]} castDetailShadow={castDetailShadow} isMobile={isMobile} />

        {/* Back Plaster Wall */}
        <mesh position={[-1.85, 1.35, -1.96]} castShadow receiveShadow>
          <boxGeometry args={[1.38, 2.4, 0.16]} />
          <meshStandardMaterial map={tex.wallPlaster} roughness={0.85} />
        </mesh>
        <mesh position={[1.45, 1.35, -1.96]} castShadow receiveShadow>
          <boxGeometry args={[2.16, 2.4, 0.16]} />
          <meshStandardMaterial map={tex.wallPlaster} roughness={0.85} />
        </mesh>
        <mesh position={[-0.35, 0.48, -1.96]} castShadow receiveShadow>
          <boxGeometry args={[1.64, 0.66, 0.16]} />
          <meshStandardMaterial map={tex.wallPlaster} roughness={0.85} />
        </mesh>
        <mesh position={[-0.35, 2.34, -1.96]} castShadow receiveShadow>
          <boxGeometry args={[1.64, 0.42, 0.16]} />
          <meshStandardMaterial map={tex.wallPlaster} roughness={0.85} />
        </mesh>

        {/* Left Plaster Wall */}
        <mesh position={[-2.48, 1.35, -1.12]} castShadow receiveShadow>
          <boxGeometry args={[0.16, 2.4, 1.72]} />
          <meshStandardMaterial map={tex.wallPlaster} color="#F7F1E3" roughness={0.85} />
        </mesh>
        <mesh position={[-2.48, 1.35, 1.54]} castShadow receiveShadow>
          <boxGeometry args={[0.16, 2.4, 0.88]} />
          <meshStandardMaterial map={tex.wallPlaster} color="#F7F1E3" roughness={0.85} />
        </mesh>
        <mesh position={[-2.48, 0.48, 0.45]} castShadow receiveShadow>
          <boxGeometry args={[0.16, 0.66, 1.44]} />
          <meshStandardMaterial map={tex.wallPlaster} color="#F7F1E3" roughness={0.85} />
        </mesh>
        <mesh position={[-2.48, 2.36, 0.45]} castShadow receiveShadow>
          <boxGeometry args={[0.16, 0.38, 1.44]} />
          <meshStandardMaterial map={tex.wallPlaster} color="#F7F1E3" roughness={0.85} />
        </mesh>

        {/* Framed Illustrated Health Poster on Back Wall */}
        <group position={[-1.78, 1.55, -1.86]}>
          <mesh castShadow>
            <boxGeometry args={[0.58, 0.74, 0.04]} />
            <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0, 0.024]}>
            <planeGeometry args={[0.48, 0.62]} />
            <meshStandardMaterial map={tex.healthPoster} roughness={0.4} />
          </mesh>
        </group>

        {/* Illustrated Wall Clock in Bedroom */}
        <group position={[1.45, 1.72, -1.86]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.21, 0.21, 0.045, 24]} />
            <meshStandardMaterial map={tex.woodDark} roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, 0.025]}>
            <circleGeometry args={[0.18, 24]} />
            <meshStandardMaterial map={tex.clockFace} roughness={0.35} />
          </mesh>
        </group>

        {/* Teak Baseboards */}
        <mesh position={[0, 0.22, -1.87]}>
          <boxGeometry args={[4.94, 0.1, 0.035]} />
          <meshStandardMaterial map={tex.woodDark} roughness={0.55} />
        </mesh>
        <mesh position={[-2.39, 0.22, -0.05]}>
          <boxGeometry args={[0.035, 0.1, 3.88]} />
          <meshStandardMaterial map={tex.woodDark} roughness={0.55} />
        </mesh>

        {/* Interior Partition Walls with Plaster + Top Wood Trim */}
        <mesh position={[0.25, 0.95, -0.78]} castShadow receiveShadow>
          <boxGeometry args={[0.12, 1.6, 2.2]} />
          <meshStandardMaterial map={tex.wallPlaster} color="#F1F5F9" roughness={0.82} />
        </mesh>
        <mesh position={[1.38, 0.8, 0.28]} castShadow receiveShadow>
          <boxGeometry args={[2.16, 1.3, 0.12]} />
          <meshStandardMaterial map={tex.wallPlaster} color="#F1F5F9" roughness={0.82} />
        </mesh>

        {/* Textured Indonesian Clay Tile Roof + Exposed Wooden Rafters + Framed Genteng Kaca */}
        <group position={[0.0, 2.72, -1.55]} rotation={[0.38, 0, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[5.48, 0.14, 1.6]} />
            <meshStandardMaterial
              map={tex.roofTiles}
              bumpMap={tex.roofBump}
              bumpScale={0.05}
              roughness={0.72}
            />
          </mesh>
          {/* Exposed wooden rafters underneath */}
          {[-2.2, -1.1, 0, 1.1, 2.2].map((rx, idx) => (
            <mesh key={idx} position={[rx, -0.1, 0]}>
              <boxGeometry args={[0.09, 0.09, 1.56]} />
              <meshStandardMaterial map={tex.woodDark} roughness={0.6} />
            </mesh>
          ))}
          {/* Genteng Kaca Skylight with wooden mullions */}
          <group position={[-0.35, 0.02, 0.1]}>
            <mesh>
              <boxGeometry args={[1.16, 0.15, 0.82]} />
              {isMobile ? (
                <meshStandardMaterial
                  color={fixedMap[2] ? '#FEF08A' : '#334155'}
                  emissive={fixedMap[2] ? '#F5B94E' : '#000000'}
                  emissiveIntensity={fixedMap[2] ? 0.95 : 0}
                  roughness={0.18}
                  transparent
                  opacity={0.82}
                />
              ) : (
                <meshPhysicalMaterial
                  color={fixedMap[2] ? '#FEF08A' : '#334155'}
                  emissive={fixedMap[2] ? '#F5B94E' : '#000000'}
                  emissiveIntensity={fixedMap[2] ? 0.95 : 0}
                  roughness={0.12}
                  transparent
                  opacity={0.82}
                />
              )}
            </mesh>
            <mesh position={[0, 0.01, 0]}>
              <boxGeometry args={[0.05, 0.16, 0.84]} />
              <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
            </mesh>
          </group>
        </group>

        {/* 5 Animated Story Modules */}
        <HingedWindows isOpen={!!fixedMap[1]} tex={tex} isMobile={isMobile} castDetailShadow={castDetailShadow} />
        <AirflowParticles active={!!fixedMap[1]} isMobile={isMobile} />
        <SunlightCurtain isOpen={!!fixedMap[2]} tex={tex} isMobile={isMobile} castDetailShadow={castDetailShadow} />
        <GermParticles killed={!!fixedMap[2]} />

        {/* === LIVING ROOM (RUANG TAMU: SEMI-REALISTIC SOFA, TABLE, TISSUE BOX) === */}
        <group position={[-1.05, 0.17, 0.95]}>
          {/* Sofa wooden legs */}
          {[[-0.6, -0.34], [0.6, -0.34], [-0.6, -0.82], [0.6, -0.82]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.07, lz]}>
              <cylinderGeometry args={[0.03, 0.02, 0.14, 8]} />
              <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
            </mesh>
          ))}
          {/* Sofa base + twin tufted cushions + armrests */}
          <RoundedBox args={[1.42, 0.14, 0.62]} radius={0.03} position={[0, 0.18, -0.58]} castShadow>
            <meshStandardMaterial map={tex.woodDark} roughness={0.55} />
          </RoundedBox>
          <RoundedBox args={[0.62, 0.15, 0.56]} radius={0.05} position={[-0.32, 0.31, -0.56]} castShadow>
            <meshStandardMaterial color="#0F766E" bumpMap={tex.fabricWeave} bumpScale={0.015} roughness={0.85} />
          </RoundedBox>
          <RoundedBox args={[0.62, 0.15, 0.56]} radius={0.05} position={[0.32, 0.31, -0.56]} castShadow>
            <meshStandardMaterial color="#0F766E" bumpMap={tex.fabricWeave} bumpScale={0.015} roughness={0.85} />
          </RoundedBox>
          <RoundedBox args={[1.38, 0.44, 0.16]} radius={0.05} position={[0, 0.48, -0.82]} castShadow>
            <meshStandardMaterial color="#115E59" bumpMap={tex.fabricWeave} bumpScale={0.015} roughness={0.85} />
          </RoundedBox>
          {/* Side Armrests */}
          <RoundedBox args={[0.12, 0.32, 0.6]} radius={0.04} position={[-0.68, 0.34, -0.58]} castShadow>
            <meshStandardMaterial color="#115E59" roughness={0.85} />
          </RoundedBox>
          <RoundedBox args={[0.12, 0.32, 0.6]} radius={0.04} position={[0.68, 0.34, -0.58]} castShadow>
            <meshStandardMaterial color="#115E59" roughness={0.85} />
          </RoundedBox>
          {/* Decorative Warm Throw Pillows */}
          <RoundedBox args={[0.24, 0.22, 0.09]} radius={0.04} position={[-0.45, 0.46, -0.68]} rotation={[0.2, 0.25, 0.08]}>
            <meshStandardMaterial color="#F5B94E" bumpMap={tex.fabricWeave} bumpScale={0.01} roughness={0.85} />
          </RoundedBox>
          <RoundedBox args={[0.24, 0.22, 0.09]} radius={0.04} position={[0.45, 0.46, -0.68]} rotation={[0.2, -0.22, -0.08]}>
            <meshStandardMaterial color="#FEF3C7" bumpMap={tex.fabricWeave} bumpScale={0.01} roughness={0.85} />
          </RoundedBox>

          {/* Beveled Teak Coffee Table with 4 Tapered Legs */}
          <RoundedBox args={[0.96, 0.065, 0.54]} radius={0.02} position={[0, 0.26, 0.25]} castShadow>
            <meshStandardMaterial map={tex.woodLight} roughness={0.45} />
          </RoundedBox>
          {[[-0.4, 0.04], [0.4, 0.04], [-0.4, 0.46], [0.4, 0.46]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.13, lz]} castShadow>
              <cylinderGeometry args={[0.026, 0.018, 0.26, 8]} />
              <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
            </mesh>
          ))}
          {/* Tissue Box with White Tissue Peeking Out when Etika Batuk is Active */}
          {fixedMap[3] && (
            <group position={[0, 0.34, 0.25]}>
              <RoundedBox args={[0.24, 0.1, 0.14]} radius={0.015} castShadow>
                <meshStandardMaterial color="#E0F2FE" roughness={0.4} />
              </RoundedBox>
              <mesh position={[0, 0.08, 0]} rotation={[0.15, 0.2, -0.1]}>
                <coneGeometry args={[0.045, 0.09, 6]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.9} />
              </mesh>
            </group>
          )}
        </group>

        {/* Expressive Living Room Characters */}
        <SemiRealisticPerson
          position={[-1.45, 0.17, 0.95]}
          rotation={[0, Math.PI / 2, 0]}
          shirtColor="#EA580C"
          pantsColor="#1E293B"
          hasMask={!!fixedMap[3]}
          coughArm={!!fixedMap[3]}
          tex={tex}
          isMobile={isMobile}
          castDetailShadow={castDetailShadow}
        />
        <SemiRealisticPerson
          position={[-0.45, 0.17, 0.95]}
          rotation={[0, -Math.PI / 2, 0]}
          shirtColor="#0284C7"
          pantsColor="#334155"
          tex={tex}
          isMobile={isMobile}
          castDetailShadow={castDetailShadow}
        />
        <DropletSimulation isSafe={!!fixedMap[3]} isMobile={isMobile} />

        {/* === BEDROOM (KAMAR TIDUR: LAYERED BED, WARDROBE, NIGHTSTAND) === */}
        <group position={[1.4, 0.17, -0.95]}>
          {/* Teak Bed Frame + Legs */}
          <RoundedBox args={[1.46, 0.24, 1.56]} radius={0.025} position={[0, 0.16, 0]} castShadow>
            <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
          </RoundedBox>
          {/* Slatted Wooden Headboard */}
          <RoundedBox args={[1.48, 0.66, 0.08]} radius={0.02} position={[0, 0.48, -0.74]} castShadow>
            <meshStandardMaterial map={tex.woodLight} roughness={0.5} />
          </RoundedBox>
          <mesh position={[0, 0.79, -0.74]}>
            <boxGeometry args={[1.52, 0.06, 0.1]} />
            <meshStandardMaterial map={tex.woodDark} roughness={0.48} />
          </mesh>
          {/* Crisp Mattress + Folded Sheet + Quilted Blanket */}
          <RoundedBox args={[1.36, 0.16, 1.44]} radius={0.04} position={[0, 0.34, 0.02]}>
            <meshStandardMaterial color={fixedMap[4] ? '#FFFFFF' : '#94A3B8'} bumpMap={tex.fabricWeave} bumpScale={0.01} roughness={0.85} />
          </RoundedBox>
          <RoundedBox args={[1.38, 0.13, 0.88]} radius={0.04} position={[0, 0.39, 0.29]} castShadow>
            <meshStandardMaterial color={fixedMap[4] ? '#0D9488' : '#475569'} bumpMap={tex.fabricWeave} bumpScale={0.02} roughness={0.88} />
          </RoundedBox>
          {/* Folded-over top sheet edge */}
          <RoundedBox args={[1.39, 0.04, 0.16]} radius={0.015} position={[0, 0.45, -0.1]}>
            <meshStandardMaterial color={fixedMap[4] ? '#F0FDFA' : '#CBD5E1'} roughness={0.85} />
          </RoundedBox>
          {/* Sculpted Plump Pillows */}
          <RoundedBox args={[0.5, 0.14, 0.3]} radius={0.06} position={[-0.32, 0.47, -0.47]} rotation={[0.14, 0, 0]} castShadow>
            <meshStandardMaterial color={fixedMap[4] ? '#FFFFFF' : '#94A3B8'} bumpMap={tex.fabricWeave} bumpScale={0.01} roughness={0.85} />
          </RoundedBox>
          <RoundedBox args={[0.5, 0.14, 0.3]} radius={0.06} position={[0.32, 0.47, -0.47]} rotation={[0.14, 0, 0]} castShadow>
            <meshStandardMaterial color={fixedMap[4] ? '#FFFFFF' : '#94A3B8'} bumpMap={tex.fabricWeave} bumpScale={0.01} roughness={0.85} />
          </RoundedBox>

          {/* Nightstand with Drawer & Brass Knob */}
          <RoundedBox args={[0.4, 0.46, 0.4]} radius={0.02} position={[0.88, 0.23, 0.45]} castShadow>
            <meshStandardMaterial map={tex.woodLight} roughness={0.5} />
          </RoundedBox>
          <mesh position={[0.88, 0.31, 0.655]}>
            <boxGeometry args={[0.32, 0.14, 0.02]} />
            <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
          </mesh>
          <mesh position={[0.88, 0.31, 0.675]}>
            <sphereGeometry args={[0.018, 10, 10]} />
            <meshStandardMaterial color="#D97706" metalness={0.85} roughness={0.25} />
          </mesh>

          {/* Ashtray + Glowing Cigarette (Before) vs Ceramic Leafy Vase (After) */}
          {!fixedMap[4] ? (
            <group position={[0.88, 0.48, 0.45]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.095, 0.105, 0.045, 16]} />
                <meshStandardMaterial color="#475569" roughness={0.4} />
              </mesh>
              {/* White cigarette + orange ember */}
              <mesh position={[0.03, 0.03, 0.01]} rotation={[0, 0.3, Math.PI / 2 - 0.15]}>
                <cylinderGeometry args={[0.01, 0.01, 0.12, 8]} />
                <meshStandardMaterial color="#F8FAFC" />
              </mesh>
              <mesh position={[0.088, 0.038, -0.008]}>
                <sphereGeometry args={[0.012, 8, 8]} />
                <meshBasicMaterial color="#F97316" />
              </mesh>
            </group>
          ) : (
            <group position={[0.88, 0.46, 0.45]}>
              <mesh position={[0, 0.095, 0]} castShadow>
                <cylinderGeometry args={[0.055, 0.082, 0.19, 16]} />
                <meshStandardMaterial color="#CCFBF1" roughness={0.25} metalness={0.05} />
              </mesh>
              <mesh position={[0, 0.22, 0]} castShadow>
                <dodecahedronGeometry args={[0.1, 1]} />
                <meshStandardMaterial color="#22C55E" roughness={0.7} />
              </mesh>
              <mesh position={[0.06, 0.25, 0.04]} castShadow>
                <dodecahedronGeometry args={[0.065, 1]} />
                <meshStandardMaterial color="#4ADE80" roughness={0.7} />
              </mesh>
            </group>
          )}

          {/* Detailed 2-Door Teak Wardrobe with Brass Handles */}
          <group position={[0.88, 0.72, -0.58]}>
            <RoundedBox args={[0.44, 1.44, 0.68]} radius={0.02} castShadow>
              <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
            </RoundedBox>
            <mesh position={[-0.225, 0, -0.16]}>
              <boxGeometry args={[0.02, 1.32, 0.29]} />
              <meshStandardMaterial map={tex.woodLight} roughness={0.48} />
            </mesh>
            <mesh position={[-0.225, 0, 0.16]}>
              <boxGeometry args={[0.02, 1.32, 0.29]} />
              <meshStandardMaterial map={tex.woodLight} roughness={0.48} />
            </mesh>
            <mesh position={[-0.245, 0.05, -0.05]}>
              <cylinderGeometry args={[0.01, 0.01, 0.12, 8]} />
              <meshStandardMaterial color="#D97706" metalness={0.85} roughness={0.25} />
            </mesh>
            <mesh position={[-0.245, 0.05, 0.05]}>
              <cylinderGeometry args={[0.01, 0.01, 0.12, 8]} />
              <meshStandardMaterial color="#D97706" metalness={0.85} roughness={0.25} />
            </mesh>
          </group>
        </group>
        <SmokePuffs isClean={!!fixedMap[4]} isMobile={isMobile} />

        {/* === FAMILY ROOM (RUANG KELUARGA: WARM LESEHAN, MUGS, LAMP, FAMILY PHOTO) === */}
        <group position={[1.32, 0.17, 1.12]}>
          {/* Woven Rug with Cream Border */}
          <RoundedBox args={[1.92, 0.025, 1.4]} radius={0.01} position={[0, 0.015, 0]} receiveShadow>
            <meshStandardMaterial
              color={fixedMap[5] ? '#FDE68A' : '#64748B'}
              bumpMap={tex.fabricWeave}
              bumpScale={0.02}
              roughness={0.92}
            />
          </RoundedBox>
          {/* Low Teak Lesehan Table */}
          <RoundedBox args={[0.8, 0.055, 0.46]} radius={0.018} position={[-0.04, 0.22, 0.18]} castShadow>
            <meshStandardMaterial map={tex.woodLight} roughness={0.45} />
          </RoundedBox>
          {[[-0.36, 0.02], [0.28, 0.02], [-0.36, 0.34], [0.28, 0.34]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.11, lz]}>
              <cylinderGeometry args={[0.024, 0.018, 0.22, 8]} />
              <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
            </mesh>
          ))}
          {/* Two Ceramic Tea Mugs with Handles */}
          <CeramicMug position={[-0.2, 0.295, 0.18]} color="#FFFBEB" castDetailShadow={castDetailShadow} isMobile={isMobile} />
          <CeramicMug position={[0.12, 0.295, 0.15]} color="#CCFBF1" castDetailShadow={castDetailShadow} isMobile={isMobile} />

          {/* Standing Floor Lamp with Brass Pole & Glowing Linen Drum Shade */}
          <group position={[0.74, 0, -0.4]}>
            <mesh position={[0, 0.02, 0]}>
              <cylinderGeometry args={[0.16, 0.18, 0.04, 18]} />
              <meshStandardMaterial color="#78350F" metalness={0.5} roughness={0.35} />
            </mesh>
            <mesh position={[0, 0.56, 0]}>
              <cylinderGeometry args={[0.022, 0.026, 1.1, 12]} />
              <meshStandardMaterial color="#B45309" metalness={0.75} roughness={0.3} />
            </mesh>
            <mesh position={[0, 1.16, 0]} castShadow>
              <cylinderGeometry args={[0.15, 0.22, 0.28, 22, 1, true]} />
              <meshStandardMaterial
                color={fixedMap[5] ? '#FEF3C7' : '#94A3B8'}
                emissive={fixedMap[5] ? '#F5B94E' : '#F59E0B'}
                emissiveIntensity={fixedMap[5] ? 1.15 : 0.35}
                side={THREE.DoubleSide}
                roughness={0.8}
              />
            </mesh>
          </group>

          {/* Framed Warm Illustrated Family Portrait on Partition Wall */}
          <group position={[-0.04, 0.85, -0.77]}>
            <mesh castShadow>
              <boxGeometry args={[0.56, 0.42, 0.035]} />
              <meshStandardMaterial map={tex.woodDark} roughness={0.5} />
            </mesh>
            <mesh position={[0, 0, 0.02]}>
              <planeGeometry args={[0.46, 0.34]} />
              <meshStandardMaterial
                map={tex.familyPhoto}
                color={fixedMap[5] ? '#FFFFFF' : '#94A3B8'}
                roughness={0.4}
              />
            </mesh>
          </group>
        </group>

        {/* Expressive Supportive Family Figures */}
        <SemiRealisticPerson
          position={[0.92, 0.17, 0.84]}
          rotation={[0, 0.3, 0]}
          shirtColor="#0D9488"
          pantsColor="#1E293B"
          tex={tex}
          isMobile={isMobile}
          castDetailShadow={castDetailShadow}
        />
        <SemiRealisticPerson
          position={[1.64, 0.17, 0.84]}
          rotation={[0, -0.3, 0]}
          shirtColor="#F59E0B"
          pantsColor="#334155"
          tex={tex}
          isMobile={isMobile}
          castDetailShadow={castDetailShadow}
        />
        <EmpathyEmblem visible={!!fixedMap[5]} />

        {/* Interactive Explore-Mode Room Pins (44px+ mobile touch hit target, docked tooltip on < lg, elevated 3D popover on lg+) */}
        {interactive &&
          roomTooltips.map((tip) => {
            const isFixed = !!fixedMap[tip.id]
            const isOpen = selectedTooltip === tip.id
            return (
              <Html key={tip.id} position={tip.pos} center zIndexRange={[25, 10]}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onSelectTooltip(isOpen ? null : tip.id)
                  }}
                  aria-label={`${tip.name} (${isFixed ? ui.statusHealthy : ui.statusInitial})`}
                  className="group -m-2 flex h-12 w-12 items-center justify-center rounded-full p-2 sm:-m-1 sm:h-9 sm:w-9 sm:p-1"
                  title={tip.name}
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-xs font-semibold shadow-md transition group-hover:scale-110 group-active:scale-95 sm:h-7 sm:w-7 ${
                      isFixed
                        ? 'bg-[#01EA75] text-[#00172F]'
                        : 'bg-white text-[#00172F] ring-1 ring-[#EAECF0]'
                    } ${isOpen ? 'ring-4 ring-[#01EA75]/35 scale-110' : ''}`}
                  >
                    {isFixed ? '✓' : tip.id}
                  </span>
                </button>
              </Html>
            )
          })}

        {/* Dedicated Elevated Desktop 3D Tooltip Portal (Always strictly above all sibling pins) */}
        {interactive &&
          selectedTooltip &&
          (() => {
            const tip = roomTooltips.find((item) => item.id === selectedTooltip)
            if (!tip) return null
            const isFixed = !!fixedMap[tip.id]
            return (
              <Html
                key={`open-tooltip-${tip.id}`}
                position={tip.pos}
                center
                zIndexRange={[200, 180]}
              >
                <div className="relative hidden lg:block">
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className={`absolute left-1/2 w-64 -translate-x-1/2 rounded-2xl border border-[#EAECF0] bg-white p-4 text-left text-[#181D27] shadow-[0_14px_36px_rgba(16,24,40,0.16)] ${
                      tip.id === 1 || tip.id === 2 ? 'top-6' : 'bottom-6'
                    }`}
                  >
                    <p className="text-[11px] font-normal text-[#009E4F]">{tip.area}</p>
                    <p className="mt-0.5 font-display text-sm font-normal text-[#0A0D12]">
                      {tip.name}
                    </p>
                    <p className="mt-1.5 text-xs font-normal leading-relaxed text-[#535862]">{tip.fact}</p>
                    <div className="mt-3 flex items-center justify-between border-t border-[#EAECF0] pt-2.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-normal ${
                          isFixed
                            ? 'bg-[#ECFDF3] text-[#009E4F]'
                            : 'bg-[#FAFAFA] text-[#535862]'
                        }`}
                      >
                        {isFixed ? ui.statusHealthy : ui.statusInitial}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNarrateTooltip(tip)}
                        className="text-[11px] font-medium text-[#009E4F] hover:text-[#00C763]"
                      >
                        {ui.playAudioShort}
                      </button>
                    </div>
                  </div>
                </div>
              </Html>
            )
          })()}
      </group>
    </>
  )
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
  camPos,
  initialCamPos,
  camTarget,
  fov = 44,
  mobileCamPos,
  mobileCamTarget,
  mobileFov,
  cameraResetSeq = 0,
  interactive,
  anchor3D,
  projectAnchor = true,
  onAnchorProjectRef,
  onCameraSettled,
  onSceneReady,
  selectedTooltip,
  onSelectTooltip,
  onNarrateTooltip,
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
        shadows={profile.isLowPower ? 'basic' : true}
        frameloop={isTabVisible ? 'always' : 'never'}
        dpr={dpr}
        gl={{
          antialias: !profile.isLowPower,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        camera={{ position: initialCamPos || camPos, fov, near: 0.1, far: 70 }}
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
        className={`h-full w-full ${interactive ? 'touch-none cursor-grab active:cursor-grabbing' : 'pointer-events-none'}`}
      >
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
          interactive={interactive}
          selectedTooltip={selectedTooltip}
          onSelectTooltip={onSelectTooltip}
          onNarrateTooltip={onNarrateTooltip}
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
          camPos={camPos}
          camTarget={camTarget}
          fov={fov}
          mobileCamPos={mobileCamPos}
          mobileCamTarget={mobileCamTarget}
          mobileFov={mobileFov}
          cameraResetSeq={cameraResetSeq}
          interactive={interactive}
          controlsRef={controlsRef}
          onCameraSettled={onCameraSettled}
        />
        <AnchorProjector
          anchor3D={anchor3D}
          enabled={projectAnchor}
          onProjectRef={onAnchorProjectRef}
        />
      </Canvas>

      {contextLost && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#131632]/95 px-6 text-center text-white">
          <p className="font-display text-base font-medium">{ui.contextLostTitle}</p>
          <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-white/75">
            {ui.contextLostDesc}
          </p>
          <button
            type="button"
            onClick={() => {
              setContextLost(false)
              setCanvasKey((k) => k + 1)
            }}
            className="mt-4 rounded-full bg-[#01EA75] px-5 py-2 text-xs font-medium text-[#00172F] transition active:scale-95"
          >
            {ui.reload3dBtn}
          </button>
        </div>
      )}
    </div>
  )
}
