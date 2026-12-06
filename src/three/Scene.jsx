import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { Suspense } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { uiStore, useUI } from '../store'
import Desk from './Desk'
import Network from './Network'
import Rig from './Rig'

export default function Scene({ high }) {
  const lamp = useUI((s) => s.lampOn)
  return (
    <Canvas
      className="scene"
      dpr={high ? [1, 2] : [1, 1.5]}
      camera={{ fov: 38, near: 0.05, far: 80, position: [0.5, 3.2, 7.7] }}
      gl={{ antialias: true, powerPreference: 'high-performance', toneMappingExposure: 1.1 }}
      onCreated={() => setTimeout(() => uiStore.set({ ready: true }), 250)}
    >
      <color attach="background" args={['#08081a']} />
      <fog attach="fog" args={['#08081a', 7, 22]} />
      <ambientLight intensity={lamp ? 0.5 : 0.22} color={lamp ? '#d9d2ff' : '#8B84FF'} />
      <directionalLight position={[3, 6, 4]} intensity={lamp ? 1.1 : 0.6} color={lamp ? '#ffe9cc' : '#c9c4ff'} />
      <pointLight position={[-3, 2.5, 1.5]} intensity={12} distance={9} color="#5BE3A9" />
      <pointLight position={[3.2, 2.2, 0.5]} intensity={3} distance={6} color="#E8C48A" />
      <Suspense fallback={null}>
        <Desk high={high} />
        {/* Éclairage d'ambiance procédural (aucun fichier HDR à télécharger) */}
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={2.2} color="#6C63FF" position={[-4, 2, 2]} scale={[3, 5, 1]} rotation-y={Math.PI / 2.8} />
          <Lightformer form="rect" intensity={1.6} color="#5BE3A9" position={[4, 2, 1]} scale={[3, 5, 1]} rotation-y={-Math.PI / 2.4} />
          <Lightformer form="ring" intensity={1.2} color="#ffffff" position={[0, 5, 3]} scale={3} rotation-x={Math.PI / 2} />
          <Lightformer form="rect" intensity={0.8} color="#E8C48A" position={[0, 1, 5]} scale={[6, 1, 1]} rotation-y={Math.PI} />
        </Environment>
        <Network count={high ? 260 : 120} radius={[3, 9]} center={[0, 3.2, -10]} link={2.2} />
      </Suspense>
      <Rig />
      {high && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur intensity={0.75} luminanceThreshold={0.7} luminanceSmoothing={0.2} />
          <Vignette offset={0.25} darkness={0.7} />
        </EffectComposer>
      )}
    </Canvas>
  )
}
