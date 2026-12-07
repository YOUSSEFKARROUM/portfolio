import { lazy, Suspense, useEffect } from 'react'
import ErrorBoundary from './ErrorBoundary'
import OS from './os/OS'
import Cinema from './Cinema'
import { profile } from './data'
import { live, storage, uiStore, useUI } from './store'
import { lang, setLang, t } from './i18n'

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
// Première visite en 3D : intro cinéma (rejouable avec ?intro).
if (!uiStore.get().lite && (!storage.get('yk-intro') || /[?&]intro\b/.test(location.search))) uiStore.set({ cine: true })

export default function App() {
  const lite = useUI((s) => s.lite)
  const view = useUI((s) => s.view)
  const ready = useUI((s) => s.ready)
  const cine = useUI((s) => s.cine)

  useEffect(() => {
    const onMove = (e) => {
      live.mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      live.mouse.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    const onKey = (e) => {
      if (e.key === 'Escape' && uiStore.get().cine) uiStore.set({ cine: false })
      else if (e.key === 'Escape' && uiStore.get().view !== 'desk') uiStore.set({ view: 'desk' })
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

  const flat = useUI((s) => s.flat)
  useEffect(() => {
    document.body.classList.toggle('in-screen', view === 'screen' && !lite)
    document.body.classList.toggle('flat', view === 'screen' && flat && !lite)
  }, [view, lite, flat])

  // Échelle de l'OS en mode 2D : même cadrage que la caméra (dalle 1280×800, marge 4 %).
  useEffect(() => {
    const fit = () => {
      const s = Math.min(window.innerWidth / 1280, window.innerHeight / 800) / 1.04
      document.body.style.setProperty('--flat-s', s.toFixed(4))
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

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
          <div>{t('[ atlas ] initialisation du poste de travail…', '[ atlas ] booting the workstation…')}</div>
          <div className="g">{t('chargement de la scène 3D', 'loading the 3D scene')}</div>
          <div className="bar"><span /></div>
        </div>
      </div>
      <Cinema />
      <header className={`chrome top ${view === 'screen' || cine ? 'hide' : ''}`}>
        <div className="brand">
          <span className="yk">YK</span>
          <span>
            <strong>{profile.name}</strong>
            <span className="mono small">{t('Ingénieur IA & Cybersécurité', 'AI & Cybersecurity Engineer')}</span>
          </span>
        </div>
        <span className="chrome-actions">
        <button className="ghost mono tour-btn" onClick={() => window.dispatchEvent(new Event('yk-tour'))}>
          {t('⚡ Visite recruteur 30 s', '⚡ 30 s recruiter tour')}
        </button>
        <button
          className="ghost mono"
          onClick={() => {
            storage.set('yk-lite', '1')
            uiStore.set({ lite: true })
          }}
        >
          {t('☰ vue simple', '☰ simple view')}
        </button>
        <button className="ghost mono" onClick={() => setLang(lang === 'en' ? 'fr' : 'en')} aria-label={t('EN · Switch to English', 'FR · Passer en français')}>
          {lang === 'en' ? 'FR' : 'EN'}
        </button>
        </span>
      </header>
      <div className={`chrome hint ${view !== 'desk' || !ready || cine ? 'hide' : ''}`}>
        <button className="enter mono" onClick={() => uiStore.set({ view: 'screen' })}>
          <span className="pulse" /> {t("Clique sur l'écran pour entrer", 'Click the screen to enter')} <kbd>↵</kbd>
        </button>
      </div>
      <div className={`chrome hint ${view === 'galaxy' ? '' : 'hide'}`}>
        <button className="enter mono" onClick={() => uiStore.set({ view: 'desk' })}>
          {t('← Revenir au bureau', '← Back to the desk')} <kbd>{t('Échap', 'Esc')}</kbd>
        </button>
      </div>
    </>
  )
}
