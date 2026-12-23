'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const COLUMNS = 6
const PITCH = 1.1
const CAP_HEIGHT = 0.52
const PRESS = 0.24

/** Touche de clavier : une boîte arrondie, plus étroite en haut. */
function createCapGeometry() {
  const geometry = new RoundedBoxGeometry(1, CAP_HEIGHT, 1, 4, 0.1)
  const vertices = geometry.attributes.position
  for (let i = 0; i < vertices.count; i++) {
    const taper = 1 - 0.18 * (vertices.getY(i) / CAP_HEIGHT + 0.5)
    vertices.setX(i, vertices.getX(i) * taper)
    vertices.setZ(i, vertices.getZ(i) * taper)
  }
  geometry.computeVertexNormals()
  return geometry
}

function useLogoTexture(url: string) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null)
  useEffect(() => {
    let created: THREE.CanvasTexture | null = null
    let cancelled = false
    const image = new Image()
    image.onload = () => {
      if (cancelled) return
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = 256
      canvas.getContext('2d')?.drawImage(image, 8, 8, 240, 240)
      created = new THREE.CanvasTexture(canvas)
      created.colorSpace = THREE.SRGBColorSpace
      created.anisotropy = 8
      setTexture(created)
    }
    image.src = url
    return () => {
      cancelled = true
      created?.dispose()
    }
  }, [url])
  return texture
}

type KeyProps = {
  logo: string
  index: number
  rows: number
  geometry: THREE.BufferGeometry
  active: boolean
  animated: boolean
  onActivate: (index: number) => void
}

function Key({ logo, index, rows, geometry, active, animated, onActivate }: KeyProps) {
  const cap = useRef<THREE.Group>(null)
  const texture = useLogoTexture(logo)
  const column = index % COLUMNS
  const row = Math.floor(index / COLUMNS)
  const startedAt = useRef<number | null>(null)

  useFrame(({ clock }, delta) => {
    if (!cap.current) return
    if (!animated) {
      cap.current.position.y = active ? -PRESS : 0
      return
    }
    // À la première apparition, une seule vague parcourt le clavier.
    startedAt.current ??= clock.elapsedTime
    const wave = clock.elapsedTime - startedAt.current - 0.5 - (column + row) * 0.09
    const inWave = wave > 0 && wave < 0.16
    cap.current.position.y = THREE.MathUtils.damp(cap.current.position.y, active || inWave ? -PRESS : 0, 18, delta)
  })

  return (
    <group position={[(column - (COLUMNS - 1) / 2) * PITCH, 0.42, (row - (rows - 1) / 2) * PITCH]}>
      {/* Zone fixe : la touche ne « fuit » pas la souris en s'enfonçant */}
      <mesh
        onPointerOver={(event) => {
          event.stopPropagation()
          onActivate(index)
        }}
        onPointerDown={(event) => {
          event.stopPropagation()
          onActivate(index)
        }}
      >
        <boxGeometry args={[PITCH, CAP_HEIGHT, PITCH]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <group ref={cap}>
        <mesh geometry={geometry} castShadow receiveShadow>
          <meshStandardMaterial color={active ? '#d5eafd' : '#ffffff'} roughness={0.5} />
        </mesh>
        {texture && (
          <mesh position={[0, CAP_HEIGHT / 2 + 0.004, 0]} rotation-x={-Math.PI / 2}>
            <planeGeometry args={[0.52, 0.52]} />
            <meshBasicMaterial map={texture} transparent polygonOffset polygonOffsetFactor={-2} />
          </mesh>
        )}
      </group>
    </group>
  )
}

function Keyboard({ logos, active, animated, onActivate }: Pick<KeyboardSceneProps, 'logos' | 'active' | 'animated' | 'onActivate'>) {
  const group = useRef<THREE.Group>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const rows = Math.ceil(logos.length / COLUMNS)
  const width = COLUMNS * PITCH + 0.5
  const depth = rows * PITCH + 1.25
  const cap = useMemo(createCapGeometry, [])
  const base = useMemo(() => new RoundedBoxGeometry(width, 0.42, depth, 4, 0.16), [width, depth])
  useEffect(() => () => cap.dispose(), [cap])
  useEffect(() => () => base.dispose(), [base])

  useEffect(() => {
    if (!animated) return
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [animated])

  useFrame((_, delta) => {
    if (!animated || !group.current) return
    const { rotation } = group.current
    rotation.y = THREE.MathUtils.damp(rotation.y, pointer.current.x * 0.12, 3, delta)
    rotation.x = THREE.MathUtils.damp(rotation.x, pointer.current.y * 0.05, 3, delta)
  })

  return (
    <group ref={group}>
      <mesh geometry={base} position={[0, 0, -0.34]} castShadow receiveShadow>
        <meshStandardMaterial color="#16324f" roughness={0.6} />
      </mesh>
      {logos.map((logo, index) => (
        <Key
          key={index}
          logo={logo}
          index={index}
          rows={rows}
          geometry={cap}
          active={active === index}
          animated={animated}
          onActivate={onActivate}
        />
      ))}
      <mesh position={[0, -0.32, 0]} rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[16, 12]} />
        <shadowMaterial opacity={0.16} />
      </mesh>
    </group>
  )
}

type KeyboardSceneProps = {
  logos: string[]
  active: number | null
  onActivate: (index: number | null) => void
  simplified: boolean
  animated: boolean
  visible: boolean
  onReady: () => void
  onLost: () => void
}

export default function KeyboardScene({ logos, active, onActivate, simplified, animated, visible, onReady, onLost }: KeyboardSceneProps) {
  return (
    <Canvas
      flat
      shadows={simplified ? false : 'percentage'}
      dpr={[1, simplified ? 2 : 1.75]}
      frameloop={!animated ? 'demand' : visible ? 'always' : 'never'}
      camera={{ position: [0, 9.4, 7.6], fov: 24 }}
      gl={{ alpha: true, antialias: true }}
      style={{ touchAction: 'pan-y' }}
      onPointerLeave={(event) => {
        // Au toucher, lever le doigt ne doit pas effacer le nom affiché.
        if (event.pointerType === 'mouse') onActivate(null)
      }}
      onCreated={({ camera, gl }) => {
        camera.lookAt(0, 0, 0.1)
        gl.domElement.addEventListener('webglcontextlost', onLost, { once: true })
        onReady()
      }}
    >
      <FitWidth width={COLUMNS * PITCH + 1.1} />
      <hemisphereLight args={['#ffffff', '#b8c4d0', 1.9]} />
      <directionalLight
        position={[-4, 9, 3]}
        intensity={1.9}
        castShadow={!simplified}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-normalBias={0.03}
      />
      <Keyboard logos={logos} active={active} animated={animated} onActivate={onActivate} />
    </Canvas>
  )
}

/** Recule la caméra sur les cadres étroits pour que tout le clavier reste visible. */
function FitWidth({ width }: { width: number }) {
  useFrame(({ camera, size }) => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2)
    const distance = Math.max(10.3, width / 2 / (Math.tan(halfFov) * (size.width / size.height)) + 1.6)
    camera.position.setLength(distance)
  })
  return null
}
