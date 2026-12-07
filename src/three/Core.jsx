import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { live } from '../store'

// Le noyau Atlas : l'étoile du favicon (deux cubes tournés à 45°) en 3D,
// un cœur facetté lumineux, et des anneaux de « scan ».
export default function Core({ position = [0, 0, 0], scale = 1, calm = false }) {
  const group = useRef()
  const inner = useRef()
  const ringA = useRef()
  const ringB = useRef()
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(2.2, 2.2, 2.2)), [])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const g = group.current
    if (!g) return
    const speed = calm ? 0.12 : 0.22
    g.rotation.y += dt * speed
    // Le noyau suit légèrement la souris.
    g.rotation.x += (live.mouse.y * 0.35 - g.rotation.x) * 0.04
    g.rotation.z += (-live.mouse.x * 0.2 - g.rotation.z) * 0.04
    const pulse = 1 + Math.sin(t * 1.6) * 0.04
    inner.current.scale.setScalar(pulse)
    inner.current.rotation.x = t * 0.3
    ringA.current.rotation.z = t * 0.4
    ringB.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.5) * 0.3
    ringB.current.rotation.z = -t * 0.3
  })

  return (
    <group position={position} scale={scale}>
      <group ref={group}>
        <lineSegments geometry={edges}>
          <lineBasicMaterial color="#8B84FF" toneMapped={false} />
        </lineSegments>
        <lineSegments geometry={edges} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <lineBasicMaterial color="#6C63FF" toneMapped={false} transparent opacity={0.85} />
        </lineSegments>
        <lineSegments geometry={edges} rotation={[0, 0, Math.PI / 4]} scale={0.72}>
          <lineBasicMaterial color="#5BE3A9" toneMapped={false} transparent opacity={0.6} />
        </lineSegments>
        <mesh ref={inner}>
          <icosahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial color="#1a1640" emissive="#6C63FF" emissiveIntensity={1.6} flatShading roughness={0.3} metalness={0.6} />
        </mesh>
        <mesh scale={0.74}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#5BE3A9" wireframe transparent opacity={0.35} toneMapped={false} />
        </mesh>
      </group>
      <mesh ref={ringA}>
        <torusGeometry args={[2.25, 0.012, 8, 128]} />
        <meshBasicMaterial color="#5BE3A9" toneMapped={false} transparent opacity={0.7} />
      </mesh>
      <mesh ref={ringB}>
        <torusGeometry args={[2.6, 0.008, 8, 128, Math.PI * 1.4]} />
        <meshBasicMaterial color="#E8C48A" toneMapped={false} transparent opacity={0.6} />
      </mesh>
      <pointLight color="#6C63FF" intensity={30 * scale * scale} distance={14 * scale} />
    </group>
  )
}
