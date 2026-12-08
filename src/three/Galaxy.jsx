import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Billboard, Text } from '@react-three/drei'
import * as THREE from 'three'
import { projects, wings } from '../data'
import { uiStore, useUI } from '../store'
import { DISPLAY, MONO } from './fonts'
import { t as tx } from '../i18n'

// Les projets phares jaillissent en hologrammes autour du noyau Atlas
// quand on clique dessus (vue « galaxy »).
export const HOLO = new THREE.Vector3(1.75, 1.32, -0.05)

const edge = new THREE.EdgesGeometry(new THREE.PlaneGeometry(0.5, 0.3))
const tmp = new THREE.Vector3()

function Card({ p, i, n, onPick }) {
  const g = useRef()
  const mat = useRef()
  const [hover, setHover] = useState(false)
  const color = wings[p.wing]?.color || '#A9A7D6'
  const tier = i % 2
  useFrame((s, dt) => {
    if (!g.current) return
    const on = uiStore.get().view === 'galaxy'
    const t = s.clock.elapsedTime * 0.12
    const a = (i / n) * Math.PI * 2 + t
    const r = on ? 1.3 + tier * 0.22 : 0.05
    tmp.set(Math.sin(a) * r, (tier ? 0.24 : -0.12) + Math.sin(t * 3 + i) * 0.03, Math.cos(a) * r * 0.75)
    g.current.position.lerp(tmp, 1 - Math.exp(-dt * (on ? 2.2 : 5)))
    const k = on ? (hover ? 1.15 : 1) : 0.001
    g.current.scale.setScalar(THREE.MathUtils.lerp(g.current.scale.x, k, 1 - Math.exp(-dt * 5)))
    g.current.visible = g.current.scale.x > 0.01
    if (mat.current) mat.current.opacity = hover ? 0.3 : 0.1
  })
  const [title] = p.title.split(' — ')
  return (
    <group ref={g} scale={0.001}>
      <Billboard>
        <group
          onClick={(e) => {
            e.stopPropagation()
            onPick(p)
          }}
          onPointerOver={(e) => {
            e.stopPropagation()
            setHover(true)
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            setHover(false)
            document.body.style.cursor = ''
          }}
        >
          <mesh>
            <planeGeometry args={[0.5, 0.3]} />
            <meshBasicMaterial ref={mat} color={color} transparent opacity={0.1} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
          </mesh>
          <lineSegments geometry={edge}>
            <lineBasicMaterial color={color} toneMapped={false} />
          </lineSegments>
          <Text font={MONO} fontSize={0.026} color={color} position={[-0.22, 0.11, 0.002]} anchorX="left" anchorY="middle">
            {`#${p.id.slice(0, 3).toUpperCase()} · ${p.short || ''}`.slice(0, 32)}
            <meshBasicMaterial color={color} toneMapped={false} />
          </Text>
          <Text font={DISPLAY} fontSize={0.042} color="#ffffff" position={[-0.22, 0.0, 0.002]} anchorX="left" anchorY="middle" maxWidth={0.44} lineHeight={1.05}>
            {title}
          </Text>
          <Text font={MONO} fontSize={0.022} color="#c9c4ba" position={[-0.22, -0.11, 0.002]} anchorX="left" anchorY="middle" maxWidth={0.44}>
            {hover ? tx('ouvrir le dossier →', 'open the file →') : (p.tags || []).slice(0, 3).join(' · ')}
          </Text>
        </group>
      </Billboard>
    </group>
  )
}

export default function Galaxy() {
  const view = useUI((s) => s.view)
  const list = useMemo(() => {
    const f = projects.filter((p) => p.flagship)
    return f.length >= 6 ? f : projects.slice(0, 8)
  }, [])
  const ring = useRef()
  useFrame((s) => {
    if (ring.current) ring.current.rotation.z = Math.sin(s.clock.elapsedTime * 0.3) * 0.04
  })
  const pick = (p) => uiStore.set({ view: 'screen', launch: { app: 'projects', props: { select: p.id }, n: Date.now() } })
  return (
    <group position={HOLO} ref={ring}>
      {list.map((p, i) => (
        <Card key={p.id} p={p} i={i} n={list.length} onPick={pick} />
      ))}
      {view === 'galaxy' && (
        <Billboard position={[0, 0.62, 0]}>
          <Text font={MONO} fontSize={0.04} color="#8DB59B" anchorX="center">
            {tx(`${list.length} projets phares · clique un hologramme`, `${list.length} flagship projects · click a hologram`)}
            <meshBasicMaterial color="#8DB59B" toneMapped={false} />
          </Text>
        </Billboard>
      )}
    </group>
  )
}
