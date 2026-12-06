import { useEffect, useMemo, useRef, useState } from 'react'
import { about, ctf, languages, profile, projects, recon, skills, timeline, wings } from '../data/content'
import { useOS } from './OS'

const asset = (p) => `${import.meta.env.BASE_URL}${p}`
const openChat = () => document.getElementById('yak-fab')?.click()

/* ---------------- À propos ---------------- */
function About() {
  const { open } = useOS()
  return (
    <div className="app about">
      <div className="about-head">
        <img src={asset(profile.photo)} alt={profile.name} width="120" height="120" />
        <div>
          <div className="mono mute">// {profile.tagline}</div>
          <h1>
            {profile.first} <span className="grad">{profile.last}</span>
          </h1>
          <div className="mono small">◆ {profile.location} &nbsp; ◆ {profile.school}</div>
        </div>
      </div>
      <blockquote>« {profile.signature} »</blockquote>
      {about.text.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <div className="modules">
        {about.modules.map((m) => (
          <div key={m.tag} className="module" style={{ '--c': m.color }}>
            <span className="mono">[{m.tag}]</span>
            <strong>{m.title}</strong>
            <span className="small">{m.desc}</span>
          </div>
        ))}
      </div>
      <div className="row">
        <button className="btn primary" onClick={() => open('projects')}>Voir les projets →</button>
        <button className="btn" onClick={() => open('contact')}>./contact.sh</button>
      </div>
    </div>
  )
}

/* ---------------- Projets ---------------- */
function Projects({ select }) {
  const [filter, setFilter] = useState('all')
  const [sel, setSel] = useState(select || null)
  useEffect(() => {
    if (select) setSel(select)
  }, [select])
  const list = projects.filter((p) => filter === 'all' || p.wing === filter)
  const cur = projects.find((p) => p.id === sel)
  return (
    <div className="app projects">
      <aside className="side">
        <div className="mono mute small">~/projects</div>
        {[['all', 'Tous', '#C7C7E0'], ...Object.entries(wings).map(([k, v]) => [k, v.label.split(' ·')[0], v.color])].map(([k, label, c]) => (
          <button key={k} className={`side-item ${filter === k ? 'on' : ''}`} style={{ '--c': c }} onClick={() => { setFilter(k); setSel(null) }}>
            <span className="dot" /> {label}
            <span className="count">{k === 'all' ? projects.length : projects.filter((p) => p.wing === k).length}</span>
          </button>
        ))}
      </aside>
      <div className="main">
        {cur ? (
          <article className="detail" style={{ '--c': wings[cur.wing].color }}>
            <button className="back mono" onClick={() => setSel(null)}>← cd ..</button>
            {cur.flagship && <span className="badge">PROJET PHARE</span>}
            <div className="mono small mute">{cur.meta}</div>
            <h2>{cur.title}</h2>
            <p>{cur.desc}</p>
            {cur.points.length > 0 && (
              <ul className="points">
                {cur.points.map((pt) => (
                  <li key={pt}>▸ {pt}</li>
                ))}
              </ul>
            )}
            <div className="chips">
              {cur.stack.map((s) => (
                <span key={s} className="chip">{s}</span>
              ))}
            </div>
          </article>
        ) : (
          <>
            <div className="mono mute small">$ grep -r "build | break" ~/projects/ — {list.length} résultats</div>
            <div className="grid">
              {list.map((p) => (
                <button key={p.id} className="card" style={{ '--c': wings[p.wing].color }} onClick={() => setSel(p.id)}>
                  <span className="card-top mono small">
                    <span>//{p.wing}</span>
                    {p.flagship && <span className="badge">PHARE</span>}
                  </span>
                  <strong>{p.title.split(' — ')[0]}</strong>
                  <span className="small mute">{p.meta}</span>
                  <span className="chips">
                    {p.stack.slice(0, 3).map((s) => (
                      <span key={s} className="chip">{s}</span>
                    ))}
                  </span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

/* ---------------- CTF ---------------- */
function CTF() {
  return (
    <div className="app ctf">
      <div className="mono"><span className="g">$</span> cat ~/.local/share/ctf/flags.txt</div>
      <div className="mono small mute">{ctf.length} flags captured</div>
      <table>
        <thead>
          <tr><th>rank</th><th>event</th><th>year</th></tr>
        </thead>
        <tbody>
          {ctf.map((c) => (
            <tr key={c.event}>
              <td className="rank">⚑ {c.rank}</td>
              <td>
                <strong>{c.event}</strong>
                {c.detail && <div className="small mute">{c.detail}</div>}
              </td>
              <td className="mono mute">{c.year}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ---------------- Parcours ---------------- */
function Path() {
  return (
    <div className="app path">
      {timeline.map((g) => (
        <section key={g.group}>
          <h3 className="mono">// {g.group}</h3>
          <ol>
            {g.items.map((it) => (
              <li key={it.title}>
                <span className="date mono small">{it.date}</span>
                <strong>{it.title}</strong>
                {it.text && <p className="small">{it.text}</p>}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}

/* ---------------- Compétences ---------------- */
function Skills() {
  return (
    <div className="app skills">
      <div className="cols">
        {skills.map((g) => (
          <section key={g.group} style={{ '--c': g.color }}>
            <h3 className="mono">[ {g.group} ]</h3>
            <ul>
              {g.items.map((s) => (
                <li key={s}>▸ {s}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mono small">◆ Langues : {languages}</p>
    </div>
  )
}

/* ---------------- Contact ---------------- */
function Contact() {
  return (
    <div className="app contact">
      <div className="mono g">$ ./contact.sh --open</div>
      <h2>Construisons quelque chose de solide.</h2>
      <p>
        Ouvert aux opportunités en IA, cybersécurité et ingénierie logicielle — stages, projets, collaborations. Basé à Casablanca,
        disponible en remote.
      </p>
      <a className="btn primary big" href={`mailto:${profile.email}`}>{profile.email}</a>
      <div className="row">
        <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <button className="btn" onClick={openChat}>◎ Parler à YAK-bot</button>
      </div>
      <p className="small mute">© 2026 {profile.name}</p>
    </div>
  )
}

/* ---------------- Terminal ---------------- */
const COLORS = { mute: '#6E6E92', green: '#5BE3A9', text: '#C7C7E0', gold: '#E8C48A', violet: '#8B84FF', red: '#FF6B8B' }

function Terminal() {
  const { open } = useOS()
  const [lines, setLines] = useState([])
  const [ready, setReady] = useState(false)
  const [input, setInput] = useState('')
  const [hist, setHist] = useState([])
  const [hi, setHi] = useState(-1)
  const endRef = useRef(null)
  const inputRef = useRef(null)

  // Animation « recon » au démarrage.
  useEffect(() => {
    let i = 0
    let id
    const step = () => {
      if (i < recon.length) {
        const l = recon[i++]
        setLines((ls) => [...ls, l])
        id = setTimeout(step, 140 + Math.random() * 120)
      } else {
        setLines((ls) => [...ls, { t: '' }, { t: 'Tape `help` pour la liste des commandes.', c: 'mute' }])
        setReady(true)
      }
    }
    id = setTimeout(step, 300)
    return () => clearTimeout(id)
  }, [])

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest' })
  }, [lines])

  const commands = useMemo(
    () => ({
      help: () => [
        { t: 'Commandes disponibles :', c: 'green' },
        ...[
          ['whoami', 'qui suis-je'],
          ['ls projects', 'liste des projets'],
          ['cat <projet>', 'ouvre un projet (ex. cat najda)'],
          ['ctf', 'palmarès CTF'],
          ['skills', 'compétences'],
          ['parcours', 'expériences et formation'],
          ['contact', 'me contacter'],
          ['yakbot', "parler à l'assistant IA"],
          ['open <app>', 'about · projects · ctf · path · skills · contact'],
          ['clear', "efface l'écran"],
        ].map(([a, b]) => ({ t: `  ${a.padEnd(14)} ${b}`, c: 'text' })),
      ],
      whoami: () => [
        { t: profile.name, c: 'green' },
        { t: `${profile.tagline} — ${profile.school}`, c: 'text' },
        { t: `« ${profile.signature} »`, c: 'gold' },
      ],
      ls: (arg) => {
        if (arg && !arg.startsWith('proj')) return [{ t: 'projects/  ctf/  skills/  parcours/  contact.sh', c: 'violet' }]
        return projects.map((p) => ({ t: `  ${p.id.padEnd(12)} ${p.flagship ? '★' : ' '} ${p.title.split(' — ')[0]}`, c: p.flagship ? 'gold' : 'text' }))
      },
      cat: (arg) => {
        const p = projects.find((x) => x.id === arg || x.short.toLowerCase() === (arg || '').toLowerCase())
        if (!p) return [{ t: `cat: ${arg || ''}: projet introuvable (essaie \`ls projects\`)`, c: 'red' }]
        open('projects', { select: p.id })
        return [{ t: `Ouverture de ${p.title}…`, c: 'green' }]
      },
      ctf: () => (open('ctf'), [{ t: `${ctf.length} flags captured. Ouverture de flags.txt…`, c: 'green' }]),
      skills: () => (open('skills'), [{ t: 'Ouverture des compétences…', c: 'green' }]),
      parcours: () => (open('path'), [{ t: 'Ouverture du parcours…', c: 'green' }]),
      contact: () => (open('contact'), [{ t: profile.email, c: 'gold' }]),
      yakbot: () => (openChat(), [{ t: 'Connexion à YAK-bot…', c: 'green' }]),
      open: (arg = '') => (open(arg === 'parcours' ? 'path' : arg) ? [{ t: `Ouverture de ${arg}…`, c: 'green' }] : [{ t: `open: ${arg}: application inconnue`, c: 'red' }]),
      sudo: (arg) =>
        /hire|recrute|embauche/i.test(arg || '')
          ? (open('contact'), [{ t: '[sudo] accès accordé. Excellente décision. 🚀', c: 'green' }])
          : [{ t: "youssef n'est pas dans le fichier sudoers. Cet incident sera signalé. 😉", c: 'red' }],
      'rm': () => [{ t: 'rm: opération refusée — système durci.', c: 'red' }],
      exit: () => [{ t: 'Il n\'y a pas de sortie. Seulement plus de projets.', c: 'violet' }],
    }),
    [open],
  )

  const run = (raw) => {
    const cmd = raw.trim()
    const echo = { t: `youssef@atlas:~$ ${cmd}`, c: 'mute' }
    if (!cmd) return setLines((ls) => [...ls, echo])
    setHist((h) => [cmd, ...h].slice(0, 30))
    setHi(-1)
    if (cmd === 'clear') return setLines([])
    const [name, ...rest] = cmd.split(/\s+/)
    // Object.hasOwn : sinon `valueOf`, `constructor` ou `__proto__` résolvent vers
    // Object.prototype et font planter toute l'application.
    const key = name.toLowerCase()
    const fn = Object.hasOwn(commands, key) ? commands[key] : null
    const out = fn ? fn(rest.join(' ')) : [{ t: `${name}: commande introuvable. Tape \`help\`.`, c: 'red' }]
    setLines((ls) => [...ls, echo, ...out].slice(-400))
  }

  const onKey = (e) => {
    if (e.key === 'Enter') {
      run(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const n = Math.min(hist.length - 1, hi + 1)
      if (n >= 0) {
        setHi(n)
        setInput(hist[n])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const n = hi - 1
      setHi(n)
      setInput(n >= 0 ? hist[n] : '')
    }
    e.stopPropagation()
  }

  return (
    <div className="app terminal" onClick={() => inputRef.current?.focus({ preventScroll: true })}>
      {lines.map((l, i) => (
        <div key={i} className="tl" style={{ color: COLORS[l.c] || COLORS.text }}>
          {l.t || ' '}
        </div>
      ))}
      {ready && (
        <div className="tl prompt">
          <span style={{ color: COLORS.green }}>youssef@atlas:~$&nbsp;</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            maxLength={200}
            aria-label="Commande du terminal"
            spellCheck="false"
            autoComplete="off"
            autoCapitalize="off"
          />
        </div>
      )}
      <div ref={endRef} />
    </div>
  )
}


// Icônes au trait (24×24), dessinées pour l'OS.
const I = (d) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
)
export const ICONS = {
  about: I(<><circle cx="12" cy="8" r="3.6" /><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4" /></>),
  projects: I(<><path d="M3 7.5V18a1.5 1.5 0 0 0 1.5 1.5h15A1.5 1.5 0 0 0 21 18V9a1.5 1.5 0 0 0-1.5-1.5H12l-2-2.5H4.5A1.5 1.5 0 0 0 3 6.5z" /><path d="M3 10.5h18" /></>),
  ctf: I(<><path d="M5 21V4" /><path d="M5 4.5c4-2 7 2 11 0 1-.5 2-.6 3-.5v9c-1-.1-2 0-3 .5-4 2-7-2-11 0" /></>),
  path: I(<><circle cx="6" cy="18" r="2.2" /><circle cx="18" cy="6" r="2.2" /><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8" /></>),
  skills: I(<><rect x="6" y="6" width="12" height="12" rx="2" /><rect x="9.5" y="9.5" width="5" height="5" rx="1" /><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" /></>),
  contact: I(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></>),
  terminal: I(<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m7 9 3 3-3 3M12.5 15H17" /></>),
  yakbot: I(<><rect x="4" y="8" width="16" height="11" rx="3" /><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16h5" /><circle cx="12" cy="3.5" r="1" /></>),
}

export const APPS = {
  about: { label: 'À propos', title: '~/about — Youssef Ait Karroum', glyph: '◆', color: '#8B84FF', Comp: About, x: 40, y: 52, w: 600, h: 560 },
  projects: { label: 'Projets', title: '~/projects', glyph: '▦', color: '#6C63FF', Comp: Projects, x: 56, y: 50, w: 884, h: 624 },
  ctf: { label: 'CTF', title: 'flags.txt — Palmarès CTF', glyph: '⚑', color: '#5BE3A9', Comp: CTF, x: 120, y: 70, w: 660, h: 560 },
  path: { label: 'Parcours', title: '~/parcours', glyph: '↝', color: '#E8C48A', Comp: Path, x: 100, y: 56, w: 680, h: 616 },
  skills: { label: 'Compétences', title: '~/skills', glyph: '✦', color: '#8B84FF', Comp: Skills, x: 40, y: 80, w: 900, h: 540 },
  contact: { label: 'Contact', title: './contact.sh', glyph: '@', color: '#5BE3A9', Comp: Contact, x: 200, y: 120, w: 580, h: 440 },
  terminal: { label: 'Terminal', title: 'recon@atlas — youssef.aitkarroum', glyph: '>_', color: '#5BE3A9', Comp: Terminal, x: 420, y: 300, w: 530, h: 380 },
  yakbot: { label: 'YAK-bot', glyph: '◎', color: '#E8C48A', action: openChat },
}

export const DESKTOP_ORDER = ['about', 'projects', 'ctf', 'path', 'skills', 'contact', 'terminal', 'yakbot']
