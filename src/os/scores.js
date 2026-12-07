import { storage } from '../store'

// Classement local (sur cet appareil) : pas de serveur, pas de données envoyées.
const KEY = 'yk-scores'
const read = () => {
  try {
    return JSON.parse(storage.get(KEY) || '{}') || {}
  } catch {
    return {}
  }
}

export const pseudo = {
  get: () => (storage.get('yk-pseudo') || '').slice(0, 16),
  set: (v) => storage.set('yk-pseudo', String(v || '').replace(/[^\p{L}\p{N}_\- .]/gu, '').slice(0, 16)),
}

// lower = true : plus petit = meilleur (chrono).
export function addScore(game, value, lower = false) {
  const all = read()
  const list = Array.isArray(all[game]) ? all[game] : []
  const entry = { n: pseudo.get() || (document.documentElement.lang === 'en' ? 'visitor' : 'visiteur'), v: value, d: Date.now() }
  list.push(entry)
  list.sort((a, b) => (lower ? a.v - b.v : b.v - a.v))
  all[game] = list.slice(0, 5)
  storage.set(KEY, JSON.stringify(all))
  window.dispatchEvent(new Event('yk-scores'))
  return all[game].indexOf(entry)
}

export const topScores = (game) => {
  const l = read()[game]
  return Array.isArray(l) ? l : []
}

export const fmtTime = (ms) => {
  const s = Math.max(0, Math.round(ms / 1000))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
