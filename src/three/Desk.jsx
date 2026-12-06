import { Html, Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import OS from '../os/OS'
import { uiStore, useUI } from '../store'
import Core from './Core'
import Modules from './Modules'
import { DISPLAY, MONO } from './fonts'

// Dimensions de l'écran : 16:10, l'OS est rendu en 1280×800 px.
export const SCREEN = { w: 2.24, h: 1.4, center: new THREE.Vector3(0, 1.62, -0.42) }
const OS_PX = 1280
// drei <Html transform> : 1 unité = 40 px par défaut → échelle pour remplir l'écran.
const OS_SCALE = SCREEN.w / (OS_PX / 40)

const dark = new THREE.MeshStandardMaterial({ color: '#15142b', roughness: 0.55, metalness: 0.5 })
const darker = new THREE.MeshStandardMaterial({ color: '#0c0b1d', roughness: 0.4, metalness: 0.7 })
const deskMat = new THREE.MeshStandardMaterial({ color: '#1b1936', roughness: 0.7, metalness: 0.15 })

function Keyboard() {
  const ref = useRef()
  const keys = useMemo(() => {
    const arr = []
    for (let r = 0; r < 5; r++) for (let c = 0; c < 15; c++) arr.push([-0.63 + c * 0.09, r])
    return arr
  }, [])
  const onRef = (m) => {
    if (!m || ref.current) return
    ref.current = m
    const o = new THREE.Object3D()
    keys.forEach(([x, r], i) => {
      o.position.set(x, 0.035, -0.18 + r * 0.09)
      o.updateMatrix()
      m.setMatrixAt(i, o.matrix)
    })
    m.instanceMatrix.needsUpdate = true
  }
  return (
    <group position={[0, 0.8, 0.55]}>
      <mesh material={darker}>
        <boxGeometry args={[1.42, 0.035, 0.5]} />
      </mesh>
      <instancedMesh ref={onRef} args={[undefined, undefined, keys.length]}>
        <boxGeometry args={[0.075, 0.025, 0.075]} />
        <meshStandardMaterial color="#1d1b3a" roughness={0.6} />
      </instancedMesh>
      {/* rétroéclairage */}
      <mesh position={[0, 0.019, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1.38, 0.46]} />
        <meshBasicMaterial color="#6C63FF" transparent opacity={0.35} toneMapped={false} />
      </mesh>
    </group>
  )
}

function Monitor() {
  const view = useUI((s) => s.view)
  const glow = useRef()
  useFrame((state) => {
    if (glow.current) glow.current.intensity = 6 + Math.sin(state.clock.elapsedTime * 2) * 0.6
  })
  const { w, h, center } = SCREEN
  return (
    <group>
      {/* pied */}
      <mesh material={dark} position={[0, 0.8, -0.5]}>
        <boxGeometry args={[0.6, 0.03, 0.32]} />
      </mesh>
      <mesh material={dark} position={[0, 1.02, -0.56]}>
        <boxGeometry args={[0.1, 0.44, 0.06]} />
      </mesh>
      {/* coque */}
      <mesh material={darker} position={[center.x, center.y, center.z - 0.045]}>
        <boxGeometry args={[w + 0.1, h + 0.1, 0.07]} />
      </mesh>
      {/* liseré néon */}
      <mesh position={[center.x, center.y - h / 2 - 0.052, center.z - 0.005]}>
        <boxGeometry args={[w * 0.4, 0.006, 0.006]} />
        <meshBasicMaterial color="#5BE3A9" toneMapped={false} />
      </mesh>
      {/* dalle : fond sombre sous l'OS + zone cliquable */}
      <mesh
        position={[center.x, center.y, center.z - 0.009]}
        onClick={(e) => {
          e.stopPropagation()
          uiStore.set({ view: 'screen' })
        }}
        onPointerOver={() => (document.body.style.cursor = 'pointer')}
        onPointerOut={() => (document.body.style.cursor = '')}
      >
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial color="#0E0E22" />
      </mesh>
      <Html
        transform
        position={[center.x, center.y, center.z - 0.005]}
        scale={OS_SCALE}
        className="screen-html"
        zIndexRange={[20, 0]}
      >
        <OS mode="embedded" interactive={view === 'screen'} onEnter={() => uiStore.set({ view: 'screen' })} />
      </Html>
      <pointLight ref={glow} color="#7b73ff" distance={4} position={[center.x, center.y, center.z + 0.6]} />
    </group>
  )
}

function Mug() {
  return (
    <group position={[-1.55, 0.86, 0.35]}>
      <mesh material={dark}>
        <cylinderGeometry args={[0.09, 0.08, 0.2, 24, 1, true]} />
      </mesh>
      <mesh position={[0.11, 0, 0]} rotation-z={Math.PI / 2} material={dark}>
        <torusGeometry args={[0.05, 0.012, 8, 16]} />
      </mesh>
      <Text font={MONO} fontSize={0.035} color="#5BE3A9" position={[0, 0.02, 0.092]} anchorX="center">
        {'sudo\ncoffee'}
      </Text>
    </group>
  )
}

function Hologram() {
  // Petit projecteur sur le bureau, le noyau Atlas flotte au-dessus.
  const g = useRef()
  useFrame((s) => {
    if (g.current) g.current.position.y = 1.32 + Math.sin(s.clock.elapsedTime * 1.2) * 0.03
  })
  return (
    <group position={[1.75, 0, -0.05]}>
      <mesh material={darker} position={[0, 0.83, 0]}>
        <cylinderGeometry args={[0.2, 0.24, 0.06, 32]} />
      </mesh>
      <mesh position={[0, 0.865, 0]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.1, 0.16, 32]} />
        <meshBasicMaterial color="#5BE3A9" toneMapped={false} />
      </mesh>
      {/* faisceau */}
      <mesh position={[0, 1.08, 0]}>
        <cylinderGeometry args={[0.32, 0.12, 0.44, 32, 1, true]} />
        <meshBasicMaterial color="#6C63FF" transparent opacity={0.07} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <group ref={g} position={[0, 1.32, 0]}>
        <Core scale={0.14} />
        <group scale={0.14}>
          <Modules />
        </group>
      </group>
    </group>
  )
}

function Room() {
  return (
    <group>
      {/* sol */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#0b0a1a" roughness={0.9} />
      </mesh>
      <gridHelper args={[40, 80, '#2a2560', '#16143a']} position={[0, 0.002, 0]} />
      <Text font={DISPLAY} fontSize={0.16} color="#6C63FF" position={[-2.45, 2.05, -2.6]} anchorX="right" letterSpacing={0.02}>
        youssef@atlas
        <meshBasicMaterial color="#8B84FF" toneMapped={false} />
      </Text>
      <Text font={MONO} fontSize={0.085} color="#5BE3A9" position={[-2.45, 1.88, -2.6]} anchorX="right">
        {'// build | break'}
        <meshBasicMaterial color="#5BE3A9" toneMapped={false} />
      </Text>
      {/* étagère néon */}
      <mesh position={[2.45, 2.32, -2.6]}>
        <boxGeometry args={[1.4, 0.01, 0.01]} />
        <meshBasicMaterial color="#E8C48A" toneMapped={false} />
      </mesh>
      <Text font={MONO} fontSize={0.09} color="#E8C48A" position={[2.45, 2.43, -2.6]} anchorX="center">
        {"CSIA CTF'26 · 1ère place"}
        <meshBasicMaterial color="#E8C48A" toneMapped={false} />
      </Text>
    </group>
  )
}

export default function Desk() {
  return (
    <group>
      <Room />
      {/* bureau */}
      <mesh material={deskMat} position={[0, 0.76, 0]}>
        <boxGeometry args={[4.6, 0.06, 1.8]} />
      </mesh>
      <mesh position={[0, 0.733, 0.9]}>
        <boxGeometry args={[4.6, 0.006, 0.006]} />
        <meshBasicMaterial color="#6C63FF" toneMapped={false} />
      </mesh>
      {[-2.1, 2.1].map((x) => (
        <mesh key={x} material={dark} position={[x, 0.37, 0]}>
          <boxGeometry args={[0.08, 0.74, 1.6]} />
        </mesh>
      ))}
      <Monitor />
      <Keyboard />
      <mesh material={darker} position={[1.0, 0.8, 0.6]}>
        <capsuleGeometry args={[0.04, 0.06, 4, 12]} />
      </mesh>
      <Mug />
      <Hologram />
    </group>
  )
}
