import { useFrame, useThree } from '@react-three/fiber'
import { useMemo } from 'react'
import * as THREE from 'three'
import { live, uiStore } from '../store'
import { SCREEN } from './Desk'
import { HOLO } from './Galaxy'

// Caméra : vue d'ensemble du bureau (parallaxe souris) ou zoom plein écran sur la dalle.
export default function Rig() {
  const camera = useThree((s) => s.camera)
  const size = useThree((s) => s.size)
  const v = useMemo(
    () => ({ pos: new THREE.Vector3(), look: new THREE.Vector3(), curLook: new THREE.Vector3(0, 1.4, -0.4), intro: 0, cine: 0 }),
    [],
  )

  useFrame((state, dt) => {
    const { view, cine, ready } = uiStore.get()
    const { mouse } = live
    dt = Math.min(dt, 0.05)
    v.intro = Math.min(1, v.intro + dt * 0.35)
    const c = SCREEN.center
    // Intro cinéma : plan-séquence depuis le ciel jusqu'au bureau.
    if (cine) {
      if (!ready) return
      if (view === 'screen') {
        uiStore.set({ cine: false })
        return
      }
      v.cine = Math.min(1, v.cine + dt / 8)
      const t = v.cine
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      const a = (1 - e) * Math.PI * 0.6
      const r = 3.8 + (1 - e) * 3.2
      v.pos.set(Math.sin(a) * r + 0.5 * e, 2.05 + (1 - e) * 2.6, Math.cos(a) * r - 0.4 * (1 - e))
      v.look.set(0, 1.3 + (1 - e) * 0.4, -0.4)
      camera.position.lerp(v.pos, 1 - Math.exp(-dt * 6))
      v.curLook.lerp(v.look, 1 - Math.exp(-dt * 6))
      camera.lookAt(v.curLook)
      if (t >= 1) uiStore.set({ cine: false })
      v.intro = 1
      return
    }
    if (view === 'screen') {
      const fov = THREE.MathUtils.degToRad(camera.fov)
      const aspect = size.width / size.height
      // Distance pour que la dalle remplisse la fenêtre (avec une petite marge).
      const dH = SCREEN.h / 2 / Math.tan(fov / 2)
      const dW = SCREEN.w / 2 / (Math.tan(fov / 2) * aspect)
      const d = Math.max(dH, dW) * 1.04
      v.pos.set(c.x, c.y, c.z + d)
      v.look.copy(c)
    } else if (view === 'galaxy') {
      v.pos.set(HOLO.x - 0.35 + mouse.x * 0.3, HOLO.y + 0.55 + mouse.y * 0.15, HOLO.z + 3.5)
      v.look.set(HOLO.x - 0.1, HOLO.y + 0.05, HOLO.z)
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
    // Caméra arrivée face à l'écran : l'OS passe en 2D net (plus de flou CSS 3D).
    const flat = uiStore.get().flat
    if (view === 'screen' && !flat && camera.position.distanceTo(v.pos) < 0.004 && v.curLook.distanceTo(v.look) < 0.004) uiStore.set({ flat: true })
    else if (view !== 'screen' && flat) uiStore.set({ flat: false })
  })
  return null
}
