import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { Suspense } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { uiStore, useUI } from '../store'
import Desk from './Desk'
import Network from './Network'
import Rig from './Rig'

// Ciel en dégradé (nuit indigo, lueur violette à l'horizon) au lieu d'un fond uni.
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide,
  depthWrite: false,
  fog: false,
  uniforms: {},
  vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `varying vec3 vP;
    void main(){
      float h = vP.y;
      vec3 fogc = vec3(0.043, 0.039, 0.133);
      vec3 top = vec3(0.028, 0.022, 0.075);
      vec3 c = mix(fogc, top, smoothstep(0.02, 0.7, h));
      c = mix(c, vec3(0.02, 0.02, 0.06), smoothstep(0.0, -0.4, h));
      float glow = exp(-pow((h - 0.22) * 4.0, 2.0)) * smoothstep(0.3, -0.8, vP.z);
      c += vec3(0.10, 0.07, 0.26) * glow * 0.35;
      gl_FragColor = vec4(pow(c, vec3(2.2)), 1.0); // couleurs pensées en sRGB, sortie linéaire
    }`,
})

function Sky() {
  return (
    <mesh material={skyMat} renderOrder={-1}>
      <sphereGeometry args={[40, 32, 16]} />
    </mesh>
  )
}

export default function Scene({ high }) {
  const lamp = useUI((s) => s.lampOn)
  // Écran en 2D net : la 3D est cachée derrière, on ne la redessine qu'à la demande.
  const flat = useUI((s) => s.flat && s.view === 'screen')
  return (
    <Canvas
      className="scene"
      frameloop={flat ? 'demand' : 'always'}
      dpr={high ? [1, 2] : [1, 1.5]}
      camera={{ fov: 38, near: 0.05, far: 80, position: [0.5, 3.2, 7.7] }}
      gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1.05 }}
      onCreated={() => setTimeout(() => uiStore.set({ ready: true }), 250)}
    >
      <color attach="background" args={['#06061a']} />
      <fog attach="fog" args={['#0b0a22', 8, 24]} />
      <Sky />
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
        <EffectComposer multisampling={4}>
          <Bloom mipmapBlur intensity={0.75} luminanceThreshold={0.7} luminanceSmoothing={0.2} />
          <Vignette offset={0.25} darkness={0.7} />
        </EffectComposer>
      )}
    </Canvas>
  )
}
