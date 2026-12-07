import { storage } from '../store'

// Sons synthétisés en WebAudio (aucun fichier, rien à charger).
// Désactivés par défaut : l'utilisateur les active depuis la barre de menu.
let ctx = null
let on = storage.get('yk-sound') === '1'
const subs = new Set()

const ac = () => {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function tone(freq, { at = 0, dur = 0.12, type = 'sine', gain = 0.08, slide } = {}) {
  const a = ac()
  if (!a) return
  const t = a.currentTime + at
  const o = a.createOscillator()
  const g = a.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(gain, t + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(a.destination)
  o.start(t)
  o.stop(t + dur + 0.02)
}

const SOUNDS = {
  boot: () => [261.6, 329.6, 392, 523.3].forEach((f, i) => tone(f, { at: i * 0.11, dur: 0.5, type: 'triangle', gain: 0.06 })),
  open: () => tone(520, { dur: 0.14, type: 'sine', gain: 0.07, slide: 880 }),
  close: () => tone(700, { dur: 0.12, type: 'sine', gain: 0.06, slide: 330 }),
  spot: () => (tone(880, { dur: 0.08, gain: 0.05 }), tone(1320, { at: 0.06, dur: 0.1, gain: 0.04 })),
  key: () => tone(1800 + Math.random() * 600, { dur: 0.025, type: 'square', gain: 0.015 }),
  ping: () => (tone(660, { dur: 0.18, type: 'triangle', gain: 0.06 }), tone(990, { at: 0.12, dur: 0.25, type: 'triangle', gain: 0.05 })),
}

// Ambiance : pluie douce (bruit brun filtré) + ronronnement du PC.
let amb = null
function startAmbient() {
  const a = ac()
  if (!a || amb) return
  const len = a.sampleRate * 2
  const buf = a.createBuffer(1, len, a.sampleRate)
  const d = buf.getChannelData(0)
  let last = 0
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1
    last = (last + 0.02 * w) / 1.02
    d[i] = last * 3.5
  }
  const src = a.createBufferSource()
  src.buffer = buf
  src.loop = true
  const lp = a.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 900
  const g = a.createGain()
  g.gain.value = 0.0001
  g.gain.exponentialRampToValueAtTime(0.05, a.currentTime + 2)
  src.connect(lp).connect(g).connect(a.destination)
  const hum = a.createOscillator()
  hum.frequency.value = 55
  const hg = a.createGain()
  hg.gain.value = 0.006
  hum.connect(hg).connect(a.destination)
  src.start()
  hum.start()
  amb = { src, hum, g, hg }
}
function stopAmbient() {
  if (!amb || !ctx) return
  const t = ctx.currentTime
  amb.g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6)
  amb.hg.gain.exponentialRampToValueAtTime(0.0001, t + 0.6)
  const { src, hum } = amb
  setTimeout(() => {
    try {
      src.stop()
      hum.stop()
    } catch {}
  }, 700)
  amb = null
}
// Si les sons étaient activés lors d'une visite précédente, l'ambiance reprend au premier clic.
if (typeof window !== 'undefined')
  window.addEventListener('pointerdown', () => on && startAmbient(), { once: true })

export const sfx = (name) => {
  if (!on) return
  try {
    SOUNDS[name]?.()
  } catch {}
}

export const sound = {
  get: () => on,
  set(v) {
    on = v
    storage.set('yk-sound', v ? '1' : '0')
    subs.forEach((f) => f(v))
    if (v) {
      sfx('boot')
      startAmbient()
    } else stopAmbient()
  },
  sub(f) {
    subs.add(f)
    return () => subs.delete(f)
  },
}
