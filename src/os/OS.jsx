import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { APPS, DESKTOP_ORDER } from './apps'
import { storage, uiStore, useUI } from '../store'

const OSContext = createContext(null)
export const useOS = () => useContext(OSContext)

const BOOT = [
  'ATLAS BIOS v2.6 — YK Systems',
  'CPU : hybrid core [AI × SEC] ......... OK',
  'Mémoire : 13 projets, 7 flags ........ OK',
  'Montage /home/youssef ................ OK',
  'Démarrage d\'AtlasOS…',
]

let zTop = 10

// AtlasOS : le « vrai OS » affiché dans l'écran 3D (mode embedded)
// ou en plein écran (mode full : mobile, vue simple).
export default function OS({ mode = 'embedded', interactive = true, onEnter }) {
  const full = mode === 'full'
  const rootRef = useRef(null)
  const [boot, setBoot] = useState(0)
  const [wins, setWins] = useState([])
  const [clock, setClock] = useState('')
  const narrow = full && typeof window !== 'undefined' && window.innerWidth < 760

  // Séquence de démarrage, puis ouverture des fenêtres d'accueil.
  useEffect(() => {
    if (boot < BOOT.length) {
      const id = setTimeout(() => setBoot((b) => b + 1), boot === 0 ? 350 : 220)
      return () => clearTimeout(id)
    }
    if (!uiStore.get().booted) uiStore.set({ booted: true })
  }, [boot])
  const booted = boot >= BOOT.length

  useEffect(() => {
    const tick = () =>
      setClock(new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }))
    tick()
    const id = setInterval(tick, 15000)
    return () => clearInterval(id)
  }, [])

  const open = useCallback(
    (appId, props) => {
      const app = Object.hasOwn(APPS, appId) ? APPS[appId] : null
      if (!app) return false
      if (app.action) {
        app.action()
        return true
      }
      setWins((ws) => {
        const existing = ws.find((w) => w.app === appId)
        zTop += 1
        if (existing) return ws.map((w) => (w.app === appId ? { ...w, z: zTop, min: false, props: props || w.props } : w))
        const n = ws.length
        return [
          ...ws,
          {
            id: appId,
            app: appId,
            x: app.x ?? 150 + n * 34,
            y: app.y ?? 40 + n * 28,
            w: app.w ?? 640,
            h: app.h ?? 460,
            z: zTop,
            max: narrow,
            min: false,
            props,
          },
        ]
      })
      return true
    },
    [narrow],
  )

  useEffect(() => {
    if (!booted) return
    if (narrow) open('about')
    else {
      open('about')
      open('terminal')
    }
  }, [booted, narrow, open])

  const close = (id) => setWins((ws) => ws.filter((w) => w.id !== id))
  const focus = (id) => {
    zTop += 1
    setWins((ws) => ws.map((w) => (w.id === id ? { ...w, z: zTop, min: false } : w)))
  }
  const patch = (id, p) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, ...p } : w)))
  const topId = wins.filter((w) => !w.min).sort((a, b) => b.z - a.z)[0]?.id

  const ctx = useMemo(() => ({ open, close, focus, rootRef, full }), [open, full])

  return (
    <OSContext.Provider value={ctx}>
      <div ref={rootRef} className={`os ${full ? 'os-full' : 'os-embedded'} ${narrow ? 'os-narrow' : ''}`}>
        {!booted ? (
          <div className="os-boot" aria-hidden="true">
            {BOOT.slice(0, boot + 1).map((l, i) => (
              <div key={i} className={i === BOOT.length - 1 ? 'g' : ''}>{l}</div>
            ))}
            <span className="caret">▌</span>
          </div>
        ) : (
          <>
            <div className="os-wallpaper" aria-hidden="true">
              <svg viewBox="0 0 100 100" className="os-logo">
                <g fill="none" stroke="#6C63FF" strokeWidth="0.6">
                  <rect x="30" y="30" width="40" height="40" />
                  <rect x="30" y="30" width="40" height="40" transform="rotate(45 50 50)" />
                </g>
              </svg>
              <div className="os-wall-text">youssef@atlas:~$ <span>build | break</span></div>
            </div>
            <nav className="os-icons" aria-label="Applications">
              {DESKTOP_ORDER.map((id) => (
                <button key={id} className="os-icon" onClick={() => open(id)} onDoubleClick={() => open(id)}>
                  <span className="glyph" style={{ '--c': APPS[id].color }}>{APPS[id].glyph}</span>
                  <span className="label">{APPS[id].label}</span>
                </button>
              ))}
            </nav>
            {wins.map((w) => (
              <Window key={w.id} w={w} active={w.id === topId} onClose={() => close(w.id)} onFocus={() => focus(w.id)} onPatch={(p) => patch(w.id, p)} />
            ))}
            <footer className="os-taskbar">
              <button className="start" onClick={() => setWins((ws) => ws.map((w) => ({ ...w, min: true })))} title="Afficher le bureau">◆ atlas</button>
              <div className="tasks">
                {wins.map((w) => (
                  <button key={w.id} className={`task ${w.id === topId ? 'on' : ''}`} onClick={() => (w.id === topId ? patch(w.id, { min: true }) : focus(w.id))}>
                    {APPS[w.app].glyph} {APPS[w.app].label}
                  </button>
                ))}
              </div>
              <span className="clock">{clock}</span>
              {!full && (
                <button className="exit" onClick={() => uiStore.set({ view: 'desk' })} title="Revenir au bureau 3D (Échap)">
                  ⤺ bureau 3D
                </button>
              )}
              {full && !uiStore.get().forcedLite && (
                <button className="exit" onClick={() => { storage.remove('yk-lite'); uiStore.set({ lite: false }) }}>
                  ◇ vue 3D
                </button>
              )}
            </footer>
          </>
        )}
        {!interactive && <button className="os-catcher" aria-label="Entrer dans l'écran" onClick={onEnter} />}
      </div>
    </OSContext.Provider>
  )
}

function Window({ w, active, onClose, onFocus, onPatch }) {
  const { rootRef, full } = useOS()
  const app = APPS[w.app]
  const Comp = app.Comp
  const drag = useRef(null)
  const narrow = rootRef.current?.classList.contains('os-narrow')

  const onDown = (e) => {
    if (w.max || e.button !== 0) return
    onFocus()
    const root = rootRef.current
    const scale = root.getBoundingClientRect().width / root.offsetWidth || 1
    drag.current = { sx: e.clientX, sy: e.clientY, x: w.x, y: w.y, scale }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e) => {
    const d = drag.current
    if (!d) return
    const root = rootRef.current
    const maxX = root.offsetWidth - 120
    const maxY = root.offsetHeight - 80
    onPatch({
      x: Math.min(maxX, Math.max(-w.w + 160, d.x + (e.clientX - d.sx) / d.scale)),
      y: Math.min(maxY, Math.max(0, d.y + (e.clientY - d.sy) / d.scale)),
    })
  }
  const onUp = () => (drag.current = null)

  if (w.min) return null
  const style = w.max ? { zIndex: w.z } : { left: w.x, top: w.y, width: w.w, height: w.h, zIndex: w.z }
  return (
    <section className={`win ${active ? 'active' : ''} ${w.max ? 'max' : ''}`} style={style} onPointerDown={onFocus} aria-label={app.title}>
      <header className="win-bar" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onDoubleClick={() => !narrow && onPatch({ max: !w.max })}>
        <span className="dots">
          <button className="d" style={{ background: '#E8C48A' }} onClick={onClose} aria-label="Fermer" />
          <button className="d" style={{ background: '#6C63FF' }} onClick={() => onPatch({ min: true })} aria-label="Réduire" />
          {!narrow && <button className="d" style={{ background: '#5BE3A9' }} onClick={() => onPatch({ max: !w.max })} aria-label="Agrandir" />}
        </span>
        <span className="win-title">{app.title}</span>
        {narrow && (
          <button className="win-x" onClick={onClose} aria-label="Fermer">×</button>
        )}
      </header>
      <div className="win-body">
        <Comp {...(w.props || {})} full={full} />
      </div>
    </section>
  )
}
