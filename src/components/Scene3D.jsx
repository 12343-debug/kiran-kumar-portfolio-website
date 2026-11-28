import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, Sparkles } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function OrbitCore({ mouse }) {
  const group = useRef()
  const core = useRef()
  const shell = useRef()
  const ringA = useRef()
  const ringB = useRef()
  const ringC = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (!group.current) return

    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, mouse.current.x * 0.55, 0.05)
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, mouse.current.y * 0.35, 0.05)
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, mouse.current.x * 0.25, 0.04)
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, mouse.current.y * 0.15, 0.04)

    if (core.current) core.current.rotation.y = t * 0.22
    if (shell.current) shell.current.rotation.y = -t * 0.12
    if (ringA.current) ringA.current.rotation.z = t * 0.35
    if (ringB.current) {
      ringB.current.rotation.x = t * 0.28
      ringB.current.rotation.y = t * 0.15
    }
    if (ringC.current) ringC.current.rotation.y = -t * 0.4
  })

  const nodes = useMemo(() => {
    const items = []
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2
      items.push({
        key: i,
        position: [Math.cos(a) * 1.55, Math.sin(a * 1.3) * 0.35, Math.sin(a) * 1.55],
        scale: 0.045 + (i % 3) * 0.015,
      })
    }
    return items
  }, [])

  return (
    <Float speed={1.05} rotationIntensity={0.18} floatIntensity={0.35}>
      <group ref={group}>
        <mesh ref={core} scale={1.05}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#1a1c22"
            roughness={0.28}
            metalness={0.92}
            flatShading
          />
        </mesh>

        <mesh ref={shell} scale={1.08}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#FF5F1F"
            wireframe
            transparent
            opacity={0.28}
            emissive="#FF5F1F"
            emissiveIntensity={0.55}
          />
        </mesh>

        <mesh scale={0.42}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color="#FF7A3D"
            emissive="#FF5F1F"
            emissiveIntensity={1.6}
            roughness={0.2}
            metalness={0.4}
          />
        </mesh>

        <mesh ref={ringA} rotation={[Math.PI / 2.15, 0.2, 0]} scale={1.45}>
          <torusGeometry args={[1.05, 0.018, 16, 128]} />
          <meshStandardMaterial color="#FF5F1F" emissive="#FF5F1F" emissiveIntensity={0.7} metalness={0.7} roughness={0.25} />
        </mesh>

        <mesh ref={ringB} rotation={[0.7, 0.4, 0.2]} scale={1.7}>
          <torusGeometry args={[1.05, 0.01, 12, 140]} />
          <meshStandardMaterial color="#f4f6fa" transparent opacity={0.45} metalness={0.5} roughness={0.3} />
        </mesh>

        <mesh ref={ringC} rotation={[1.2, -0.3, 0.5]} scale={1.95}>
          <torusGeometry args={[1.05, 0.006, 12, 160]} />
          <meshStandardMaterial color="#FF5F1F" transparent opacity={0.35} emissive="#FF5F1F" emissiveIntensity={0.35} />
        </mesh>

        {nodes.map((n) => (
          <mesh key={n.key} position={n.position} scale={n.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color="#FF5F1F" emissive="#FF5F1F" emissiveIntensity={0.9} metalness={0.6} />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

function SceneContent({ mouse }) {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 3, 2]} intensity={1.35} color="#ffffff" />
      <directionalLight position={[-3, -2, -2]} intensity={0.45} color="#6b7cff" />
      <pointLight position={[0, 0.2, 2.2]} intensity={2.2} color="#FF5F1F" distance={8} />
      <pointLight position={[-2.5, 1.5, -1]} intensity={0.7} color="#ffffff" />
      <OrbitCore mouse={mouse} />
      <Sparkles count={55} scale={7} size={2.2} speed={0.35} opacity={0.45} color="#FF5F1F" />
      <ContactShadows position={[0, -1.85, 0]} opacity={0.55} scale={16} blur={3.2} far={5} color="#000000" />
    </>
  )
}

export default function Scene3D({ reduced }) {
  const mouse = useRef({ x: 0, y: 0 })
  if (reduced) return <div className="scene3d scene3d--fallback" aria-hidden="true" />

  return (
    <div
      className="scene3d"
      aria-hidden="true"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        mouse.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
        mouse.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      }}
    >
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0.15, 4.6], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <SceneContent mouse={mouse} />
      </Canvas>
    </div>
  )
}
