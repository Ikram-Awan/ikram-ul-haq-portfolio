import { Html, Line } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { useEffect, useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import type { Line2 } from 'three-stdlib'

interface OrbitalNodeConfig {
  label: string
  radius: number
  speed: number
  phase: number
  tilt: [number, number, number]
  color: string
  size: number
}

const ALIGNED_TILT: [number, number, number] = [0.46, 0, -0.14]

const ORBITAL_NODES: OrbitalNodeConfig[] = [
  { label: 'Discovery', radius: 2.05, speed: 0.16, phase: 0.4, tilt: [0.45, 0.15, 0.32], color: '#5eead4', size: 0.115 },
  { label: 'Requirements', radius: 2.32, speed: -0.12, phase: 1.7, tilt: [-0.5, 0.38, -0.28], color: '#99f6e4', size: 0.13 },
  { label: 'Design', radius: 1.96, speed: 0.13, phase: 3.2, tilt: [0.18, -0.55, 0.48], color: '#d5dde9', size: 0.1 },
  { label: 'Engineering', radius: 2.44, speed: -0.14, phase: 4.5, tilt: [-0.32, -0.28, 0.55], color: '#2dd4bf', size: 0.125 },
  { label: 'Outcomes', radius: 2.16, speed: 0.11, phase: 5.7, tilt: [0.6, 0.32, -0.42], color: '#5eead4', size: 0.14 },
]

function RingGuide({ radius }: { radius: number }) {
  const points = useMemo(() => {
    const curve = new THREE.EllipseCurve(0, 0, radius, radius, 0, Math.PI * 2, false, 0)
    return curve.getPoints(96).map((p) => [p.x, 0, p.y] as [number, number, number])
  }, [radius])

  return (
    <Line
      points={points}
      color="#94a3b8"
      transparent
      opacity={0.15}
      lineWidth={0.75}
      dashed
      dashSize={0.08}
      gapSize={0.06}
    />
  )
}

function OrbitalSystem({
  config,
  reduceMotion,
  convergenceRef,
}: {
  config: OrbitalNodeConfig
  reduceMotion: boolean
  convergenceRef: RefObject<number>
}) {
  const orbitRef = useRef<THREE.Group>(null)
  const spinner = useRef<THREE.Group>(null)
  const nodeRef = useRef<THREE.Group>(null)
  const nodeScaleRef = useRef<THREE.Group>(null)
  const lineRef = useRef<Line2>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const worldPos = useMemo(() => new THREE.Vector3(), [])
  const smoothed = useRef(0)

  useFrame((_, delta) => {
    const target = reduceMotion ? 0.4 : convergenceRef.current
    const damp = 1 - Math.exp(-delta * 4.2)
    smoothed.current = THREE.MathUtils.lerp(smoothed.current, target, damp)
    const c = smoothed.current

    if (orbitRef.current) {
      orbitRef.current.rotation.x = THREE.MathUtils.lerp(config.tilt[0], ALIGNED_TILT[0], c)
      orbitRef.current.rotation.y = THREE.MathUtils.lerp(config.tilt[1], ALIGNED_TILT[1], c)
      orbitRef.current.rotation.z = THREE.MathUtils.lerp(config.tilt[2], ALIGNED_TILT[2], c)
    }

    const orbitScale = THREE.MathUtils.lerp(1, 0.74, c)
    if (spinner.current) {
      if (!reduceMotion) spinner.current.rotation.y += delta * config.speed * (1 - c * 0.45)
      spinner.current.scale.setScalar(orbitScale)
    }
    if (nodeScaleRef.current) {
      nodeScaleRef.current.scale.setScalar(1 / orbitScale)
    }
    if (lineRef.current) {
      lineRef.current.material.opacity = THREE.MathUtils.lerp(0.16, 0.58, c)
    }
    if (nodeRef.current && labelRef.current) {
      nodeRef.current.getWorldPosition(worldPos)
      const depthOpacity = THREE.MathUtils.clamp((worldPos.z + 1.6) / 2.4, 0.12, 1)
      labelRef.current.style.opacity = (depthOpacity * (1 - c * 0.35)).toFixed(3)
    }
  })

  return (
    <group ref={orbitRef} rotation={config.tilt}>
      <RingGuide radius={config.radius} />
      <group ref={spinner} rotation={[0, config.phase, 0]}>
        <Line
          ref={lineRef}
          points={[
            [0.96, 0, 0],
            [config.radius - config.size * 1.5, 0, 0],
          ]}
          color="#5eead4"
          transparent
          opacity={0.2}
          lineWidth={1}
        />
        <group ref={nodeRef} position={[config.radius, 0, 0]}>
          <group ref={nodeScaleRef}>
            <mesh>
              <octahedronGeometry args={[config.size, 0]} />
              <meshStandardMaterial
                color={config.color}
                emissive={config.color}
                emissiveIntensity={0.55}
                roughness={0.28}
                metalness={0.45}
                flatShading
              />
            </mesh>
            <mesh>
              <sphereGeometry args={[config.size * 1.85, 12, 12]} />
              <meshBasicMaterial color={config.color} wireframe transparent opacity={0.18} />
            </mesh>
            <mesh>
              <sphereGeometry args={[config.size * 0.4, 8, 8]} />
              <meshBasicMaterial color="#faf9f6" />
            </mesh>
            <Html center zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
              <span
                ref={labelRef}
                aria-hidden="true"
                className="inline-flex -translate-y-5 items-center gap-1 rounded-sm border border-white/10 bg-ink-950/85 px-1.5 py-0.5 font-mono text-[8px] leading-none tracking-[0.12em] whitespace-nowrap uppercase select-none"
                style={{ color: config.color }}
              >
                <span className="size-1 rounded-full" style={{ backgroundColor: config.color }} />
                {config.label}
              </span>
            </Html>
          </group>
        </group>
      </group>
    </group>
  )
}

function ProductCore({
  reduceMotion,
  convergenceRef,
}: {
  reduceMotion: boolean
  convergenceRef: RefObject<number>
}) {
  const coreRef = useRef<THREE.Group>(null)
  const shellRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const coreMaterialRef = useRef<THREE.MeshStandardMaterial>(null)
  const smoothed = useRef(0)

  useFrame((_, delta) => {
    const damp = 1 - Math.exp(-delta * 4.2)
    smoothed.current = THREE.MathUtils.lerp(smoothed.current, reduceMotion ? 0.4 : convergenceRef.current, damp)
    const c = smoothed.current

    if (coreRef.current) {
      const s = THREE.MathUtils.lerp(0.94, 1.06, c)
      coreRef.current.scale.setScalar(s)
      if (!reduceMotion) {
        const speed = THREE.MathUtils.lerp(0.16, 0.06, c)
        coreRef.current.rotation.y += delta * speed
        coreRef.current.rotation.x += delta * speed * 0.3
      }
    }
    if (coreMaterialRef.current) {
      coreMaterialRef.current.emissiveIntensity = THREE.MathUtils.lerp(0.36, 0.62, c)
    }
    if (!reduceMotion && shellRef.current) {
      shellRef.current.rotation.y -= delta * 0.06
      shellRef.current.rotation.x += delta * 0.04
    }
    if (!reduceMotion && ringRef.current) {
      ringRef.current.rotation.z += delta * 0.08
    }
  })

  return (
    <group>
      <pointLight color="#2dd4bf" intensity={10} distance={6} decay={2} />
      <group ref={coreRef} rotation={[0.4, 0.5, 0.15]}>
        <mesh>
          <icosahedronGeometry args={[0.78, 0]} />
          <meshStandardMaterial
            ref={coreMaterialRef}
            color="#0f766e"
            emissive="#14b8a6"
            emissiveIntensity={0.4}
            roughness={0.22}
            metalness={0.72}
            flatShading
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.44, 0]} />
          <meshStandardMaterial
            color="#99f6e4"
            emissive="#5eead4"
            emissiveIntensity={0.8}
            roughness={0.2}
            metalness={0.3}
            flatShading
          />
        </mesh>
      </group>
      <mesh ref={shellRef} rotation={[0.2, 0, 0.4]}>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshBasicMaterial color="#5eead4" wireframe transparent opacity={0.18} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.3, 0]}>
        <torusGeometry args={[1.34, 0.006, 8, 96]} />
        <meshBasicMaterial color="#5eead4" transparent opacity={0.28} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.45, 24, 24]} />
        <meshBasicMaterial color="#14b8a6" transparent opacity={0.035} depthWrite={false} />
      </mesh>
    </group>
  )
}

function SceneRig({
  reduceMotion,
  convergenceRef,
}: {
  reduceMotion: boolean
  convergenceRef: RefObject<number>
}) {
  const rigRef = useRef<THREE.Group>(null)
  const target = useRef({ x: 0, y: 0 })

  useFrame((state, delta) => {
    if (reduceMotion || !rigRef.current) return
    target.current.x = THREE.MathUtils.clamp(state.pointer.y * 0.13, -0.15, 0.15)
    target.current.y = THREE.MathUtils.clamp(state.pointer.x * 0.2, -0.22, 0.22)
    const damp = 1 - Math.exp(-delta * 2.8)
    rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, target.current.x + 0.08, damp)
    rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, target.current.y, damp)
  })

  return (
    <group ref={rigRef} rotation={[0.08, 0, -0.05]}>
      <ProductCore reduceMotion={reduceMotion} convergenceRef={convergenceRef} />
      {ORBITAL_NODES.map((node) => (
        <OrbitalSystem
          key={node.label}
          config={node}
          reduceMotion={reduceMotion}
          convergenceRef={convergenceRef}
        />
      ))}
    </group>
  )
}

interface ProductCoreSceneProps {
  convergenceRef: RefObject<number>
  onContextLost?: () => void
}

export default function ProductCoreScene({ convergenceRef, onContextLost }: ProductCoreSceneProps) {
  const reduceMotion = useReducedMotion() ?? false
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !onContextLost) return
    const handleLost = (event: Event) => {
      event.preventDefault()
      onContextLost()
    }
    canvas.addEventListener('webglcontextlost', handleLost)
    return () => canvas.removeEventListener('webglcontextlost', handleLost)
  }, [onContextLost])

  return (
    <Canvas
      ref={canvasRef}
      frameloop={reduceMotion ? 'demand' : 'always'}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.55, 6.6], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.55} color="#d5dde9" />
      <directionalLight position={[4, 5, 4]} intensity={1.6} color="#faf9f6" />
      <directionalLight position={[-4, -2, -3]} intensity={0.8} color="#14b8a6" />
      <SceneRig reduceMotion={reduceMotion} convergenceRef={convergenceRef} />
    </Canvas>
  )
}
