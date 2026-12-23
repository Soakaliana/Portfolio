'use client'

import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

type Vec3 = [number, number, number]

const BLUE = '#1e88e5'
const DEEP = '#1565c0'
const SKY = '#7cc0f8'
const NAVY = '#16324f'
const WHITE = '#ffffff'

const PLATFORM_TOP = 0

function Block({ size, color, radius = 0.06, ...props }: { size: Vec3; color: string; radius?: number; position?: Vec3 }) {
  const [w, h, d] = size
  const geometry = useMemo(() => new RoundedBoxGeometry(w, h, d, 3, radius), [w, h, d, radius])
  useEffect(() => () => geometry.dispose(), [geometry])
  return (
    <mesh geometry={geometry} castShadow receiveShadow {...props}>
      <meshStandardMaterial color={color} roughness={0.55} metalness={0.05} />
    </mesh>
  )
}

/** Un conteneur maritime : corps + nervures fusionnés en une seule géométrie. */
function createContainerGeometry() {
  const parts: THREE.BufferGeometry[] = [new THREE.BoxGeometry(1.9, 0.7, 0.78)]
  for (let i = 0; i < 9; i++) {
    const rib = new THREE.BoxGeometry(0.09, 0.56, 0.86)
    rib.translate(-0.8 + i * 0.2, 0, 0)
    parts.push(rib)
  }
  for (const y of [-0.33, 0.33]) {
    const rail = new THREE.BoxGeometry(1.96, 0.07, 0.88)
    rail.translate(0, y, 0)
    parts.push(rail)
  }
  for (const z of [-0.18, 0.18]) {
    const bar = new THREE.BoxGeometry(0.05, 0.56, 0.05)
    bar.translate(0.97, 0, z)
    parts.push(bar)
  }
  const merged = mergeGeometries(parts)
  parts.forEach((part) => part.dispose())
  return merged
}

function Containers({ simplified, animated }: { simplified: boolean; animated: boolean }) {
  const geometry = useMemo(createContainerGeometry, [])
  useEffect(() => () => geometry.dispose(), [geometry])
  const arriving = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (animated && arriving.current) {
      arriving.current.position.y = 2.25 + Math.sin(clock.elapsedTime * 1.1) * 0.13
    }
  })

  const items: { position: Vec3; color: string }[] = [
    { position: [0, 0.37, 0.5], color: DEEP },
    { position: [0, 0.37, -0.45], color: WHITE },
    ...(simplified ? [] : [{ position: [0.1, 1.11, -0.42] as Vec3, color: SKY }]),
    { position: [-0.1, 1.11, 0.48], color: BLUE },
  ]

  return (
    <group position={[-1.75, PLATFORM_TOP, 0.55]}>
      {items.map((item) => (
        <mesh key={item.position.join()} geometry={geometry} position={item.position} castShadow receiveShadow>
          <meshStandardMaterial color={item.color} roughness={0.5} />
        </mesh>
      ))}
      <mesh ref={arriving} geometry={geometry} position={[0, 2.25, 0]} castShadow>
        <meshStandardMaterial color={DEEP} roughness={0.5} />
      </mesh>
    </group>
  )
}

function Server({ animated }: { animated: boolean }) {
  const leds = useRef<(THREE.MeshBasicMaterial | null)[]>([])

  useFrame(({ clock }) => {
    if (!animated) return
    leds.current.forEach((led, i) => {
      if (led) led.opacity = 0.45 + 0.55 * Math.abs(Math.sin(clock.elapsedTime * (1 + i * 0.23) + i))
    })
  })

  return (
    <group position={[0.95, PLATFORM_TOP, -1.1]}>
      <Block size={[1.45, 2.7, 1.15]} color={NAVY} radius={0.09} position={[0, 1.36, 0]} />
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} position={[0, 0.42 + i * 0.47, 0.57]}>
          <Block size={[1.2, 0.36, 0.1]} color={i === 3 ? BLUE : '#e6f1fc'} radius={0.04} />
          <mesh position={[-0.44, 0, 0.056]}>
            <circleGeometry args={[0.05, 20]} />
            <meshBasicMaterial
              ref={(material) => {
                leds.current[i] = material
              }}
              color={i === 3 ? WHITE : '#22b573'}
              transparent
            />
          </mesh>
          <mesh position={[0.2, 0, 0.056]}>
            <planeGeometry args={[0.6, 0.05]} />
            <meshBasicMaterial color={i === 3 ? '#a9d5fb' : '#a5bdd4'} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Database() {
  return (
    <group position={[2.5, PLATFORM_TOP, 1.4]}>
      {[SKY, WHITE, BLUE].map((color, i) => (
        <mesh key={color} position={[0, 0.24 + i * 0.5, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.66, 0.66, 0.42, 48]} />
          <meshStandardMaterial color={color} roughness={0.45} />
        </mesh>
      ))}
      <mesh position={[0, 0.74, 0]}>
        <cylinderGeometry args={[0.58, 0.58, 1.4, 32]} />
        <meshStandardMaterial color={NAVY} />
      </mesh>
    </group>
  )
}

function Flow({ from, to, lift, offset, animated }: { from: Vec3; to: Vec3; lift: number; offset: number; animated: boolean }) {
  const curve = useMemo(() => {
    const start = new THREE.Vector3(...from)
    const end = new THREE.Vector3(...to)
    const middle = start.clone().lerp(end, 0.5)
    middle.y += lift
    return new THREE.QuadraticBezierCurve3(start, middle, end)
  }, [from, to, lift])
  const pulses = useRef<(THREE.Mesh | null)[]>([])
  const point = useMemo(() => new THREE.Vector3(), [])

  useFrame(({ clock }) => {
    const time = animated ? clock.elapsedTime * 0.28 : 0.15
    pulses.current.forEach((pulse, i) => {
      if (!pulse) return
      const progress = (time + offset + i / 3) % 1
      pulse.position.copy(curve.getPoint(progress, point))
      pulse.scale.setScalar(0.5 + Math.sin(progress * Math.PI) * 0.6)
    })
  })

  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, 40, 0.025, 8]} />
        <meshBasicMaterial color={BLUE} transparent opacity={0.35} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          ref={(mesh) => {
            pulses.current[i] = mesh
          }}
        >
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshBasicMaterial color="#19a7ff" />
        </mesh>
      ))}
    </group>
  )
}

function Label({ text, position }: { text: string; position: Vec3 }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 320
    canvas.height = 104
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.fillStyle = WHITE
      ctx.strokeStyle = 'rgba(30,136,229,0.45)'
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.roundRect(4, 4, 312, 96, 48)
      ctx.fill()
      ctx.stroke()
      ctx.fillStyle = NAVY
      ctx.font = `700 46px ${getComputedStyle(document.body).fontFamily}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(text, 160, 55)
    }
    const result = new THREE.CanvasTexture(canvas)
    result.colorSpace = THREE.SRGBColorSpace
    return result
  }, [text])
  useEffect(() => () => texture.dispose(), [texture])
  return (
    <sprite position={position} scale={[1.3, 0.4225, 1]} renderOrder={10}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  )
}

const CONTAINERS_OUT: Vec3 = [-0.7, 1.15, 0.7]
const SERVER_IN: Vec3 = [0.4, 1.8, -0.5]
const SERVER_OUT: Vec3 = [1.5, 1.35, -0.5]
const DATABASE_IN: Vec3 = [2.5, 1.45, 1.4]

function World({ simplified, animated }: { simplified: boolean; animated: boolean }) {
  const group = useRef<THREE.Group>(null)
  const pointer = useRef({ x: 0, y: 0 })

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

  useFrame(({ clock }, delta) => {
    if (!animated || !group.current) return
    const drift = Math.sin(clock.elapsedTime * 0.35) * 0.06
    const { rotation, position } = group.current
    rotation.y = THREE.MathUtils.damp(rotation.y, pointer.current.x * 0.28 + drift, 3, delta)
    rotation.x = THREE.MathUtils.damp(rotation.x, pointer.current.y * 0.08, 3, delta)
    position.y = Math.sin(clock.elapsedTime * 0.8) * 0.06
  })

  return (
    <group ref={group}>
      <Block size={[7, 0.3, 4.9]} color="#f4f9ff" radius={0.14} position={[0, -0.16, 0]} />
      <Block size={[6.7, 0.16, 4.6]} color={BLUE} radius={0.07} position={[0, -0.38, 0]} />
      <Containers simplified={simplified} animated={animated} />
      <Server animated={animated} />
      <Database />
      <Flow from={CONTAINERS_OUT} to={SERVER_IN} lift={1.1} offset={0} animated={animated} />
      <Flow from={SERVER_OUT} to={DATABASE_IN} lift={1.2} offset={0.17} animated={animated} />
      <Label text="Docker" position={[-1.75, 3.2, 0.55]} />
      <Label text="Nginx" position={[0.95, 3.2, -1.1]} />
      <Label text="MySQL" position={[2.75, 2.1, 1.4]} />
    </group>
  )
}

type InfraSceneProps = {
  simplified: boolean
  animated: boolean
  visible: boolean
  onReady: () => void
  onLost: () => void
}

export default function InfraScene({ simplified, animated, visible, onReady, onLost }: InfraSceneProps) {
  return (
    <Canvas
      flat
      shadows={simplified ? false : 'percentage'}
      dpr={[1, simplified ? 1.5 : 1.75]}
      frameloop={!animated ? 'demand' : visible ? 'always' : 'never'}
      camera={{ position: [6.5, 6.2, 12], fov: 30 }}
      gl={{ alpha: true, antialias: true }}
      style={{ touchAction: 'pan-y' }}
      onCreated={({ camera, gl }) => {
        camera.lookAt(0, 0.9, 0)
        gl.domElement.addEventListener('webglcontextlost', onLost, { once: true })
        onReady()
      }}
    >
      <hemisphereLight args={['#ffffff', '#b9d6f2', 1.9]} />
      <directionalLight
        position={[-4, 9, 6]}
        intensity={2}
        castShadow={!simplified}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0006}
        shadow-normalBias={0.03}
      />
      <World simplified={simplified} animated={animated} />
    </Canvas>
  )
}
