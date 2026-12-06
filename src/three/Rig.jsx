import { useFrame, useThree } from '@react-three/fiber'
import { useMemo } from 'react'
import * as THREE from 'three'
import { live, uiStore } from '../store'
import { SCREEN } from './Desk'

// Caméra : vue d'ensemble du bureau (parallaxe souris) ou zoom plein écran sur la dalle.
export default function Rig() {
  const camera = useThree((s) => s.camera)
  const size = useThree((s) => s.size)
  const v = useMemo(
    () => ({ pos: new THREE.Vector3(), look: new THREE.Vector3(), curLook: new THREE.Vector3(0, 1.4, -0.4), intro: 0 }),
    [],
  )

  useFrame((state, dt) => {
    const { view } = uiStore.get()
    const { mouse } = live
    dt = Math.min(dt, 0.05)
    v.intro = Math.min(1, v.intro + dt * 0.35)
    const c = SCREEN.center
    if (view === 'screen') {
      const fov = THREE.MathUtils.degToRad(camera.fov)
      const aspect = size.width / size.height
      // Distance pour que la dalle remplisse la fenêtre (avec une petite marge).
      const dH = SCREEN.h / 2 / Math.tan(fov / 2)
      const dW = SCREEN.w / 2 / (Math.tan(fov / 2) * aspect)
      const d = Math.max(dH, dW) * 1.04
      v.pos.set(c.x, c.y, c.z + d)
      v.look.copy(c)
    } else {
      // Arrivée en travelling depuis le fond, puis parallaxe.
      const e = 1 - Math.pow(1 - v.intro, 3)
      v.pos.set(0.5 + mouse.x * 0.6, 2.05 + mouse.y * 0.25 + (1 - e) * 1.2, 3.7 + (1 - e) * 4)
      v.look.set(0.15 + mouse.x * 0.15, 1.3, -0.4)
    }
    const k = 1 - Math.exp(-dt * (view === 'screen' ? 3.6 : 2.4))
    camera.position.lerp(v.pos, k)
    v.curLook.lerp(v.look, k)
    camera.lookAt(v.curLook)
  })
  return null
}
