import { CityWindow } from './Living'
import Galaxy from './Galaxy'
import { Printer, YakBot } from './Extras'
import { ContactShadows, Html, MeshReflectorMaterial, RoundedBox, Sparkles, Text } from '@react-three/drei'
import { RoundedBoxGeometry } from 'three-stdlib'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import OS from '../os/OS'
import { uiStore, useUI } from '../store'
import Core from './Core'
import Modules from './Modules'
import { DISPLAY, MONO } from './fonts'
import { t as tx } from '../i18n'

// Dimensions de l'écran : 16:10, l'OS est rendu en 1280×800 px.
export const SCREEN = { w: 2.24, h: 1.4, center: new THREE.Vector3(0, 1.62, -0.42) }
const OS_PX = 1280
// drei <Html transform> : 1 unité = 40 px par défaut → échelle pour remplir l'écran.
const OS_SCALE = SCREEN.w / (OS_PX / 40)

// Matériaux : aluminium anodisé sombre, plateau mat, or des trophées.
const dark = new THREE.MeshStandardMaterial({ color: '#1c1d21', roughness: 0.38, metalness: 0.85 })
const darker = new THREE.MeshStandardMaterial({ color: '#0e0f11', roughness: 0.3, metalness: 0.9 })
const deskMat = new THREE.MeshPhysicalMaterial({ color: '#1a1b1e', roughness: 0.55, metalness: 0.1, clearcoat: 0.6, clearcoatRoughness: 0.35 })
const gold = new THREE.MeshStandardMaterial({ color: '#E2A64B', roughness: 0.28, metalness: 1, emissive: '#7a5520', emissiveIntensity: 0.55 })
const keyGeo = new RoundedBoxGeometry(0.078, 0.03, 0.078, 2, 0.012)


// Ouvre une app de l'OS : zoom sur l'écran puis lancement.
export const launch = (app, props) => uiStore.set({ view: 'screen', launch: { app, props, n: Date.now() } })

// Objet du bureau cliquable : léger grossissement et étiquette au survol.
function Clickable({ label, onClick, tipY = 0.4, position, children }) {
  const [hover, setHover] = useState(false)
  const g = useRef()
  useFrame(() => {
    if (!g.current) return
    const k = hover ? 1.07 : 1
    g.current.scale.setScalar(THREE.MathUtils.lerp(g.current.scale.x, k, 0.2))
  })
  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation()
        document.body.style.cursor = ''
        onClick()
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
      <group ref={g}>{children}</group>
      {hover && uiStore.get().view === 'desk' && (
        <Html center position={[0, tipY, 0]} className="obj-tip" zIndexRange={[40, 30]}>
          <span>{label}</span>
        </Html>
      )}
    </group>
  )
}

function Lamp() {
  const on = useUI((s) => s.lampOn)
  return (
    <Clickable label={on ? tx('Éteindre la lampe', 'Turn the lamp off') : tx('Allumer la lampe', 'Turn the lamp on')} onClick={() => uiStore.set({ lampOn: !uiStore.get().lampOn })} position={[-1.95, 0.79, -0.5]} tipY={0.85}>
      <mesh material={darker} position={[0, 0.015, 0]}>
        <cylinderGeometry args={[0.12, 0.14, 0.03, 32]} />
      </mesh>
      <mesh material={dark} position={[0.06, 0.26, 0]} rotation-z={-0.25}>
        <cylinderGeometry args={[0.012, 0.012, 0.5, 12]} />
      </mesh>
      <mesh material={dark} position={[0.25, 0.55, 0]} rotation-z={1.0}>
        <cylinderGeometry args={[0.012, 0.012, 0.42, 12]} />
      </mesh>
      <group position={[0.42, 0.63, 0]} rotation-z={-0.5}>
        <mesh material={darker}>
          <coneGeometry args={[0.11, 0.16, 32, 1, true]} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshBasicMaterial color={on ? '#ffe2b0' : '#2a2a2e'} toneMapped={!on} />
        </mesh>
        {on && <spotLight color="#ffd59a" intensity={7} distance={4} angle={0.9} penumbra={0.8} position={[0, -0.06, 0]} target-position={[0.4, -1.4, 0.4]} />}
        {on && <pointLight color="#ffcf8a" intensity={2.5} distance={3} position={[0, -0.1, 0]} />}
      </group>
    </Clickable>
  )
}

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
      <RoundedBox args={[1.44, 0.035, 0.52]} radius={0.015} smoothness={3} material={darker} />
      <instancedMesh ref={onRef} args={[undefined, undefined, keys.length]}>
        <primitive object={keyGeo} attach="geometry" />
        <meshStandardMaterial color="#202126" roughness={0.45} metalness={0.3} />
      </instancedMesh>
      {/* rétroéclairage */}
      <mesh position={[0, 0.019, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1.38, 0.46]} />
        <meshBasicMaterial color="#A9A7D6" transparent opacity={0.35} toneMapped={false} />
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
      <RoundedBox args={[0.62, 0.025, 0.34]} radius={0.012} smoothness={3} material={dark} position={[0, 0.8, -0.5]} />
      <RoundedBox args={[0.12, 0.5, 0.04]} radius={0.015} smoothness={3} material={dark} position={[0, 1.04, -0.58]} rotation-x={-0.08} />
      {/* coque */}
      <RoundedBox args={[w + 0.08, h + 0.08, 0.06]} radius={0.025} smoothness={4} material={darker} position={[center.x, center.y, center.z - 0.04]} />
      {/* liseré néon */}
      <mesh position={[center.x, center.y - h / 2 - 0.052, center.z - 0.005]}>
        <boxGeometry args={[w * 0.4, 0.006, 0.006]} />
        <meshBasicMaterial color="#8DB59B" toneMapped={false} />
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
        <meshBasicMaterial color="#111214" />
      </mesh>
      <Html
        transform
        position={[center.x, center.y, center.z - 0.005]}
        scale={OS_SCALE}
        className="screen-html"
        wrapperClass="screen-wrap"
        zIndexRange={[20, 0]}
      >
        <OS mode="embedded" interactive={view === 'screen'} onEnter={() => uiStore.set({ view: 'screen' })} />
      </Html>
      <pointLight ref={glow} color="#c9b48e" distance={4} position={[center.x, center.y, center.z + 0.6]} />
    </group>
  )
}

function Mug() {
  return (
    <group>
      <mesh material={dark}>
        <cylinderGeometry args={[0.09, 0.08, 0.2, 24, 1, true]} />
      </mesh>
      <mesh position={[0.11, 0, 0]} rotation-z={Math.PI / 2} material={dark}>
        <torusGeometry args={[0.05, 0.012, 8, 16]} />
      </mesh>
      <Text font={MONO} fontSize={0.035} color="#8DB59B" position={[0, 0.02, 0.092]} anchorX="center">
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
    <group>
      <mesh material={darker} position={[0, 0.83, 0]}>
        <cylinderGeometry args={[0.2, 0.24, 0.06, 32]} />
      </mesh>
      <mesh position={[0, 0.865, 0]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.1, 0.16, 32]} />
        <meshBasicMaterial color="#8DB59B" toneMapped={false} />
      </mesh>
      {/* faisceau */}
      <mesh position={[0, 1.08, 0]}>
        <cylinderGeometry args={[0.32, 0.12, 0.44, 32, 1, true]} />
        <meshBasicMaterial color="#A9A7D6" transparent opacity={0.07} side={THREE.DoubleSide} depthWrite={false} />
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

function Room({ high }) {
  return (
    <group>
      {/* sol : reflets des néons sur desktop, mat ailleurs */}
      <mesh rotation-x={-Math.PI / 2}>
        <planeGeometry args={[40, 40]} />
        {high ? (
          <MeshReflectorMaterial resolution={512} blur={[400, 120]} mixBlur={1} mixStrength={18} roughness={0.85} depthScale={1} minDepthThreshold={0.4} maxDepthThreshold={1.3} color="#0a0918" metalness={0.6} mirror={0} />
        ) : (
          <meshStandardMaterial color="#0b0c0d" roughness={0.9} />
        )}
      </mesh>
      <gridHelper args={[40, 80, '#26272b', '#17181b']} position={[0, 0.003, 0]} />
      {/* barres lumineuses verticales derrière le bureau */}
      {[
        [-3.4, '#4a4741'],
        [3.4, '#4a4741'],
      ].map(([x, c]) => (
        <group key={x} position={[x, 1.6, -2.4]}>
          <mesh>
            <boxGeometry args={[0.04, 3.2, 0.04]} />
            <meshBasicMaterial color={c} toneMapped={false} />
          </mesh>
          <pointLight color="#E2A64B" intensity={1.2} distance={4} position={[0, 0, 0.4]} />
        </group>
      ))}
      <Sparkles count={high ? 24 : 12} scale={[8, 3.5, 5]} position={[0, 1.9, -0.5]} size={1.3} speed={0.2} opacity={0.3} color="#d9c9a8" />
      <Text font={DISPLAY} fontSize={0.16} color="#ECE7DD" fillOpacity={0.85} position={[-3.22, 2.05, -2.6]} anchorX="left" letterSpacing={0.02}>
        youssef@atlas
        <meshBasicMaterial color="#d8d2c6" toneMapped={false} />
      </Text>
      <Text font={MONO} fontSize={0.085} color="#8DB59B" position={[-3.2, 1.88, -2.6]} anchorX="left">
        {'// build | break'}
        <meshBasicMaterial color="#8DB59B" toneMapped={false} />
      </Text>
      <CityWindow />
      {/* étagère néon */}
      <mesh position={[2.45, 2.32, -2.6]}>
        <boxGeometry args={[1.4, 0.01, 0.01]} />
        <meshBasicMaterial color="#E2A64B" toneMapped={false} />
      </mesh>
      <Text font={MONO} fontSize={0.09} color="#E2A64B" position={[2.45, 2.43, -2.6]} anchorX="center">
        {tx("CSIA CTF'26 · 1ère place", "CSIA CTF'26 · 1st place")}
        <meshBasicMaterial color="#E2A64B" toneMapped={false} />
      </Text>
    </group>
  )
}

function Trophy() {
  // Coupe du CSIA CTF'26 (1ère place), en or poli.
  const pts = useMemo(
    () => [[0, 0], [0.07, 0], [0.07, 0.015], [0.025, 0.03], [0.018, 0.09], [0.03, 0.1], [0.075, 0.14], [0.085, 0.22], [0.08, 0.225]].map(([x, y]) => new THREE.Vector2(x, y)),
    [],
  )
  const ref = useRef()
  useFrame((s) => ref.current && (ref.current.rotation.y = s.clock.elapsedTime * 0.4))
  return (
    <group>
      <mesh ref={ref} material={gold}>
        <latheGeometry args={[pts, 40]} />
      </mesh>
      <pointLight color="#E2A64B" intensity={0.8} distance={0.9} position={[0.15, 0.35, 0.25]} />
      <Text font={MONO} fontSize={0.03} color="#E2A64B" position={[0, 0.28, 0]} anchorX="center">
        {"CSIA CTF'26"}
        <meshBasicMaterial color="#E2A64B" toneMapped={false} />
      </Text>
    </group>
  )
}

export default function Desk({ high = true }) {
  return (
    <group>
      <Room high={high} />
      {/* bureau */}
      <RoundedBox args={[4.6, 0.06, 1.8]} radius={0.02} smoothness={3} material={deskMat} position={[0, 0.76, 0]} />
      <ContactShadows position={[0, 0.792, 0]} scale={[4.6, 1.8]} far={0.8} blur={2.2} opacity={0.75} resolution={512} color="#000000" frames={high ? Infinity : 1} />
      <ContactShadows position={[0, 0.004, 0]} scale={9} far={1.2} blur={3} opacity={0.6} resolution={256} frames={1} />
      <mesh position={[0, 0.733, 0.9]}>
        <boxGeometry args={[4.6, 0.006, 0.006]} />
        <meshBasicMaterial color="#d8d2c6" toneMapped={false} />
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
      <Clickable label="sudo coffee ☕" onClick={() => launch('terminal', { run: 'coffee', n: Date.now() })} position={[-1.55, 0.86, 0.35]} tipY={0.25}>
        <Mug />
      </Clickable>
      <Clickable label={tx("CSIA CTF'26 · voir le palmarès", "CSIA CTF'26 · see the results")} onClick={() => launch('ctf')} position={[-1.2, 0.79, -0.25]} tipY={0.4}>
        <Trophy />
      </Clickable>
      <Clickable label={tx('Le noyau Atlas · projets en hologrammes', 'The Atlas core · projects as holograms')} onClick={() => uiStore.set({ view: uiStore.get().view === 'galaxy' ? 'desk' : 'galaxy' })} position={[1.75, 0, -0.05]} tipY={1.75}>
        <Hologram />
      </Clickable>
      <Galaxy />
      <Printer position={[1.15, 0.79, 0.32]} />
      <YakBot position={[-1.38, 1.38, 0.1]} />
      <Lamp />
    </group>
  )
}
