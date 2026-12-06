import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { Suspense } from 'react'
import { uiStore } from '../store'
import Desk from './Desk'
import Network from './Network'
import Rig from './Rig'

export default function Scene({ high }) {
  return (
    <Canvas
      className="scene"
      dpr={high ? [1, 2] : [1, 1.5]}
      camera={{ fov: 38, near: 0.05, far: 80, position: [0.5, 3.2, 7.7] }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onCreated={() => setTimeout(() => uiStore.set({ ready: true }), 250)}
    >
      <color attach="background" args={['#08081a']} />
      <fog attach="fog" args={['#08081a', 7, 22]} />
      <ambientLight intensity={0.35} color="#8B84FF" />
      <directionalLight position={[3, 6, 4]} intensity={0.6} color="#c9c4ff" />
      <pointLight position={[-3, 2.5, 1.5]} intensity={12} distance={9} color="#5BE3A9" />
      <pointLight position={[3.2, 2.2, 0.5]} intensity={3} distance={6} color="#E8C48A" />
      <Suspense fallback={null}>
        <Desk />
        <Network count={high ? 260 : 120} radius={[3, 9]} center={[0, 3.2, -10]} link={2.2} />
      </Suspense>
      <Rig />
      {high && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur intensity={0.75} luminanceThreshold={0.7} luminanceSmoothing={0.2} />
          <Vignette offset={0.25} darkness={0.75} />
        </EffectComposer>
      )}
    </Canvas>
  )
}
