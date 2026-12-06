import { Billboard, Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { about } from '../data/content'
import { MONO_BOLD } from './fonts'

// Les trois modules [AI] [SEC] [SYS] qui orbitent autour du noyau.
export default function Modules() {
  const group = useRef()
  const items = useRef([])
  useFrame((state) => {
    const t = state.clock.elapsedTime
    items.current.forEach((m, i) => {
      if (!m) return
      const a = t * 0.25 + (i * Math.PI * 2) / 3
      m.position.set(Math.cos(a) * 3.6, Math.sin(a * 1.3 + i) * 0.6, Math.sin(a) * 3.6)
      m.children[0].rotation.y = t * 0.8 + i
      m.children[0].rotation.x = t * 0.5
    })
  })
  return (
    <group ref={group}>
      {about.modules.map((m, i) => (
        <group key={m.tag} ref={(el) => (items.current[i] = el)}>
          <mesh>
            <octahedronGeometry args={[0.32, 0]} />
            <meshStandardMaterial color="#0f0d26" emissive={m.color} emissiveIntensity={1.4} flatShading />
          </mesh>
          <Billboard position={[0, 0.62, 0]}>
            <Text font={MONO_BOLD} fontSize={0.24} color={m.color} anchorX="center" anchorY="middle" outlineWidth={0.004} outlineColor="#0E0E22">
              [{m.tag}]
            </Text>
          </Billboard>
        </group>
      ))}
    </group>
  )
}
