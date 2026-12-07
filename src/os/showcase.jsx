import { useEffect, useMemo, useRef, useState } from 'react'
import { ctf, languages, projects, skills, timeline, wings } from '../data'
import { useOS } from './OS'
import { t as tx } from '../i18n'

const reduce = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Compteur qui monte jusqu'à `to`.
function useCount(to, ms = 900) {
  const [v, setV] = useState(reduce() ? to : 0)
  useEffect(() => {
    if (reduce()) return setV(to)
    let raf
    const t0 = performance.now()
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / ms)
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, ms])
  return v
}

/* ================= CTF : scoreboard ================= */
const NASA = ctf.find((c) => /nasa/i.test(c.event))
const NASA_PROJECT = projects.find((p) => /nasa/i.test(p.meta || ''))

export function Scoreboard() {
  const { open } = useOS()
  const rows = useMemo(() => [...ctf].sort((a, b) => (b.h ?? 0) - (a.h ?? 0)), [])
  const n = useCount(ctf.length)
  const podium = [rows[1], rows[0], rows[2]].filter(Boolean)
  const place = (r) => rows.indexOf(r) + 1
  return (
    <div className="app score">
      <header className="score-head">
        <div>
          <div className="mono small mute">$ ./scoreboard --player youssef</div>
          <h2>{tx('Palmarès CTF & compétitions', 'CTF & competition results')}</h2>
        </div>
        <div className="flag-count">
          <span className="big mono">{n}</span>
          <span className="small mute">{tx('distinctions & classements', 'awards & rankings')}</span>
        </div>
      </header>

      {NASA && (
        <section className="nasa-feature" aria-label={tx('Distinction NASA', 'NASA award')}>
          <div className="nasa-orbit" aria-hidden="true">
            <span className="planet" />
            <span className="sat" />
          </div>
          <div className="nasa-txt">
            <span className="mono small">{tx('MISSION SPÉCIALE', 'SPECIAL MISSION')} · {NASA.year}</span>
            <strong>{NASA.event}</strong>
            <span className="nasa-rank mono">★ {NASA.rank}</span>
            {NASA.detail && <span className="small">{NASA.detail}</span>}
          </div>
          {NASA_PROJECT && (
            <button className="btn" onClick={() => open('projects', { select: NASA_PROJECT.id, n: Date.now() })}>
              Dossier {NASA_PROJECT.title.split(' — ')[0]} →
            </button>
          )}
        </section>
      )}

      <div className="podium" aria-label="Podium">
        {podium.map((r) => (
          <div key={r.event} className={`step p${place(r)}`}>
            <span className="medal">{['🥇', '🥈', '🥉'][place(r) - 1]}</span>
            <strong>{r.event}</strong>
            <span className="mono rank">{r.rank}</span>
            <div className="block">
              <span className="mono">#{place(r)}</span>
            </div>
          </div>
        ))}
      </div>

      <ol className="board">
        {rows.map((r, i) => (
          <li key={r.event} style={{ '--i': i, '--w': `${Math.round((r.h ?? 0.5) * 100)}%` }}>
            <span className="pos mono">{String(i + 1).padStart(2, '0')}</span>
            <span className="flag">⚑</span>
            <span className="who">
              <strong>{r.event}</strong>
              {r.detail && <span className="small mute">{r.detail}</span>}
              <span className="bar"><span /></span>
            </span>
            <span className="rank mono">{r.rank}</span>
            <span className="year mono mute">{r.year}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ================= Compétences : arbre de technos ================= */
const TW = 900
const TH = 620

function matchProjects(word) {
  const w = word.toLowerCase()
  return projects.filter((p) => [...(p.stack || []), ...(p.tags || []), p.desc || ''].some((s) => s.toLowerCase().includes(w)))
}

export function SkillTree({ focus, n }) {
  const { open, rootRef } = useOS()
  const narrow = rootRef.current?.classList.contains('os-narrow')
  const [sel, setSel] = useState(null) // { kind: 'g'|'w', gi, word }
  const tree = useMemo(() => {
    const root = { x: TW / 2, y: 46 }
    const cols = skills.length
    return {
      root,
      groups: skills.map((g, gi) => {
        const gx = (TW / cols) * (gi + 0.5)
        const gy = 140
        const words = (g.words || []).map((w, wi) => {
          const row = Math.floor(wi / 2)
          const col = wi % 2
          return { w, x: gx + (col ? 72 : -72) + (row % 2 ? 14 : -14), y: 226 + row * 54 }
        })
        return { ...g, gi, x: gx, y: gy, words }
      }),
    }
  }, [])

  useEffect(() => {
    if (!focus) return
    const gi = skills.findIndex((g) => (g.words || []).includes(focus))
    if (gi >= 0) setSel({ kind: 'w', gi, word: focus })
  }, [focus, n])

  const curGroup = sel ? tree.groups[sel.gi] : null
  const related = sel?.kind === 'w' ? matchProjects(sel.word) : []

  return (
    <div className="app tree">
      <div className="tree-wrap">
        {narrow ? (
          <div className="tree-mobile">
            <div className="tm-root mono">◉ YK · {skills.reduce((n, g) => n + (g.words?.length || 0), 0)} {tx('talents', 'talents')}</div>
            {tree.groups.map((g) => (
              <section key={g.group} className="tm-branch" style={{ '--c': g.color }}>
                <button className={`tm-group ${sel?.gi === g.gi && sel.kind === 'g' ? 'sel' : ''}`} onClick={() => setSel({ kind: 'g', gi: g.gi })}>{g.group}</button>
                <div className="tm-words">
                  {g.words.map((w, i) => (
                    <button key={w.w} style={{ '--i': i }} className={`tm-word ${sel?.word === w.w ? 'sel' : ''}`} onClick={() => setSel({ kind: 'w', gi: g.gi, word: w.w })}>⬡ {w.w}</button>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
        <svg viewBox={`0 0 ${TW} ${TH}`} className="tree-svg" role="img" aria-label={tx('Arbre de compétences', 'Skill tree')}>
          {tree.groups.map((g) => (
            <g key={g.group} style={{ '--c': g.color }}>
              <path className="edge main" d={`M${tree.root.x},${tree.root.y} C${tree.root.x},${(tree.root.y + g.y) / 2} ${g.x},${(tree.root.y + g.y) / 2} ${g.x},${g.y}`} />
              {g.words.map((w) => (
                <path key={w.w} className={`edge ${sel?.word === w.w ? 'on' : ''}`} d={`M${g.x},${g.y} C${g.x},${(g.y + w.y) / 2} ${w.x},${(g.y + w.y) / 2 - 20} ${w.x},${w.y}`} />
              ))}
            </g>
          ))}
          <g className="tnode root" transform={`translate(${tree.root.x} ${tree.root.y})`}>
            <circle r="22" />
            <text y="5" textAnchor="middle">YK</text>
          </g>
          {tree.groups.map((g) => (
            <g key={g.group} style={{ '--c': g.color }}>
              <g className={`tnode group ${sel?.gi === g.gi && sel.kind === 'g' ? 'sel' : ''}`} transform={`translate(${g.x} ${g.y})`} onClick={() => setSel({ kind: 'g', gi: g.gi })} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setSel({ kind: 'g', gi: g.gi })}>
                <rect x="-74" y="-20" width="148" height="40" rx="12" />
                <text y="5" textAnchor="middle">{g.group}</text>
              </g>
              {g.words.map((w, i) => (
                <g
                  key={w.w}
                  className={`tnode word ${sel?.word === w.w ? 'sel' : ''}`}
                  style={{ '--i': i }}
                  transform={`translate(${w.x} ${w.y})`}
                  onClick={() => setSel({ kind: 'w', gi: g.gi, word: w.w })}
                  role="button"
                  tabIndex={0}
                  aria-label={w.w}
                  onKeyDown={(e) => e.key === 'Enter' && setSel({ kind: 'w', gi: g.gi, word: w.w })}
                >
                  <polygon points="0,-13 11.5,-6.5 11.5,6.5 0,13 -11.5,6.5 -11.5,-6.5" />
                  <text y="27" textAnchor="middle">{w.w}</text>
                </g>
              ))}
            </g>
          ))}
        </svg>
        )}
        <div className="tree-panel" style={{ '--c': curGroup?.color || '#A9A7D6' }}>
          {!sel && (
            <>
              <span className="mono small">{tx('TALENTS DÉBLOQUÉS', 'TALENTS UNLOCKED')} · {skills.reduce((n, g) => n + (g.words?.length || 0), 0)}</span>
              <p className="small">{tx("Clique une branche pour le détail, ou un talent ⬡ pour voir les projets qui l'utilisent.", 'Click a branch for details, or a talent ⬡ to see the projects that use it.')}</p>
              <p className="small mute">◆ {tx('Langues', 'Languages')} : {languages}</p>
            </>
          )}
          {sel?.kind === 'g' && (
            <>
              <span className="mono small">[ {curGroup.group} ]</span>
              <ul>
                {curGroup.items.map((it) => (
                  <li key={it}>▸ {it}</li>
                ))}
              </ul>
            </>
          )}
          {sel?.kind === 'w' && (
            <>
              <span className="mono small">TALENT · {sel.word}</span>
              {related.length ? (
                <>
                  <p className="small mute">{tx('Utilisé dans', 'Used in')} {related.length} {tx('projet', 'project')}{related.length > 1 ? 's' : ''} :</p>
                  {related.map((p) => (
                    <button key={p.id} className="hud-link" style={{ '--c': wings[p.wing]?.color }} onClick={() => open('projects', { select: p.id, n: Date.now() })}>
                      ● {p.title.split(' — ')[0]}
                    </button>
                  ))}
                </>
              ) : (
                <p className="small mute">{tx('Maîtrisé en formation, en CTF et en projets personnels.', 'Learned through coursework, CTFs and personal projects.')}</p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/* ================= Parcours : journal de quêtes ================= */
const CHAPTERS = [
  { match: /exp/i, label: tx('Quêtes principales', 'Main quests'), icon: '⚔' },
  { match: /activ|engag/i, label: tx('Quêtes secondaires', 'Side quests'), icon: '✦' },
  { match: /form|educ/i, label: tx('Entraînement', 'Training'), icon: '◈' },
  { match: /certif/i, label: 'Certifications', icon: '◇' },
]
const ALL_WORDS = skills.flatMap((g) => (g.words || []).map((w) => ({ w, c: g.color })))

export function QuestLog() {
  const quests = useMemo(
    () =>
      timeline.flatMap((g) => {
        const ch = CHAPTERS.find((c) => c.match.test(g.group)) || { label: g.group, icon: '◆' }
        return (g.items || []).map((it, i) => ({
          ...it,
          id: `${g.group}-${i}`,
          chapter: ch,
          active: /présent|present/i.test(it.date || ''),
          rewards: ALL_WORDS.filter(({ w }) => `${it.title} ${it.text}`.toLowerCase().includes(w.toLowerCase())).slice(0, 5),
        }))
      }),
    [],
  )
  const [sel, setSel] = useState(quests[0]?.id)
  const detailRef = useRef(null)
  const { rootRef } = useOS()
  const pick = (id) => {
    setSel(id)
    // Sur mobile, le détail est sous la liste : on le fait défiler à l'écran.
    if (rootRef.current?.classList.contains('os-narrow')) {
      setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 50)
    }
  }
  const q = quests.find((x) => x.id === sel) || quests[0]
  const done = quests.filter((x) => !x.active).length
  const xp = useCount(done * 250 + (quests.length - done) * 120, 1100)
  const [who, org] = (q?.title || '').split(' — ')

  return (
    <div className="app quests">
      <header className="q-head">
        <div>
          <div className="mono small mute">$ cat ~/journal.log</div>
          <h2>{tx('Journal de quêtes', 'Quest log')}</h2>
        </div>
        <div className="xp">
          <div className="mono small">{tx('NIV.', 'LVL')} {20 + done} · {xp} XP</div>
          <div className="xpbar"><span style={{ width: `${Math.round((done / quests.length) * 100)}%` }} /></div>
          <div className="small mute">{done} {tx('terminées', 'done')} · {quests.length - done} {tx('en cours', 'in progress')}</div>
        </div>
      </header>
      <div className="q-body">
        <nav className="q-list" aria-label={tx('Quêtes', 'Quests')}>
          {CHAPTERS.concat([{ label: null }]).map((ch) => {
            const list = ch.label ? quests.filter((x) => x.chapter.label === ch.label) : quests.filter((x) => !CHAPTERS.some((c) => c.label === x.chapter.label))
            if (!list.length) return null
            return (
              <section key={ch.label || 'autres'}>
                <h3 className="mono">{ch.icon || '◆'} {ch.label || tx('Autres', 'Other')}</h3>
                {list.map((x) => (
                  <button key={x.id} className={`q-item ${x.id === q.id ? 'on' : ''}`} onClick={() => pick(x.id)}>
                    <span className={`st ${x.active ? 'live' : ''}`}>{x.active ? '●' : '✓'}</span>
                    <span className="t">{x.title.split(' — ')[0]}</span>
                  </button>
                ))}
              </section>
            )
          })}
        </nav>
        {q && (
          <article key={q.id} ref={detailRef} className="q-detail">
            <span className={`q-status mono small ${q.active ? 'live' : ''}`}>{q.active ? tx('● QUÊTE EN COURS', '● QUEST IN PROGRESS') : tx('✓ QUÊTE TERMINÉE', '✓ QUEST COMPLETE')}</span>
            <h3 className="q-title">{who}</h3>
            {org && <div className="q-org">{org}</div>}
            {q.date && <div className="mono small q-date">{q.chapter.label === 'Certifications' ? '◇' : '⏱'} {q.date}</div>}
            {q.text && <p>{q.text}</p>}
            <div className="q-rewards">
              <span className="mono small mute">{tx('RÉCOMPENSES', 'REWARDS')}</span>
              <div className="chips">
                <span className="chip xpchip">+{q.active ? 120 : 250} XP</span>
                {q.rewards.map(({ w, c }) => (
                  <span key={w} className="chip" style={{ '--c': c }}>{w}</span>
                ))}
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  )
}
