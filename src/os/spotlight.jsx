import { useEffect, useMemo, useRef, useState } from 'react'
import { ctf, projects, skills, timeline, wings } from '../data'
import { APPS, DESKTOP_ORDER, ICONS } from './apps'
import { t as tx } from '../i18n'

const KIND = { Projet: tx('Projet', 'Project'), Parcours: tx('Parcours', 'Journey'), Commande: tx('Commande', 'Command') }
const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

// Index de recherche : apps, projets, CTF, talents, parcours, commandes.
function buildIndex() {
  const items = []
  for (const id of DESKTOP_ORDER) items.push({ kind: 'App', label: APPS[id].label, sub: APPS[id].title || '', icon: ICONS[id], c: APPS[id].color, go: [id] })
  for (const p of projects)
    items.push({ kind: 'Projet', label: p.title.split(' — ')[0], sub: p.short || p.meta || '', extra: [...(p.stack || []), ...(p.tags || [])].join(' '), glyph: '▦', c: wings[p.wing]?.color, go: ['projects', { select: p.id }] })
  for (const r of ctf) items.push({ kind: 'CTF', label: r.event, sub: `${r.rank} · ${r.year}`, extra: r.detail, glyph: '⚑', c: '#5BE3A9', go: ['ctf'] })
  for (const g of timeline)
    for (const it of g.items || []) items.push({ kind: 'Parcours', label: it.title, sub: it.date, extra: it.text, glyph: '↝', c: '#E8C48A', go: ['path'] })
  for (const g of skills) for (const w of g.words || []) items.push({ kind: 'Talent', label: w, sub: g.group, glyph: '⬡', c: g.color, go: ['skills', { focus: w }] })
  for (const [cmd, sub] of [
    ['whoami', tx('qui est Youssef ?', 'who is Youssef?')],
    ['coffee', tx('une pause café', 'a coffee break')],
    ['sudo hire youssef', tx('la commande la plus utile', 'the most useful command')],
  ])
    items.push({ kind: 'Commande', label: `$ ${cmd}`, sub, glyph: '>_', c: '#5BE3A9', go: ['terminal', { run: cmd }] })
  return items.map((it) => ({ ...it, hay: norm(`${it.label} ${it.sub} ${it.extra || ''} ${it.kind}`) }))
}

function score(it, q) {
  const l = norm(it.label)
  if (l.startsWith(q)) return 3
  if (l.includes(q)) return 2
  return it.hay.includes(q) ? 1 : 0
}

export default function Spotlight({ onClose, open }) {
  const index = useMemo(buildIndex, [])
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true })
  }, [])

  const results = useMemo(() => {
    const nq = norm(q.trim())
    if (!nq) return index.filter((x) => x.kind === 'App' || x.kind === 'Commande')
    return index
      .map((x) => ({ x, s: score(x, nq) }))
      .filter((r) => r.s)
      .sort((a, b) => b.s - a.s)
      .slice(0, 9)
      .map((r) => r.x)
  }, [q, index])

  useEffect(() => {
    setI(0)
  }, [q])
  useEffect(() => {
    listRef.current?.querySelector('.on')?.scrollIntoView({ block: 'nearest' })
  }, [i])

  const run = (it) => {
    if (!it) return
    const [app, props] = it.go
    open(app, props ? { ...props, n: Date.now() } : undefined)
    onClose()
  }

  const onKey = (e) => {
    e.stopPropagation()
    if (e.key === 'Escape') onClose()
    else if (e.key === 'ArrowDown') (e.preventDefault(), setI((v) => Math.min(results.length - 1, v + 1)))
    else if (e.key === 'ArrowUp') (e.preventDefault(), setI((v) => Math.max(0, v - 1)))
    else if (e.key === 'Enter') run(results[i])
  }

  return (
    <div className="spot-veil" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="spot" role="dialog" aria-label={tx('Recherche', 'Search')} onKeyDown={onKey}>
        <div className="spot-in">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
          <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx('Chercher un projet, une techno, un CTF, une commande…', 'Search a project, a tech, a CTF, a command…')} aria-label={tx('Rechercher', 'Search')} spellCheck="false" />
          <kbd>{tx('Échap', 'Esc')}</kbd>
        </div>
        <ul ref={listRef} className="spot-list" role="listbox">
          {results.map((it, k) => (
            <li key={`${it.kind}-${it.label}-${k}`} role="option" aria-selected={k === i} className={k === i ? 'on' : ''} onPointerEnter={() => setI(k)} onClick={() => run(it)} style={{ '--c': it.c }}>
              <span className="spot-ic">{it.icon || it.glyph}</span>
              <span className="spot-txt">
                <strong>{it.label}</strong>
                {it.sub && <span className="small mute">{it.sub}</span>}
              </span>
              <span className="spot-kind mono">{KIND[it.kind] || it.kind}</span>
            </li>
          ))}
          {!results.length && <li className="spot-empty small mute">{tx('Aucun résultat. Essaie « RAG », « CTF » ou « React ».', 'No results. Try “RAG”, “CTF” or “React”.')}</li>}
        </ul>
        <div className="spot-foot mono small mute">{tx('↑↓ naviguer · ↵ ouvrir · Ctrl K pour rouvrir', '↑↓ navigate · ↵ open · Ctrl K to reopen')}</div>
      </div>
    </div>
  )
}
