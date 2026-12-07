import { useEffect, useRef, useState } from 'react'
import { sfx } from './sound'
import { t as tx } from '../i18n'

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

// Code Konami : ↑↑↓↓←→←→ B A
export function useKonami(onHit, enabled) {
  useEffect(() => {
    if (!enabled) return
    let i = 0
    const on = (e) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key
      i = k === KONAMI[i] ? i + 1 : k === KONAMI[0] ? 1 : 0
      if (i === KONAMI.length) {
        i = 0
        onHit()
      }
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [onHit, enabled])
}

// Pluie de caractères façon Matrix, quelques secondes.
export function MatrixRain({ onDone, ms = 9000 }) {
  const ref = useRef(null)
  useEffect(() => {
    sfx('boot')
    const c = ref.current
    const g = c.getContext('2d')
    const W = (c.width = c.offsetWidth)
    const H = (c.height = c.offsetHeight)
    const fs = 16
    const cols = Math.ceil(W / fs)
    const y = Array.from({ length: cols }, () => Math.random() * -50)
    const chars = 'アカサタナハマヤラワ0123456789YKATLAS{}<>/$#'
    let raf
    const t0 = performance.now()
    const tick = (now) => {
      g.fillStyle = 'rgba(0, 8, 2, 0.12)'
      g.fillRect(0, 0, W, H)
      g.font = `${fs}px JetBrains Mono, monospace`
      for (let i = 0; i < cols; i++) {
        const ch = chars[(Math.random() * chars.length) | 0]
        g.fillStyle = Math.random() > 0.96 ? '#e9fff1' : '#3cff8f'
        g.fillText(ch, i * fs, y[i] * fs)
        if (y[i] * fs > H && Math.random() > 0.975) y[i] = 0
        y[i] += 1
      }
      if (now - t0 < ms) raf = requestAnimationFrame(tick)
      else onDone()
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone, ms])
  return (
    <div className="egg-matrix" onClick={onDone} role="presentation">
      <canvas ref={ref} />
      <div className="egg-msg mono">{tx('Wake up, recruteur… The Matrix has you.', 'Wake up, recruiter… The Matrix has you.')}<br />{tx('Follow the white rabbit : tape `hack`.', 'Follow the white rabbit: type `hack`.')}</div>
    </div>
  )
}

// Faux kernel panic après `rm -rf /`, puis redémarrage.
export function Panic({ onDone }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    sfx('close')
    const lines = setInterval(() => setN((v) => v + 1), 140)
    const end = setTimeout(onDone, 4200)
    return () => {
      clearInterval(lines)
      clearTimeout(end)
    }
  }, [onDone])
  const L = [
    tx('rm: suppression de « / » en cours…', 'rm: removing “/”…'),
    tx('rm: /home/youssef/projets : 21 projets supprimés', 'rm: /home/youssef/projects: 21 projects deleted'),
    tx('rm: /home/youssef/ctf : 8 distinctions supprimées', 'rm: /home/youssef/ctf: 8 awards deleted'),
    'Kernel panic - not syncing: Attempted to kill init!',
    tx('CPU: 0 PID: 1 Comm: atlas Tainted: G   recruteur trop curieux', 'CPU: 0 PID: 1 Comm: atlas Tainted: G   recruiter too curious'),
    'Call Trace: <portfolio> rm_rf+0x42/0x1337',
    '',
    tx('…heureusement, tout était versionné sur GitHub.', '…luckily, everything was versioned on GitHub.'),
    tx('Restauration depuis la sauvegarde. Redémarrage dans 3… 2… 1…', 'Restoring from backup. Rebooting in 3… 2… 1…'),
  ]
  return (
    <div className="egg-panic mono" role="alert">
      <div className="panic-face">:(</div>
      {L.slice(0, n).map((l, i) => (
        <div key={i} className={i >= 7 ? 'g' : i === 3 ? 'r' : ''}>{l}</div>
      ))}
    </div>
  )
}
