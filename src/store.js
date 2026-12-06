import { useSyncExternalStore } from 'react'

// Valeurs lues à chaque frame par la 3D (sans re-render React).
export const live = { mouse: { x: 0, y: 0 } }

// view : 'desk' (vue d'ensemble) | 'screen' (zoom dans l'écran)
let ui = { view: 'desk', lite: false, booted: false, ready: false }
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
