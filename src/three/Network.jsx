import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

// Un réseau de nœuds (graphe neuronal / topologie réseau) autour d'un point.
export default function Network({ count = 220, radius = [3.2, 8], center = [0, 0, 0], link = 1.9, seed = 1 }) {
  const ref = useRef()
  const { points, lines, colors } = useMemo(() => {
    let s = seed * 9301 + 49297
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
    const pts = []
    for (let i = 0; i < count; i++) {
      const u = rnd() * 2 - 1
      const th = rnd() * Math.PI * 2
      const r = radius[0] + Math.pow(rnd(), 0.7) * (radius[1] - radius[0])
      const q = Math.sqrt(1 - u * u)
      pts.push(new THREE.Vector3(q * Math.cos(th) * r, u * r * 0.7, q * Math.sin(th) * r))
    }
    const seg = []
    for (let i = 0; i < pts.length; i++) {
      let links = 0
      for (let j = i + 1; j < pts.length && links < 3; j++) {
        if (pts[i].distanceTo(pts[j]) < link) {
          seg.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z)
          links++
        }
      }
    }
    const pal = [new THREE.Color('#8B84FF'), new THREE.Color('#5BE3A9'), new THREE.Color('#6C63FF')]
    const col = new Float32Array(pts.length * 3)
    pts.forEach((_, i) => pal[i % 3].toArray(col, i * 3))
    const pg = new THREE.BufferGeometry().setFromPoints(pts)
    pg.setAttribute('color', new THREE.BufferAttribute(col, 3))
    const lg = new THREE.BufferGeometry()
    lg.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3))
    return { points: pg, lines: lg, colors: col }
  }, [count, radius, link, seed])

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y -= dt * 0.03
  })

  return (
    <group ref={ref} position={center}>
      <points geometry={points}>
        <pointsMaterial size={0.07} vertexColors sizeAttenuation toneMapped={false} />
      </points>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#6C63FF" transparent opacity={0.18} toneMapped={false} />
      </lineSegments>
    </group>
  )
}
