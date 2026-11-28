import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { orbitCards } from '../data/orbitCards'

function makeCardTexture(card) {
  const canvas = document.createElement('canvas')
  canvas.width = 768
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  const [bg, fg, accent] = card.colors

  // Shared base for every card
  ctx.fillStyle = bg
  roundRect(ctx, 0, 0, 768, 512, 36)
  ctx.fill()

  const wash = ctx.createLinearGradient(0, 0, 768, 512)
  wash.addColorStop(0, '#FF7AB655')
  wash.addColorStop(0.35, '#4CC9F033')
  wash.addColorStop(0.7, '#B388FF44')
  wash.addColorStop(1, '#FFD60A22')
  ctx.fillStyle = wash
  roundRect(ctx, 0, 0, 768, 512, 36)
  ctx.fill()

  const sheen = ctx.createRadialGradient(180, 120, 20, 180, 120, 420)
  sheen.addColorStop(0, 'rgba(255,255,255,0.18)')
  sheen.addColorStop(1, 'transparent')
  ctx.fillStyle = sheen
  roundRect(ctx, 0, 0, 768, 512, 36)
  ctx.fill()

  ctx.fillStyle = accent
  roundRect(ctx, 36, 36, 150, 40, 20)
  ctx.fill()
  ctx.fillStyle = '#160f22'
  ctx.font = '600 20px Sora, sans-serif'
  ctx.fillText(card.tag.toUpperCase(), 52, 63)

  ctx.fillStyle = fg
  ctx.font = '700 42px "Exo 2", sans-serif'
  wrapText(ctx, card.title, 36, 160, 690, 48)

  ctx.fillStyle = 'rgba(248, 244, 255, 0.78)'
  ctx.font = '500 24px Sora, sans-serif'
  wrapText(ctx, card.subtitle, 36, 320, 690, 32)

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)'
  ctx.lineWidth = 2
  roundRect(ctx, 12, 12, 744, 488, 30)
  ctx.stroke()

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ')
  let line = ''
  let yy = y
  for (let n = 0; n < words.length; n += 1) {
    const test = `${line}${words[n]} `
    if (ctx.measureText(test).width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, yy)
      line = `${words[n]} `
      yy += lineHeight
    } else {
      line = test
    }
  }
  ctx.fillText(line.trim(), x, yy)
}

function fibonacciSphere(count, radius) {
  const pts = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  // Keep cards in a mid belt so poles never clip off-screen
  for (let i = 0; i < count; i += 1) {
    const t = count === 1 ? 0.5 : i / (count - 1)
    const y = (1 - t * 2) * 0.42
    const r = Math.sqrt(Math.max(0.18, 1 - y * y))
    const theta = golden * i
    pts.push({
      position: [
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius,
      ],
      index: i,
    })
  }
  return pts
}

const _scale = new THREE.Vector3()
const _focus = new THREE.Vector3(0, -0.15, 2.55)
const _focusMobile = new THREE.Vector3(0, -0.35, 2.35)
const _home = new THREE.Vector3()
const _hue = new THREE.Color()

function RainbowLights({ reduced }) {
  const a = useRef()
  const b = useRef()
  const c = useRef()
  const d = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (reduced) {
      a.current?.color.setHSL(0.95, 0.75, 0.58)
      b.current?.color.setHSL(0.55, 0.8, 0.55)
      c.current?.color.setHSL(0.12, 0.85, 0.55)
      d.current?.color.setHSL(0.33, 0.7, 0.5)
      return
    }
    if (a.current) {
      a.current.color.setHSL((t * 0.08) % 1, 0.85, 0.58)
      a.current.position.x = Math.sin(t * 0.35) * 3.2
      a.current.position.y = Math.cos(t * 0.28) * 1.6 + 0.4
      a.current.intensity = 1.1 + Math.sin(t * 1.4) * 0.35
    }
    if (b.current) {
      b.current.color.setHSL((t * 0.08 + 0.33) % 1, 0.85, 0.55)
      b.current.position.x = Math.cos(t * 0.42) * -3.4
      b.current.position.y = Math.sin(t * 0.31) * 1.8
      b.current.intensity = 0.95 + Math.cos(t * 1.2) * 0.3
    }
    if (c.current) {
      c.current.color.setHSL((t * 0.08 + 0.66) % 1, 0.9, 0.56)
      c.current.position.x = Math.sin(t * 0.22 + 1.2) * 2.4
      c.current.position.z = Math.cos(t * 0.27) * 2.8 + 1
      c.current.intensity = 1.05 + Math.sin(t * 1.7 + 0.5) * 0.4
    }
    if (d.current) {
      _hue.setHSL((t * 0.12 + 0.18) % 1, 0.8, 0.6)
      d.current.color.copy(_hue)
      d.current.intensity = 0.55 + Math.sin(t * 0.9) * 0.2
    }
  })

  return (
    <>
      <pointLight ref={a} position={[3, 1.2, 2]} intensity={1.1} distance={14} decay={2} />
      <pointLight ref={b} position={[-3.2, 0.8, 1.5]} intensity={0.95} distance={14} decay={2} />
      <pointLight ref={c} position={[0.5, -0.6, 3]} intensity={1.05} distance={12} decay={2} />
      <pointLight ref={d} position={[0, 2.4, -2]} intensity={0.55} distance={16} decay={2} />
      <directionalLight position={[-4, 3, -2]} intensity={0.35} color="#ff9ad5" />
    </>
  )
}

function OrbitCard({ card, position, index, hoveredId, focusedId, onHover, onSelect, reduced, pickRef, mobile }) {
  const mesh = useRef()
  const texture = useMemo(() => makeCardTexture(card), [card])
  const isHovered = hoveredId === card.id
  const isFocused = focusedId === card.id
  const isDim = focusedId && focusedId !== card.id

  useFrame((state) => {
    if (!mesh.current) return
    const t = state.clock.elapsedTime
    const targetScale = isFocused ? (mobile ? 1.28 : 1.35) : isHovered ? 1.12 : 1
    _scale.set(targetScale, targetScale, targetScale)
    mesh.current.scale.lerp(_scale, 0.12)

    if (!focusedId && !reduced) {
      mesh.current.position.y = position[1] + Math.sin(t * 0.7 + index) * 0.04
    }

    if (isFocused) {
      mesh.current.position.lerp(mobile ? _focusMobile : _focus, 0.08)
      mesh.current.lookAt(0, mobile ? -0.35 : 0.05, 8)
    } else {
      _home.set(position[0], position[1], position[2])
      mesh.current.position.lerp(_home, focusedId ? 0.06 : 0.1)
      mesh.current.lookAt(0, mesh.current.position.y * 0.1, 8)
    }

    const mat = mesh.current.material
    mat.opacity = THREE.MathUtils.lerp(mat.opacity, isDim ? 0.28 : 1, 0.1)
  })

  return (
    <mesh
      ref={mesh}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover(card.id)
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        onHover(null)
        document.body.style.cursor = 'auto'
      }}
      onClick={(e) => {
        e.stopPropagation()
        pickRef.current = true
        onSelect(card)
      }}
    >
      <planeGeometry args={[1.55, 1.05]} />
      <meshStandardMaterial
        map={texture}
        roughness={0.45}
        metalness={0.05}
        transparent
        opacity={1}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

function OrbitGroup({
  reduced,
  hoveredId,
  focusedId,
  onHover,
  onSelect,
  dragRef,
  pickRef,
}) {
  const group = useRef()
  const { size } = useThree()
  const mobile = size.width < 780
  const points = useMemo(
    () => fibonacciSphere(orbitCards.length, mobile ? 2.05 : 2.35),
    [mobile],
  )
  const scaleTarget = useRef(new THREE.Vector3(1, 1, 1))
  const posTarget = useRef(new THREE.Vector3(0, 0.05, 0))

  useFrame((_, delta) => {
    if (!group.current) return
    // Sit cards in the clear mid-screen band on phones (below headline, above dock)
    posTarget.current.set(0, mobile ? -0.55 : 0.05, 0)
    group.current.position.lerp(posTarget.current, 0.1)
    if (focusedId) return
    const auto = reduced ? 0 : 0.08
    group.current.rotation.y += (dragRef.current.vx + auto) * delta
    dragRef.current.vx *= 0.92
    // Soft tilt only — keep the constellation centered in frame
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      dragRef.current.tiltX * (mobile ? 0.04 : 0.08),
      4,
      delta,
    )
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, 0, 3, delta)
    const s = mobile ? 0.78 : 1
    scaleTarget.current.set(s, s, s)
    group.current.scale.lerp(scaleTarget.current, 0.08)
  })

  return (
    <group ref={group} position={[0, mobile ? -0.55 : 0.05, 0]}>
      {orbitCards.map((card, i) => (
        <OrbitCard
          key={card.id}
          card={card}
          index={i}
          position={points[i].position}
          hoveredId={hoveredId}
          focusedId={focusedId}
          onHover={onHover}
          onSelect={onSelect}
          reduced={reduced}
          pickRef={pickRef}
          mobile={mobile}
        />
      ))}
    </group>
  )
}

function CameraRig({ mouse, reduced }) {
  const { size } = useThree()
  const mobile = size.width < 780

  useFrame((state, delta) => {
    const lookY = mobile ? -0.45 : 0.05
    const baseZ = mobile ? 8.2 : 7.6
    if (reduced) {
      state.camera.position.x = 0
      state.camera.position.y = lookY
      state.camera.position.z = baseZ
      state.camera.lookAt(0, lookY, 0)
      return
    }
    const x = mouse.current.x * (mobile ? 0.1 : 0.18)
    const y = mouse.current.y * (mobile ? 0.06 : 0.1)
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, x, 3, delta)
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, lookY + y, 3, delta)
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, baseZ, 3, delta)
    state.camera.lookAt(0, lookY, 0)
  })
  return null
}

export default function OrbitScene({
  reduced,
  hoveredId,
  focusedId,
  onHover,
  onSelect,
  onClearFocus,
}) {
  const mouse = useRef({ x: 0, y: 0 })
  const dragRef = useRef({ active: false, lastX: 0, vx: 0, tiltX: 0 })
  const pickRef = useRef(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReady(true)
  }, [])

  if (!ready) return <div className="orbit-canvas orbit-canvas--fallback" />

  return (
    <div
      className="orbit-canvas"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        mouse.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
        mouse.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
        dragRef.current.tiltX = mouse.current.y
        if (dragRef.current.active) {
          const dx = e.clientX - dragRef.current.lastX
          dragRef.current.vx += dx * 0.004
          dragRef.current.lastX = e.clientX
        }
      }}
      onPointerDown={(e) => {
        dragRef.current.active = true
        dragRef.current.lastX = e.clientX
      }}
      onPointerUp={() => {
        dragRef.current.active = false
      }}
      onPointerLeave={() => {
        dragRef.current.active = false
        document.body.style.cursor = 'auto'
      }}
      onWheel={(e) => {
        // Keep wheel free for scrolling open detail panels
        if (focusedId) return
        dragRef.current.vx += e.deltaY * 0.0012
      }}
      onClick={() => {
        if (pickRef.current) {
          pickRef.current = false
          return
        }
        if (focusedId) onClearFocus?.()
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.05, 7.6], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.72} />
        <directionalLight position={[4, 6, 4]} intensity={0.95} color="#ffffff" />
        <RainbowLights reduced={reduced} />
        <OrbitGroup
          reduced={reduced}
          hoveredId={hoveredId}
          focusedId={focusedId}
          onHover={onHover}
          onSelect={onSelect}
          dragRef={dragRef}
          pickRef={pickRef}
        />
        <ContactShadows position={[0, -2.6, 0]} opacity={0.18} scale={18} blur={2.8} far={6} color="#1a1a1a" />
        <CameraRig mouse={mouse} reduced={reduced} />
      </Canvas>
    </div>
  )
}
