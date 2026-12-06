import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { APPS, DESKTOP_ORDER, ICONS } from './apps'
import Spotlight from './spotlight'
import { sfx, sound } from './sound'
import { SESSION_JWT } from './breach'
import { MatrixRain, Panic, useKonami } from './eggs'
import { Tour } from './tour'
import { ctf, profile, projects } from '../data/content'
import { storage, uiStore, useUI } from '../store'

const OSContext = createContext(null)
export const useOS = () => useContext(OSContext)

const BOOT = [
  'ATLAS BIOS v2.6 — YK Systems',
  'CPU : hybrid core [AI × SEC] ......... OK',
  `Mémoire : ${projects.length} projets, ${ctf.length} distinctions .. OK`,
  'Montage /home/youssef ................ OK',
  'Démarrage d\'AtlasOS…',
]

let zTop = 10

export const THEMES = [
  { id: 'atlas', label: 'Violet Atlas', sw: ['#6c63ff', '#5be3a9'] },
  { id: 'matrix', label: 'Matrix', sw: ['#1fbf5f', '#a6ff4d'] },
  { id: 'amber', label: 'Ambre rétro', sw: ['#ffb347', '#d98a1f'] },
]

// AtlasOS : le « vrai OS » affiché dans l'écran 3D (mode embedded)
// ou en plein écran (mode full : mobile, vue simple).
export default function OS({ mode = 'embedded', interactive = true, onEnter }) {
  const full = mode === 'full'
  const rootRef = useRef(null)
  const [boot, setBoot] = useState(0)
  const [wins, setWins] = useState([])
  const [clock, setClock] = useState('')
  const today = new Date().toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })
  const narrow = full && typeof window !== 'undefined' && window.innerWidth < 760

  // Séquence de démarrage, puis ouverture des fenêtres d'accueil.
  useEffect(() => {
    if (boot < BOOT.length) {
      const id = setTimeout(() => setBoot((b) => b + 1), boot === 0 ? 350 : 220)
      return () => clearTimeout(id)
    }
    if (!uiStore.get().booted) uiStore.set({ booted: true })
    sfx('boot')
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
      sfx('open')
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

  const close = (id) => (sfx('close'), setWins((ws) => ws.filter((w) => w.id !== id)))
  const focus = (id) => {
    zTop += 1
    setWins((ws) => ws.map((w) => (w.id === id ? { ...w, z: zTop, min: false } : w)))
  }
  const patch = (id, p) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, ...p } : w)))
  const topId = wins.filter((w) => !w.min).sort((a, b) => b.z - a.z)[0]?.id

  // Lancement demandé depuis la 3D (clic sur un objet du bureau).
  const launchReq = useUI((s) => s.launch)
  useEffect(() => {
    if (launchReq && booted) open(launchReq.app, launchReq.props)
  }, [launchReq, booted, open])

  // Allumage de l'écran (flash CRT) quand on entre dedans.
  const [flash, setFlash] = useState(0)
  useEffect(() => {
    if (interactive && !full) setFlash((f) => f + 1)
  }, [interactive, full])

  // Ouverture demandée hors React (ex. repli de YAK-bot vers Contact).
  useEffect(() => {
    const onOpen = (e) => open(e.detail)
    window.addEventListener('yk-open', onOpen)
    return () => window.removeEventListener('yk-open', onOpen)
  }, [open])

  // Easter eggs : code Konami (pluie Matrix) et `rm -rf /` (faux kernel panic).
  const [matrix, setMatrix] = useState(false)
  const [panic, setPanic] = useState(false)
  const onKonami = useCallback(() => setMatrix(true), [])
  const endMatrix = useCallback(() => setMatrix(false), [])
  useKonami(onKonami, booted && (interactive || full))
  useEffect(() => {
    const on = () => setPanic(true)
    const mx = () => setMatrix(true)
    window.addEventListener('yk-panic', on)
    window.addEventListener('yk-matrix', mx)
    return () => {
      window.removeEventListener('yk-panic', on)
      window.removeEventListener('yk-matrix', mx)
    }
  }, [])
  const endPanic = useCallback(() => {
    setPanic(false)
    setWins([])
    setBoot(0)
  }, [])

  // Visite recruteur (bouton du bureau 3D, de la barre de menu ou de la notification).
  const [tour, setTour] = useState(false)
  const endTour = useCallback(() => setTour(false), [])
  useEffect(() => {
    const on = () => {
      if (!full) uiStore.set({ view: 'screen' })
      setTour(true)
    }
    window.addEventListener('yk-tour', on)
    return () => window.removeEventListener('yk-tour', on)
  }, [full])
  useEffect(() => {
    if (!interactive && !full) setTour(false)
  }, [interactive, full])

  // Recherche Spotlight : Ctrl/⌘+K (ou « / » hors champ de saisie).
  const [spot, setSpot] = useState(false)
  useEffect(() => {
    if (!booted || !(interactive || full)) return
    const onKey = (e) => {
      const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName || '')
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) {
        e.preventDefault()
        setSpot((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [booted, interactive, full])
  useEffect(() => {
    if (!interactive && !full) setSpot(false)
  }, [interactive, full])

  // Notification de YAK-bot quelques secondes après le démarrage.
  const [toast, setToast] = useState(false)
  useEffect(() => {
    if (!booted || !(interactive || full) || storage.get('yk-toast')) return
    const a = setTimeout(() => setToast(true), 3500)
    const b = setTimeout(() => setToast(false), 15000)
    return () => (clearTimeout(a), clearTimeout(b))
  }, [booted, interactive, full])
  useEffect(() => {
    if (toast) sfx('ping')
  }, [toast])
  useEffect(() => {
    if (spot) sfx('spot')
  }, [spot])

  // Thème et sons.
  const [theme, setTheme] = useState(() => {
    const t = storage.get('yk-theme')
    return THEMES.some((x) => x.id === t) ? t : 'atlas'
  })
  const [themeMenu, setThemeMenu] = useState(false)
  const [secMenu, setSecMenu] = useState(false)
  const pickTheme = (id) => (setTheme(id), storage.set('yk-theme', id), setThemeMenu(false), sfx('open'))
  const [soundOn, setSoundOn] = useState(sound.get())
  useEffect(() => sound.sub(setSoundOn), [])

  const dismissToast = () => (setToast(false), storage.set('yk-toast', '1'))

  const ctx = useMemo(() => ({ open, close, focus, rootRef, full }), [open, full])

  return (
    <OSContext.Provider value={ctx}>
      <div ref={rootRef} className={`os theme-${theme} ${full ? 'os-full' : 'os-embedded'} ${narrow ? 'os-narrow' : ''}`}>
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
              <span className="aurora a1" />
              <span className="aurora a2" />
              <span className="aurora a3" />
              <svg viewBox="0 0 100 100" className="os-logo">
                <g fill="none" strokeWidth="0.5">
                  <rect x="30" y="30" width="40" height="40" stroke="#8B84FF" />
                  <rect x="30" y="30" width="40" height="40" transform="rotate(45 50 50)" stroke="#5BE3A9" />
                </g>
              </svg>
            </div>
            <header className="os-menubar">
              <button className="brand" onClick={() => setWins((ws) => ws.map((w) => ({ ...w, min: true })))} title="Afficher le bureau">
                <span className="mark">◆</span> AtlasOS
              </button>
              <span className="active-app">{topId ? APPS[wins.find((w) => w.id === topId).app].label : 'Bureau'}</span>
              <span className="spacer" />
              <button className="status spot-btn tour-mb" onClick={() => setTour(true)} title="Visite recruteur 30 s">
                ⚡{!narrow && <span>Visite 30 s</span>}
              </button>
              <div className="theme-wrap">
                <button className="status spot-btn" onClick={() => setThemeMenu((v) => !v)} title="Thème" aria-label="Changer de thème" aria-expanded={themeMenu}>
                  <span className="swatch" />
                </button>
                {themeMenu && (
                  <div className="theme-pop" role="menu">
                    <span className="mono small mute">THÈME</span>
                    {THEMES.map((t) => (
                      <button key={t.id} role="menuitemradio" aria-checked={theme === t.id} className={theme === t.id ? 'on' : ''} onClick={() => pickTheme(t.id)}>
                        <span className="sw" style={{ background: `linear-gradient(135deg, ${t.sw[0]} 50%, ${t.sw[1]} 50%)` }} />
                        {t.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button className="status spot-btn" onClick={() => sound.set(!soundOn)} title={soundOn ? 'Couper les sons' : 'Activer les sons'} aria-label={soundOn ? 'Couper les sons' : 'Activer les sons'} aria-pressed={soundOn}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
                  {soundOn ? <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /> : <path d="m16 9.5 5 5M21 9.5l-5 5" />}
                </svg>
              </button>
              <button className="status spot-btn" onClick={() => setSpot(true)} title="Rechercher (Ctrl K)" aria-label="Rechercher">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
                {!narrow && <kbd>Ctrl K</kbd>}
              </button>
              <div className="theme-wrap">
                <button className="status spot-btn sec-btn" onClick={() => setSecMenu((v) => !v)} title="Systèmes durcis" aria-expanded={secMenu}>
                  <span className="led" /> SEC
                </button>
                {secMenu && (
                  <div className="theme-pop sec-pop" role="dialog" aria-label="État de sécurité">
                    <span className="mono small mute">ÉTAT DE SÉCURITÉ</span>
                    <div className="sec-row"><span>CSP stricte</span><span className="g">active</span></div>
                    <div className="sec-row"><span>Scripts tiers</span><span className="g">0</span></div>
                    <div className="sec-row"><span>Cookies</span><span className="g">aucun</span></div>
                    <span className="mono small mute">JETON DE SESSION (invité)</span>
                    <code className="sec-jwt" onClick={(e) => window.getSelection()?.selectAllChildren(e.currentTarget)}>{SESSION_JWT}</code>
                    <button onClick={() => (setSecMenu(false), open('breach'))}>⛨ Pirater ce portfolio</button>
                  </div>
                )}
              </div>
              <span className="status">{today}</span>
              <span className="status strong">{clock}</span>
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
            </header>
            {!narrow && <Widgets clock={clock} open={open} />}
            {wins.map((w) => (
              <Window key={w.id} w={w} active={w.id === topId} onClose={() => close(w.id)} onFocus={() => focus(w.id)} onPatch={(p) => patch(w.id, p)} />
            ))}
            <nav className="os-dock" aria-label="Applications">
              {DESKTOP_ORDER.map((id) => {
                const running = wins.some((w) => w.app === id)
                return (
                  <button key={id} className={`dock-item ${running ? 'running' : ''}`} onClick={() => open(id)} aria-label={APPS[id].label}>
                    <span className="glyph" style={{ '--c': APPS[id].color }}>{ICONS[id]}</span>
                    <span className="tip">{APPS[id].label}</span>
                  </button>
                )
              })}
            </nav>
            {toast && (
              <div className="toast" role="status">
                <span className="toast-ic">{ICONS.yakbot}</span>
                <div className="toast-body">
                  <strong>YAK-bot</strong>
                  <span className="small">Salut ! Je suis l'assistant IA de Youssef. Pressé ? Lance la visite guidée de 30 s, ou pose-moi une question.</span>
                  <div className="toast-act">
                    <button className="btn" onClick={() => (dismissToast(), setTour(true))}>⚡ Visite 30 s</button>
                    <button className="btn ghost" onClick={() => (dismissToast(), open('yakbot'))}>Discuter</button>
                  </div>
                </div>
                <button className="toast-x" aria-label="Fermer" onClick={dismissToast}>×</button>
              </div>
            )}
            {spot && <Spotlight open={open} onClose={() => setSpot(false)} />}
          </>
        )}
        {tour && booted && <Tour open={open} onEnd={endTour} />}
        {matrix && <MatrixRain onDone={endMatrix} />}
        {panic && <Panic onDone={endPanic} />}
        {flash > 0 && <div key={flash} className="crt-flash" aria-hidden="true" />}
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
    // Pas de capture sur les boutons (fermer, réduire, agrandir) : sinon leur clic est perdu.
    if (w.max || e.button !== 0 || e.target.closest('button')) return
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
    <section className={`win win-in ${active ? 'active' : ''} ${w.max ? 'max' : ''}`} style={style} onPointerDown={onFocus} aria-label={app.title}>
      <header className="win-bar" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onDoubleClick={() => !narrow && onPatch({ max: !w.max })}>
        <span className="dots">
          <button className="d" style={{ background: '#E8C48A' }} onClick={onClose} aria-label="Fermer" />
          <button className="d" style={{ background: '#6C63FF' }} onClick={() => onPatch({ min: true })} aria-label="Réduire" />
          {!narrow && <button className="d" style={{ background: '#5BE3A9' }} onClick={() => onPatch({ max: !w.max })} aria-label="Agrandir" />}
        </span>
        <span className="win-title"><span className="win-ico" style={{ color: app.color }}>{ICONS[w.app]}</span>{app.title}</span>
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

// Widgets du bureau : carte de profil, horloge, derniers flags.
function Widgets({ clock, open }) {
  return (
    <aside className="os-widgets">
      <button className="widget profile" onClick={() => open('about')}>
        <img src={`${import.meta.env.BASE_URL}${profile.photo}`} alt="" width="64" height="64" />
        <span>
          <strong>{profile.name}</strong>
          <span className="small mute">IA × Cybersécurité · ENSA Béni Mellal</span>
          <span className="avail"><span className="led" /> {profile.availability ? profile.availability.split(' · ')[0] : 'Ouvert aux opportunités'}</span>
        </span>
      </button>
      <div className="widget clock">
        <span className="big">{clock}</span>
        <span className="small mute">{profile.location}</span>
      </div>
      <button className="widget flags" onClick={() => open('ctf')}>
        <span className="w-title mono">⚑ palmares.txt</span>
        {ctf.slice(0, 3).map((c) => (
          <span key={c.event} className="flag-row">
            <span className="rank mono">{c.rank}</span>
            <span className="ev">{c.event}</span>
          </span>
        ))}
        <span className="small mute">{ctf.length} distinctions →</span>
      </button>
    </aside>
  )
}
