import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { Text } from '@react-three/drei'
import { MONO } from './fonts'
import { uiStore } from '../store'

// Heure locale de Casablanca (le bureau vit au rythme de Youssef).
export function casablancaTime() {
  const parts = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Africa/Casablanca', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date())
  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 12)
  const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)
  return { h: h % 24, m, label: `${String(h % 24).padStart(2, '0')}:${String(m).padStart(2, '0')}` }
}

export const phaseOf = (h) => (h >= 7 && h < 18 ? 'jour' : h >= 18 && h < 20 ? 'crépuscule' : h >= 5 && h < 7 ? 'aube' : 'nuit')

const SKY = {
  jour: ['#4f8fe6', '#a9d3ff'],
  aube: ['#3b3a78', '#f2a46b'],
  crépuscule: ['#2b1d5c', '#ff7a59'],
  nuit: ['#050616', '#16173f'],
}

// Fenêtre sur Casablanca : ciel à l'heure locale, skyline avec le minaret de la mosquée Hassan II.
function useCityTexture(phase, h, m) {
  return useMemo(() => {
    const W = 512
    const H = 352
    const c = document.createElement('canvas')
    c.width = W
    c.height = H
    const g = c.getContext('2d')
    const [top, bottom] = SKY[phase]
    const grd = g.createLinearGradient(0, 0, 0, H)
    grd.addColorStop(0, top)
    grd.addColorStop(1, bottom)
    g.fillStyle = grd
    g.fillRect(0, 0, W, H)
    const night = phase === 'nuit'
    // étoiles ou soleil/lune
    let seed = 7
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
    if (night) {
      for (let i = 0; i < 90; i++) {
        g.fillStyle = `rgba(255,255,255,${0.3 + rnd() * 0.7})`
        g.fillRect(rnd() * W, rnd() * H * 0.6, 1.5, 1.5)
      }
    }
    const t = ((h + m / 60 - 6) / 14) // course du soleil 6h → 20h
    const ang = Math.PI * Math.min(1, Math.max(0, night ? (((h + 24 - 19) % 24) + m / 60) / 11 : t))
    const ox = W * 0.12 + (W * 0.76) * (ang / Math.PI)
    const oy = H * 0.62 - Math.sin(ang) * H * 0.48
    g.save()
    g.shadowColor = night ? '#cfe0ff' : '#ffd27a'
    g.shadowBlur = 40
    g.fillStyle = night ? '#e9eeff' : phase === 'jour' ? '#fff6d0' : '#ffb36b'
    g.beginPath()
    g.arc(ox, oy, night ? 16 : 22, 0, Math.PI * 2)
    g.fill()
    g.restore()
    if (night) {
      g.fillStyle = top
      g.beginPath()
      g.arc(ox + 7, oy - 4, 14, 0, Math.PI * 2)
      g.fill()
    }
    // océan
    g.fillStyle = night ? '#070a22' : phase === 'jour' ? '#2f6db8' : '#3a2a5c'
    g.fillRect(0, H * 0.78, W, H * 0.22)
    // skyline
    const base = H * 0.8
    g.fillStyle = night ? '#03030c' : '#1d1b3a'
    let x = 0
    seed = 42
    const windows = []
    while (x < W) {
      const bw = 18 + rnd() * 34
      const bh = 30 + rnd() * 80
      if (x > W * 0.6 && x < W * 0.72) {
        x += bw
        continue
      }
      g.fillRect(x, base - bh, bw - 2, bh + 40)
      for (let wy = base - bh + 6; wy < base - 4; wy += 9)
        for (let wx = x + 4; wx < x + bw - 6; wx += 7) if (rnd() > (night ? 0.55 : 0.92)) windows.push([wx, wy])
      x += bw
    }
    // minaret de la mosquée Hassan II
    const mx = W * 0.66
    g.fillRect(mx - 9, base - 170, 18, 210)
    g.fillRect(mx - 12, base - 178, 24, 10)
    g.fillRect(mx - 5, base - 196, 10, 18)
    g.fillRect(mx - 1, base - 212, 2, 16)
    g.fillRect(mx - 60, base - 40, 120, 60)
    g.fillStyle = night ? 'rgba(91,227,169,0.9)' : 'rgba(255,255,255,0.35)'
    if (night) {
      g.save()
      g.shadowColor = '#5be3a9'
      g.shadowBlur = 18
      g.fillRect(mx - 1, base - 212, 2, 16) // laser vert vers La Mecque, clin d'œil
      g.restore()
    }
    g.fillStyle = night ? '#ffd98a' : 'rgba(255,255,255,0.25)'
    windows.forEach(([wx, wy]) => g.fillRect(wx, wy, 3, 4))
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [phase, h, m])
}

export function CityWindow() {
  const { h, m, label } = useMemo(casablancaTime, [])
  const phase = phaseOf(h)
  const tex = useCityTexture(phase, h, Math.floor(m / 15) * 15)
  useEffect(() => () => tex.dispose(), [tex])
  // La nuit à Casablanca, la lampe du bureau est allumée au chargement.
  useEffect(() => {
    if (phase === 'nuit' || phase === 'crépuscule') uiStore.set({ lampOn: true })
  }, [phase])
  const w = 1.05
  const hh = 0.72
  return (
    <group position={[2.3, 1.9, -2.62]}>
      <mesh>
        <planeGeometry args={[w, hh]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      {/* cadre et croisillons */}
      {[
        [0, hh / 2 + 0.02, w + 0.08, 0.04],
        [0, -hh / 2 - 0.02, w + 0.08, 0.04],
        [0, 0, 0.025, hh],
      ].map(([x, y, sw, sh], i) => (
        <mesh key={i} position={[x, y, 0.01]}>
          <boxGeometry args={[sw, sh, 0.03]} />
          <meshStandardMaterial color="#14132a" roughness={0.6} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[(s * (w + 0.04)) / 2, 0, 0.01]}>
          <boxGeometry args={[0.04, hh + 0.08, 0.03]} />
          <meshStandardMaterial color="#14132a" roughness={0.6} />
        </mesh>
      ))}
      <pointLight color={phase === 'jour' ? '#bcd8ff' : phase === 'nuit' ? '#6f7cff' : '#ff9a6b'} intensity={phase === 'jour' ? 4 : 2} distance={3.5} position={[0, 0, 0.5]} />
      <Text font={MONO} fontSize={0.04} color="#ffffff" fillOpacity={0.75} position={[-w / 2 + 0.04, -hh / 2 + 0.04, 0.03]} anchorX="left" anchorY="bottom">
        {`Casablanca · ${label} · ${phase}`}
      </Text>
    </group>
  )
}
