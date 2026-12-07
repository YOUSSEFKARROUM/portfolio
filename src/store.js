import { useSyncExternalStore } from 'react'

// Valeurs lues à chaque frame par la 3D (sans re-render React).
export const live = { mouse: { x: 0, y: 0 } }

// view : 'desk' (vue d'ensemble) | 'screen' (zoom dans l'écran)
let ui = { view: 'desk', lite: false, booted: false, ready: false, lampOn: false, launch: null, cine: false, flat: false }
const subs = new Set()
export const uiStore = {
  get: () => ui,
  set(patch) {
    ui = { ...ui, ...patch }
    subs.forEach((f) => f())
  },
  subscribe(f) {
    subs.add(f)
    return () => subs.delete(f)
  },
}
export function useUI(selector) {
  return useSyncExternalStore(uiStore.subscribe, () => selector(uiStore.get()))
}

// localStorage peut lever une exception (navigation privée, stockage bloqué) :
// une préférence d'affichage ne doit jamais faire planter le site.
export const storage = {
  get(k) {
    try {
      return window.localStorage.getItem(k)
    } catch {
      return null
    }
  },
  set(k, v) {
    try {
      window.localStorage.setItem(k, v)
    } catch {}
  },
  remove(k) {
    try {
      window.localStorage.removeItem(k)
    } catch {}
  },
}
