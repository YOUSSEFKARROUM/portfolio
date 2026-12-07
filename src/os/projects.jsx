import { useEffect, useMemo, useRef, useState } from 'react'
import { projects, wings } from '../data'
import { caseStudies } from '../data/visuals'
import { useOS } from './OS'
import { t as tx } from '../i18n'

/* ============================================================
   App Projets : un graphe de connaissances.
   Les projets sont reliés par les concepts qu'ils partagent
   (LLM, Computer Vision, IAM…). Un clic ouvre le dossier.
   ============================================================ */

// Deux formats : paysage (écran 3D, desktop) et portrait (mobile).
const LAYOUTS = {
  wide: { W: 900, H: 560, anchors: { ai: [250, 230], cyber: [650, 230], sys: [450, 450] } },
  tall: { W: 420, H: 1040, anchors: { ai: [210, 210], cyber: [210, 560], sys: [210, 880] } },
}

function buildGraph(format) {
  const { W, H, anchors: ANCHORS } = LAYOUTS[format]
  const count = {}
  projects.forEach((p) => p.tags.forEach((t) => (count[t] = (count[t] || 0) + 1)))
  const tags = Object.keys(count).filter((t) => count[t] >= 2)
  const nodes = [
    ...projects.map((p, i) => ({ id: p.id, kind: 'p', p, x: ANCHORS[p.wing][0] + Math.cos(i * 2.4) * 60, y: ANCHORS[p.wing][1] + Math.sin(i * 2.4) * 60, vx: 0, vy: 0 })),
    ...tags.map((t, i) => ({ id: 't:' + t, kind: 't', t, n: count[t], x: W / 2 + Math.cos(i * 1.7) * 200, y: H / 2 + Math.sin(i * 1.7) * 140, vx: 0, vy: 0 })),
  ]
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))
  const links = []
  projects.forEach((p) => p.tags.forEach((t) => byId['t:' + t] && links.push({ s: byId[p.id], t: byId['t:' + t] })))

  // Simulation de forces, calculée une fois (déterministe, 33 nœuds).
  for (let it = 0; it < 420; it++) {
    const alpha = 1 - it / 420
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i]
        const b = nodes[j]
        let dx = b.x - a.x
        let dy = b.y - a.y
        const d = Math.sqrt(dx * dx + dy * dy) + 0.01
        const min = (a.kind === 'p' && b.kind === 'p' ? 120 : 64) * (W < 600 ? 0.7 : 1)
        // Répulsion en 1/d², plafonnée, sur la direction normalisée.
        const f = Math.min(6, (min * min) / (d * d)) * 0.6 * alpha
        dx = (dx / d) * f
        dy = (dy / d) * f
        a.vx -= dx; a.vy -= dy; b.vx += dx; b.vy += dy
      }
    }
    links.forEach(({ s, t }) => {
      const dx = t.x - s.x
      const dy = t.y - s.y
      const d = Math.sqrt(dx * dx + dy * dy) || 1
      const f = ((d - 90) / d) * 0.05 * alpha
      s.vx += dx * f; s.vy += dy * f; t.vx -= dx * f; t.vy -= dy * f
    })
    nodes.forEach((n) => {
      const [ax, ay] = n.kind === 'p' ? ANCHORS[n.p.wing] : [W / 2, H / 2]
      const k = n.kind === 'p' ? 0.02 : 0.006
      n.vx += (ax - n.x) * k * alpha
      n.vy += (ay - n.y) * k * alpha
      n.x += n.vx; n.y += n.vy
      n.vx *= 0.55; n.vy *= 0.55
      n.x = Math.max(60, Math.min(W - 60, n.x))
      n.y = Math.max(40, Math.min(H - 40, n.y))
    })
  }
  // Étire le résultat pour occuper toute la surface.
  const xs = nodes.map((n) => n.x)
  const ys = nodes.map((n) => n.y)
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  nodes.forEach((n) => {
    const mx = W < 600 ? 45 : 80
    n.x = mx + ((n.x - x0) / (x1 - x0 || 1)) * (W - 2 * mx)
    n.y = 50 + ((n.y - y0) / (y1 - y0 || 1)) * (H - 110)
  })
  return { nodes, links, tags, W, H }
}

export const code = (p) => `${p.id.slice(0, 3).toUpperCase()}-${String(projects.indexOf(p) + 1).padStart(2, '0')}`

export default function Projects({ select }) {
  const [view, setView] = useState(select ? 'dossier' : 'graph')
  const [sel, setSel] = useState(select || null)
  useEffect(() => {
    if (select) {
      setSel(select)
      setView('dossier')
    }
  }, [select])

  const openDossier = (id) => {
    setSel(id)
    setView('dossier')
  }

  return (
    <div className="app projects2">
      <div className="p-toolbar">
        <div className="seg" role="tablist" aria-label={tx('Affichage', 'View')}>
          <button role="tab" aria-selected={view === 'graph'} className={view === 'graph' ? 'on' : ''} onClick={() => setView('graph')}>◉ {tx('Graphe', 'Graph')}</button>
          <button role="tab" aria-selected={view === 'list'} className={view === 'list' ? 'on' : ''} onClick={() => setView('list')}>☰ {tx('Liste', 'List')}</button>
        </div>
        <div className="legend">
          {Object.entries(wings).map(([k, w]) => (
            <span key={k} style={{ '--c': w.color }}>
              <i /> {w.label.split(' ·')[0]}
            </span>
          ))}
        </div>
      </div>
      {view === 'graph' && <Graph onOpen={openDossier} />}
      {view === 'list' && <List onOpen={openDossier} />}
      {view === 'dossier' && sel && <Dossier id={sel} onOpen={openDossier} onBack={() => setView('graph')} />}
    </div>
  )
}

function Graph({ onOpen }) {
  const { rootRef } = useOS()
  const format = rootRef.current?.classList.contains('os-narrow') ? 'tall' : 'wide'
  const g = useMemo(() => buildGraph(format), [format])
  const { W, H } = g
  const [hover, setHover] = useState(null)
  const [lock, setLock] = useState(null)
  const focus = hover || lock

  // Ensemble des nœuds liés au nœud survolé / verrouillé.
  const lit = useMemo(() => {
    if (!focus) return null
    const s = new Set([focus])
    g.links.forEach(({ s: a, t }) => {
      if (a.id === focus) s.add(t.id)
      if (t.id === focus) s.add(a.id)
    })
    return s
  }, [focus, g])

  const hp = hover && !hover.startsWith('t:') ? projects.find((p) => p.id === hover) : null
  const lockedTag = lock?.startsWith('t:') ? lock.slice(2) : null

  return (
    <div className="graph-wrap" onPointerLeave={() => setHover(null)}>
      <svg viewBox={`0 0 ${W} ${H}`} className="graph" role="img" aria-label={tx('Graphe des projets reliés par leurs technologies', 'Graph of projects linked by their technologies')}>
        <defs>
          <radialGradient id="nodeGlow">
            <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="links">
          {g.links.map(({ s, t }, i) => {
            const on = lit && lit.has(s.id) && lit.has(t.id) && (s.id === focus || t.id === focus)
            return (
              <line key={i} x1={s.x} y1={s.y} x2={t.x} y2={t.y} className={on ? 'on' : lit ? 'dim' : ''} style={{ '--c': wings[s.p.wing].color }} />
            )
          })}
        </g>
        {g.nodes
          .filter((n) => n.kind === 't')
          .map((n) => (
            <g
              key={n.id}
              className={`tag ${lit ? (lit.has(n.id) ? 'on' : 'dim') : ''} ${lock === n.id ? 'locked' : ''}`}
              transform={`translate(${n.x} ${n.y})`}
              onPointerEnter={() => setHover(n.id)}
              onClick={() => setLock(lock === n.id ? null : n.id)}
            >
              <rect x={-5} y={-5} width={10} height={10} transform="rotate(45)" />
              <text y={20} textAnchor="middle">{n.t}</text>
            </g>
          ))}
        {g.nodes
          .filter((n) => n.kind === 'p')
          .map((n, i) => {
            const r = n.p.flagship ? 17 : 12
            return (
              <g
                key={n.id}
                className={`pnode ${lit ? (lit.has(n.id) ? 'on' : 'dim') : ''}`}
                style={{ '--c': wings[n.p.wing].color, '--d': `${(i % 5) * -1.3}s` }}
                transform={`translate(${n.x} ${n.y})`}
                onPointerEnter={() => setHover(n.id)}
                onClick={() => onOpen(n.id)}
                tabIndex={0}
                role="button"
                aria-label={tx(`Ouvrir le dossier ${n.p.title}`, `Open the ${n.p.title} file`)}
                onKeyDown={(e) => e.key === 'Enter' && onOpen(n.id)}
              >
                <g className="float">
                  <circle r={r * 2.4} fill="url(#nodeGlow)" className="glow" />
                  {n.p.flagship && <circle r={r + 6} className="ring" />}
                  <circle r={r} className="core" />
                  <text y={r + 16} textAnchor="middle">{n.p.short}</text>
                </g>
              </g>
            )
          })}
      </svg>
      <div className="graph-hud">
        {hp ? (
          <div className="hud-card" style={{ '--c': wings[hp.wing].color }}>
            <span className="mono small">DOSSIER #{code(hp)} {hp.flagship && tx('· PHARE', '· FLAGSHIP')}</span>
            <strong>{hp.title.split(' — ')[0]}</strong>
            <span className="small mute">{hp.meta}</span>
            <span className="small">{tx('Clique pour ouvrir le dossier →', 'Click to open the file →')}</span>
          </div>
        ) : lockedTag ? (
          <div className="hud-card">
            <span className="mono small">{tx('FILTRE', 'FILTER')} · {lockedTag}</span>
            {projects
              .filter((p) => p.tags.includes(lockedTag))
              .map((p) => (
                <button key={p.id} className="hud-link" onClick={() => onOpen(p.id)} style={{ '--c': wings[p.wing].color }}>
                  ● {p.title.split(' — ')[0]}
                </button>
              ))}
          </div>
        ) : (
          <div className="hud-hint mono small">
            {tx('Survole un nœud · clique une techno ◆ pour filtrer · clique un projet ● pour ouvrir son dossier', 'Hover a node · click a tech ◆ to filter · click a project ● to open its file')}
          </div>
        )}
      </div>
    </div>
  )
}

function List({ onOpen }) {
  return (
    <div className="grid plist">
      {projects.map((p) => (
        <button key={p.id} className="card" style={{ '--c': wings[p.wing].color }} onClick={() => onOpen(p.id)}>
          <span className="card-top mono small">
            <span>#{code(p)}</span>
            {p.flagship && <span className="badge">{tx('PHARE', 'FLAGSHIP')}</span>}
          </span>
          <strong>{p.title.split(' — ')[0]}</strong>
          <span className="small mute">{p.meta}</span>
          <span className="chips">
            {p.tags.slice(0, 3).map((s) => (
              <span key={s} className="chip">{s}</span>
            ))}
          </span>
        </button>
      ))}
    </div>
  )
}

/* ---------- Dossier classifié ---------- */
const GLYPHS = '█▓▒░#$%&@<>/\\=+*01'
function Decrypt({ text, speed = 1 }) {
  const [out, setOut] = useState(text)
  const ref = useRef(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setOut(text)
    const start = performance.now()
    const dur = Math.min(1400, 250 + text.length * 4) / speed
    const tick = (now) => {
      const k = Math.min(1, (now - start) / dur)
      const n = Math.floor(text.length * k)
      let s = text.slice(0, n)
      for (let i = n; i < text.length; i++) s += text[i] === ' ' ? ' ' : GLYPHS[(i * 7 + Math.floor(now / 50)) % GLYPHS.length]
      setOut(s)
      if (k < 1) ref.current = requestAnimationFrame(tick)
    }
    ref.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(ref.current)
  }, [text, speed])
  return <span aria-label={text}>{out}</span>
}

const LINK_LABELS = { github: tx('Code GitHub', 'GitHub code'), video: tx('Vidéo démo', 'Demo video'), demo: tx('Démo en ligne', 'Live demo'), page: tx('Page officielle', 'Official page') }

// Étude de cas : pipeline animé → résultats chiffrés (+ média si fourni).
function CaseStudy({ p, color }) {
  const cs = caseStudies[p.id]
  if (!cs) return null
  const metrics = p.points.map((pt) => {
    const m = pt.match(/^([−\-+<>≈~]?\s?[\d][\d\s,./]*\s?(?:%|s|ms|km|\/\d+)?)\s*(.*)$/)
    return m && m[2] ? { big: m[1].trim(), label: m[2].replace(/^[·:/\-]\s*/, '') } : { big: null, label: pt }
  })
  const media = cs.media && /^(media\/|https:\/\/)/.test(cs.media.src || '') ? cs.media : null
  return (
    <section className="case" style={{ '--c': color }}>
      <h3 className="mono">{tx('// ÉTUDE DE CAS', '// CASE STUDY')}</h3>
      {media && (
        <figure className="case-media">
          {media.type === 'video' ? (
            <video src={media.src} poster={media.poster} controls muted playsInline preload="metadata" aria-label={media.alt} />
          ) : (
            <img src={media.src} alt={media.alt || p.title} loading="lazy" />
          )}
        </figure>
      )}
      <div className="case-step">
        <span className="case-n mono">01</span>
        <div>
          <strong>{tx('Le pipeline', 'The pipeline')}</strong>
          <ol className="flow">
            {(tx(cs.flow, cs.flowEn || cs.flow)).map((f, i) => (
              <li key={f} className="mono small" style={{ '--i': i }}>
                {f}
              </li>
            ))}
          </ol>
        </div>
      </div>
      {metrics.length > 0 && (
        <div className="case-step">
          <span className="case-n mono">02</span>
          <div>
            <strong>{tx('Les résultats', 'The results')}</strong>
            <div className="metrics">
              {metrics.map((m, i) => (
                <div key={i} className={`metric ${m.big ? '' : 'plain'}`}>
                  {m.big && <b>{m.big}</b>}
                  <span className="small">{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

function Dossier({ id, onOpen, onBack }) {
  const p = projects.find((x) => x.id === id)
  const scroller = useRef(null)
  useEffect(() => {
    scroller.current?.scrollTo?.(0, 0)
  }, [id])
  if (!p) return null
  const color = wings[p.wing].color
  const prod = /production/i.test(p.meta)
  const links = Object.entries(p.links || {}).filter(([, u]) => /^https:\/\//.test(u || ''))
  const related = projects
    .filter((o) => o.id !== p.id)
    .map((o) => ({ o, shared: o.tags.filter((t) => p.tags.includes(t)) }))
    .filter((r) => r.shared.length)
    .sort((a, b) => b.shared.length - a.shared.length)
    .slice(0, 4)

  return (
    <div className="dossier-wrap" ref={scroller}>
      <article key={p.id} className="dossier" style={{ '--c': color }}>
        <button className="back mono" onClick={onBack}>{tx('← retour au graphe', '← back to the graph')}</button>
        <header className="d-head">
          <div>
            <div className="mono small d-class">{tx('CLASSIFICATION : CONFIDENTIEL', 'CLASSIFICATION: CONFIDENTIAL')} · YK/ATLAS</div>
            <div className="d-code mono">DOSSIER #{code(p)}</div>
            <h2><Decrypt text={p.title} speed={1.6} /></h2>
            <div className="mono small mute">{p.meta}</div>
          </div>
          <div className="stamps">
            {p.flagship && <span className="stamp gold">{tx('PROJET PHARE', 'FLAGSHIP PROJECT')}</span>}
            {p.status === 'en cours' ? (
              <span className="stamp gold live">{tx('OPÉRATION EN COURS', 'OPERATION IN PROGRESS')}</span>
            ) : (
              <span className={`stamp ${prod ? 'green' : ''}`}>{prod ? tx('EN PRODUCTION', 'IN PRODUCTION') : tx('MISSION ACCOMPLIE', 'MISSION ACCOMPLISHED')}</span>
            )}
          </div>
        </header>
        <dl className="d-fields">
          <div><dt>{tx('Pôle', 'Track')}</dt><dd style={{ color }}>{wings[p.wing].label}</dd></div>
          {p.year && <div><dt>{tx('Période', 'Period')}</dt><dd className="mono">{p.year}</dd></div>}
          {p.team && <div><dt>{tx('Équipe', 'Team')}</dt><dd>{p.team}</dd></div>}
          <div><dt>Concepts</dt><dd>{p.tags.join(' · ')}</dd></div>
          <div><dt>{tx('Arsenal', 'Toolkit')}</dt><dd className="chips">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</dd></div>
        </dl>
        <section>
          <h3 className="mono">{tx('// RAPPORT', '// REPORT')}</h3>
          <p className="d-report"><Decrypt text={p.desc} /></p>
        </section>
        <CaseStudy p={p} color={color} />
        {links.length > 0 && (
          <section>
            <h3 className="mono">{tx('// PIÈCES À CONVICTION', '// EVIDENCE')}</h3>
            <div className="row">
              {links.map(([k, url]) => (
                <a key={k} className="btn" href={url} target="_blank" rel="noopener noreferrer">
                  {LINK_LABELS[k] || k} ↗
                </a>
              ))}
            </div>
          </section>
        )}
        {p.points.length > 0 && (
          <section>
            <h3 className="mono">{tx('// RÉSULTATS DE MISSION', '// MISSION RESULTS')}</h3>
            <div className="d-results">
              {p.points.map((pt) => (
                <div key={pt} className="result">▸ {pt}</div>
              ))}
            </div>
          </section>
        )}
        {related.length > 0 && (
          <section>
            <h3 className="mono">{tx('// DOSSIERS LIÉS', '// RELATED FILES')}</h3>
            <div className="d-related">
              {related.map(({ o, shared }) => (
                <button key={o.id} onClick={() => onOpen(o.id)} style={{ '--c': wings[o.wing].color }}>
                  <span className="mono small">#{code(o)}</span>
                  <strong>{o.title.split(' — ')[0]}</strong>
                  <span className="small mute">via {shared.join(', ')}</span>
                </button>
              ))}
            </div>
          </section>
        )}
        <footer className="mono small mute">{tx('— fin du dossier · youssef@atlas —', '— end of file · youssef@atlas —')}</footer>
      </article>
    </div>
  )
}
