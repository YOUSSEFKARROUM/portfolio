import { lazy, Suspense, useEffect } from 'react'
import ErrorBoundary from './ErrorBoundary'
import OS from './os/OS'
import { profile } from './data/content'
import { live, storage, uiStore, useUI } from './store'

const Scene = lazy(() => import('./three/Scene'))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}

// Vue simple forcée : pas de WebGL, petit écran ou mouvements réduits.
const forcedLite =
  !hasWebGL() || window.innerWidth < 760 || window.matchMedia('(prefers-reduced-motion: reduce)').matches
const high = !window.matchMedia('(pointer: coarse)').matches && (navigator.hardwareConcurrency || 4) >= 4
uiStore.set({ lite: forcedLite || storage.get('yk-lite') === '1', forcedLite })

export default function App() {
  const lite = useUI((s) => s.lite)
  const view = useUI((s) => s.view)
  const ready = useUI((s) => s.ready)

  useEffect(() => {
    const onMove = (e) => {
      live.mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      live.mouse.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    const onKey = (e) => {
      if (e.key === 'Escape' && uiStore.get().view === 'screen') uiStore.set({ view: 'desk' })
      if (e.key === 'Enter' && uiStore.get().view === 'desk' && !uiStore.get().lite && document.activeElement === document.body)
        uiStore.set({ view: 'screen' })
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('in-screen', view === 'screen' && !lite)
  }, [view, lite])

  if (lite) return <OS mode="full" />

  return (
    <>
      {/* Si la 3D plante, on bascule sur la vue simple au lieu d'un écran blanc. */}
      <ErrorBoundary onError={() => uiStore.set({ lite: true, forcedLite: true })}>
        <Suspense fallback={null}>
          <Scene high={high} />
        </Suspense>
      </ErrorBoundary>
      <div className={`loader ${ready ? 'done' : ''}`} aria-hidden={ready}>
        <div className="mono">
          <div>[ atlas ] initialisation du poste de travail…</div>
          <div className="g">chargement de la scène 3D</div>
          <div className="bar"><span /></div>
        </div>
      </div>
      <header className={`chrome top ${view === 'screen' ? 'hide' : ''}`}>
        <div className="brand">
          <span className="yk">YK</span>
          <span>
            <strong>{profile.name}</strong>
            <span className="mono small">Ingénieur IA &amp; Cybersécurité</span>
          </span>
        </div>
        <button
          className="ghost mono"
          onClick={() => {
            storage.set('yk-lite', '1')
            uiStore.set({ lite: true })
          }}
        >
          ☰ vue simple
        </button>
      </header>
      <div className={`chrome hint ${view === 'screen' || !ready ? 'hide' : ''}`}>
        <button className="enter mono" onClick={() => uiStore.set({ view: 'screen' })}>
          <span className="pulse" /> Clique sur l'écran pour entrer <kbd>↵</kbd>
        </button>
      </div>
      <button className={`chrome back mono ${view === 'screen' ? '' : 'hide'}`} onClick={() => uiStore.set({ view: 'desk' })}>
        ⤺ <kbd>Échap</kbd>
      </button>
    </>
  )
}
