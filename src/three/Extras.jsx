import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { uiStore, useUI } from '../store'
import { t as tx } from '../i18n'

const shell = new THREE.MeshPhysicalMaterial({ color: '#1b1a36', roughness: 0.35, metalness: 0.3, clearcoat: 1 })
const glow = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false })
const green = glow('#5BE3A9')
const violet = glow('#8B84FF')
const ink = glow('#0b0b1d')
const paperMat = new THREE.MeshStandardMaterial({ color: '#f4f3ff', roughness: 0.8 })

function useHover() {
  const [h, setH] = useState(false)
  return [
    h,
    {
      onPointerOver: (e) => {
        e.stopPropagation()
        setH(true)
        document.body.style.cursor = 'pointer'
      },
      onPointerOut: () => {
        setH(false)
        document.body.style.cursor = ''
      },
    },
  ]
}

// Imprimante : une feuille sort, puis le CV s'ouvre dans l'écran.
export function Printer({ position }) {
  const paper = useRef()
  const [printing, setPrinting] = useState(0)
  const [hover, hp] = useHover()
  const view = useUI((s) => s.view)
  useFrame((_, dt) => {
    if (!paper.current) return
    const target = printing ? 0.2 : 0
    paper.current.position.z = THREE.MathUtils.lerp(paper.current.position.z, 0.02 + target, 1 - Math.exp(-dt * 2.5))
    paper.current.visible = paper.current.position.z > 0.03
  })
  useEffect(() => {
    if (!printing) return
    const a = setTimeout(() => uiStore.set({ view: 'screen', launch: { app: 'cv', n: Date.now() } }), 1300)
    const b = setTimeout(() => setPrinting(0), 4000)
    return () => (clearTimeout(a), clearTimeout(b))
  }, [printing])
  return (
    <group position={position} rotation-y={-0.35} onClick={(e) => (e.stopPropagation(), setPrinting(Date.now()))} {...hp}>
      <RoundedBox args={[0.34, 0.11, 0.24]} radius={0.02} smoothness={3} material={shell} position={[0, 0.055, 0]} />
      <mesh material={ink} position={[0, 0.112, -0.02]}>
        <boxGeometry args={[0.26, 0.004, 0.12]} />
      </mesh>
      <mesh material={printing ? green : violet} position={[0.12, 0.112, 0.08]}>
        <sphereGeometry args={[0.008, 12, 12]} />
      </mesh>
      <mesh material={green} position={[0, 0.06, 0.121]}>
        <boxGeometry args={[0.24, 0.004, 0.002]} />
      </mesh>
      <mesh ref={paper} material={paperMat} position={[0, 0.062, 0.02]} rotation-x={-Math.PI / 2 + 0.12} visible={false}>
        <planeGeometry args={[0.2, 0.26]} />
      </mesh>
      {hover && view === 'desk' && (
        <Html position={[0, 0.3, 0]} center className="obj-tip" zIndexRange={[20, 0]}>
          <span>{printing ? tx('Impression…', 'Printing…') : tx('Imprimer mon CV 🖨', 'Print my résumé 🖨')}</span>
        </Html>
      )}
    </group>
  )
}

const TIPS = [
  tx('Psst… 3 flags YK{…} sont cachés dans ce site.', 'Psst… 3 YK{…} flags are hidden in this site.'),
  tx('Clique le noyau Atlas : les projets sortent en hologrammes.', 'Click the Atlas core: projects pop out as holograms.'),
  tx('Pressé ? Lance la visite recruteur de 30 s.', 'In a hurry? Take the 30 s recruiter tour.'),
  tx("L'imprimante sort mon CV en PDF.", 'The printer prints my résumé as a PDF.'),
  tx('Indice : ↑↑↓↓←→←→ B A', 'Hint: ↑↑↓↓←→←→ B A'),
  tx('Tape `snake` dans le terminal pour une partie.', 'Type `snake` in the terminal for a game.'),
]

// YAK-bot incarné : petit robot flottant qui donne des astuces.
export function YakBot({ position }) {
  const g = useRef()
  const eyes = useRef()
  const [hover, hp] = useHover()
  const [tip, setTip] = useState(0)
  const view = useUI((s) => s.view)
  const ready = useUI((s) => s.ready)
  const cine = useUI((s) => s.cine)
  useEffect(() => {
    const id = setInterval(() => setTip((t) => t + 1), 6500)
    return () => clearInterval(id)
  }, [])
  useFrame((s) => {
    const t = s.clock.elapsedTime
    if (g.current) {
      g.current.position.y = position[1] + Math.sin(t * 1.6) * 0.035
      g.current.rotation.y = Math.sin(t * 0.5) * 0.4
    }
    if (eyes.current) eyes.current.scale.y = Math.sin(t * 2.3) > 0.97 ? 0.1 : 1
  })
  const talk = () => {
    const fab = document.getElementById('yak-fab')
    if (fab) fab.click()
    else uiStore.set({ view: 'screen', launch: { app: 'contact', n: Date.now() } })
  }
  return (
    <group ref={g} position={position} onClick={(e) => (e.stopPropagation(), talk())} {...hp}>
      <mesh material={shell} scale={hover ? 1.08 : 1}>
        <sphereGeometry args={[0.09, 32, 32]} />
      </mesh>
      <mesh material={ink} position={[0, 0.005, 0.07]} scale={[1, 0.7, 0.5]}>
        <sphereGeometry args={[0.06, 24, 24]} />
      </mesh>
      <group ref={eyes} position={[0, 0.01, 0.1]}>
        {[-0.022, 0.022].map((x) => (
          <mesh key={x} material={green} position={[x, 0, 0]}>
            <sphereGeometry args={[0.011, 12, 12]} />
          </mesh>
        ))}
      </group>
      <mesh material={violet} position={[0, 0.12, 0]}>
        <sphereGeometry args={[0.012, 12, 12]} />
      </mesh>
      <mesh material={shell} position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.003, 0.003, 0.04]} />
      </mesh>
      <pointLight color="#5BE3A9" intensity={0.6} distance={0.8} position={[0, 0, 0.2]} />
      {view === 'desk' && ready && !cine && (
        <Html position={[0.12, 0.16, 0]} className="yak-bubble" zIndexRange={[20, 0]}>
          <div key={tip}>{hover ? tx('Clique pour me parler 💬', 'Click to talk to me 💬') : TIPS[tip % TIPS.length]}</div>
        </Html>
      )}
    </group>
  )
}
