import { useEffect, useMemo, useRef, useState } from 'react'
import { about, ctf, languages, profile, projects, recon, skills, timeline, wings } from '../data/content'
import { useOS } from './OS'
import Projects from './projects'
import { QuestLog, Scoreboard, SkillTree } from './showcase'
import { sfx } from './sound'
import { Breach, SECRET_B64, submitFlag } from './breach'
import { Arcade } from './arcade'
import { visitorScan } from './visitor'
import { CV } from './cv'

const asset = (p) => `${import.meta.env.BASE_URL}${p}`
// Ouvre YAK-bot (chatbot.js). S'il n'est pas chargé, on bascule sur Contact.
const openChat = () => {
  const fab = document.getElementById('yak-fab')
  if (fab) {
    fab.click()
    return true
  }
  window.dispatchEvent(new CustomEvent('yk-open', { detail: 'contact' }))
  return false
}

/* ---------------- À propos ---------------- */
const NASA = ctf.find((c) => /nasa/i.test(c.event))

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
          {profile.availability && <div className="avail-pill mono small"><span className="led" /> {profile.availability}</div>}
          {NASA && (
            <button className="nasa-pill mono small" onClick={() => open('ctf')}>
              ★ {NASA.event} · {NASA.rank}
            </button>
          )}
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
        <button className="btn" onClick={() => open('cv')}>▤ CV en PDF</button>
      </div>
    </div>
  )
}

/* ---------------- Contact ---------------- */
function Contact() {
  const { open } = useOS()
  return (
    <div className="app contact">
      <div className="mono g">$ ./contact.sh --open</div>
      <h2>Construisons quelque chose de solide.</h2>
      <p>
        Ouvert aux opportunités en IA, cybersécurité et ingénierie logicielle : stages, projets, collaborations.
      </p>
      {profile.availability && <div className="avail-pill mono"><span className="led" /> {profile.availability}</div>}
      <a className="btn primary big" href={`mailto:${profile.email}`}>{profile.email}</a>
      <div className="row">
        <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <button className="btn" onClick={() => open('cv')}>▤ CV en PDF</button>
        <button className="btn" onClick={openChat}>◎ Parler à YAK-bot</button>
      </div>
      <p className="small mute">© 2026 {profile.name}</p>
    </div>
  )
}

/* ---------------- Terminal ---------------- */
const COLORS = { mute: '#6E6E92', green: '#5BE3A9', text: '#C7C7E0', gold: '#E8C48A', violet: '#8B84FF', red: '#FF6B8B' }

function Terminal({ run: runReq, n: runN }) {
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
        setLines((ls) => [...ls, ...visitorScan(), { t: '' }, { t: 'Tape `help` pour la liste des commandes.', c: 'mute' }])
        setReady(true)
      }
    }
    id = setTimeout(step, 300)
    return () => clearTimeout(id)
  }, [])

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest' })
  }, [lines])

  // Commande lancée depuis la 3D (ex. la tasse « sudo coffee »).
  useEffect(() => {
    if (ready && runReq) run(runReq)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, runReq, runN])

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
          ['cv', 'mon CV en PDF'],
          ['scan', 'et toi, qui es-tu ?'],
          ['hack', 'pirate ce portfolio (mini-CTF)'],
          ['snake', 'mini-jeu Packet Snake'],
          ['firewall', 'mini-jeu : bloque les attaques'],
          ['scores', 'classement des mini-jeux'],
          ['clear', "efface l'écran"],
        ].map(([a, b]) => ({ t: `  ${a.padEnd(14)} ${b}`, c: 'text' })),
      ],
      whoami: () => [
        { t: profile.name, c: 'green' },
        { t: `${profile.tagline} — ${profile.school}`, c: 'text' },
        { t: `« ${profile.signature} »`, c: 'gold' },
      ],
      ls: (arg) => {
        if (/^-\w*a/.test(arg || '')) return [{ t: '.  ..  .secret  projects/  ctf/  skills/  parcours/  contact.sh', c: 'violet' }]
        if (arg && !arg.startsWith('proj')) return [{ t: 'projects/  ctf/  skills/  parcours/  contact.sh', c: 'violet' }]
        return projects.map((p) => ({ t: `  ${p.id.padEnd(12)} ${p.flagship ? '★' : ' '} ${p.title.split(' — ')[0]}`, c: p.flagship ? 'gold' : 'text' }))
      },
      cat: (arg) => {
        if (arg === '.secret' || arg === './.secret') return [{ t: SECRET_B64, c: 'gold' }, { t: '# encodé, pas chiffré ;)', c: 'mute' }]
        const p = projects.find((x) => x.id === arg || x.short.toLowerCase() === (arg || '').toLowerCase())
        if (!p) return [{ t: `cat: ${arg || ''}: projet introuvable (essaie \`ls projects\`)`, c: 'red' }]
        open('projects', { select: p.id })
        return [{ t: `Ouverture de ${p.title}…`, c: 'green' }]
      },
      ctf: () => (open('ctf'), [{ t: `${ctf.length} distinctions. Ouverture du scoreboard…`, c: 'green' }]),
      skills: () => (open('skills'), [{ t: 'Ouverture des compétences…', c: 'green' }]),
      parcours: () => (open('path'), [{ t: 'Ouverture du parcours…', c: 'green' }]),
      contact: () => (open('contact'), [{ t: profile.email, c: 'gold' }]),
      yakbot: () => (openChat() ? [{ t: 'Connexion à YAK-bot…', c: 'green' }] : [{ t: 'YAK-bot est hors ligne ici. Ouverture de contact.sh…', c: 'gold' }]),
      open: (arg = '') => (open(arg === 'parcours' ? 'path' : arg) ? [{ t: `Ouverture de ${arg}…`, c: 'green' }] : [{ t: `open: ${arg}: application inconnue`, c: 'red' }]),
      sudo: (arg) =>
        /^rm\s/.test(arg || '')
          ? (setTimeout(() => window.dispatchEvent(new Event('yk-panic')), 600), [{ t: '[sudo] mot de passe accepté. Mauvaise idée…', c: 'red' }])
          : /hire|recrute|embauche/i.test(arg || '')
          ? (open('contact'), [{ t: '[sudo] accès accordé. Excellente décision. 🚀', c: 'green' }])
          : [{ t: "youssef n'est pas dans le fichier sudoers. Cet incident sera signalé. 😉", c: 'red' }],
      coffee: () => [
        { t: '      ( (', c: 'mute' },
        { t: '       ) )', c: 'mute' },
        { t: '    ........', c: 'gold' },
        { t: '    |      |]', c: 'gold' },
        { t: '    \\      /', c: 'gold' },
        { t: "     `----'", c: 'gold' },
        { t: '[+] Café injecté. Productivité +42 %. Prêt pour le prochain CTF.', c: 'green' },
      ],
      'view-source': () => [
        { t: '<!doctype html>', c: 'mute' },
        { t: '<html lang="fr">', c: 'mute' },
        { t: '  <!-- TODO(youssef) : retirer avant la mise en prod -->', c: 'text' },
        { t: '  <!-- flag 1/3 : YK{v13w_s0urc3_l1k3_4_pr0} -->', c: 'gold' },
        { t: '  ...', c: 'mute' },
      ],
      base64: (arg = '') => {
        const m = arg.match(/^-d\s+(\S+)/)
        if (!m) return [{ t: 'usage : base64 -d <texte>', c: 'mute' }]
        try {
          return [{ t: decodeURIComponent(escape(atob(m[1]))), c: 'green' }]
        } catch {
          return [{ t: 'base64: entrée invalide', c: 'red' }]
        }
      },
      jwt: (arg = '') => {
        const parts = arg.trim().split('.')
        if (parts.length < 2) return [{ t: 'usage : jwt <jeton>', c: 'mute' }]
        try {
          const dec = (x) => JSON.stringify(JSON.parse(atob(x.replace(/-/g, '+').replace(/_/g, '/'))), null, 2)
          return [{ t: '// header', c: 'mute' }, ...dec(parts[0]).split('\n').map((t) => ({ t, c: 'violet' })), { t: '// payload', c: 'mute' }, ...dec(parts[1]).split('\n').map((t) => ({ t, c: 'green' })), { t: '// alg: none → aucune signature. Ne jamais faire ça en prod.', c: 'red' }]
        } catch {
          return [{ t: 'jwt: jeton illisible', c: 'red' }]
        }
      },
      submit: (arg = '') => {
        submitFlag(arg).then((r) =>
          setLines((ls) => [
            ...ls,
            r.ok
              ? { t: r.already ? `[=] Déjà capturé : ${r.name}` : `[+] FLAG ACCEPTÉ : ${r.name} (${r.count}/3)${r.count === 3 ? ' · ACCÈS ROOT ACCORDÉ, tape \`hack\`' : ''}`, c: 'green' }
              : { t: '[-] Flag invalide. Format : YK{...}', c: 'red' },
          ]),
        )
        return [{ t: 'Vérification du flag…', c: 'mute' }]
      },
      cv: () => (open('cv'), [{ t: '[+] Impression du CV lancée sur atlas-printer…', c: 'green' }]),
      scan: () => visitorScan(),
      nmap: () => visitorScan(),
      matrix: () => (window.dispatchEvent(new Event('yk-matrix')), [{ t: 'Suivez le lapin blanc…', c: 'green' }]),
      snake: () => (open('arcade', { game: 'snake' }), [{ t: '[*] Chargement de Packet Snake… flèches pour diriger.', c: 'green' }]),
      firewall: () => (open('arcade', { game: 'firewall' }), [{ t: '[*] Pare-feu armé. Tape les attaques avant l’impact.', c: 'green' }]),
      arcade: () => (open('arcade'), [{ t: '[*] Salle d’arcade ouverte.', c: 'green' }]),
      scores: () => (open('arcade', { game: 'board' }), [{ t: '[*] Classement local ouvert.', c: 'green' }]),
      hack: () => (open('breach'), [{ t: '[*] Lancement de breach… 3 flags cachés. Bonne chasse.', c: 'green' }]),
      rm: (arg = '') => {
        if (/-\w*r\w*f?\w*\s+\/(\*|\s|$)/.test(arg + ' ')) {
          setTimeout(() => window.dispatchEvent(new Event('yk-panic')), 600)
          return [{ t: 'rm: êtes-vous sûr ? … trop tard.', c: 'red' }]
        }
        return [{ t: 'rm: opération refusée — système durci.', c: 'red' }]
      },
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
    if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Enter') sfx('key')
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
  cv: I(<><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 15h5M10 18h3" /></>),
  breach: I(<><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z" /><path d="m9.5 12 2 2 3.5-4" /></>),
  arcade: I(<><rect x="2.5" y="7" width="19" height="11" rx="4" /><path d="M7 11v3M5.5 12.5h3" /><circle cx="15.5" cy="11.5" r=".9" /><circle cx="17.5" cy="13.8" r=".9" /></>),
  yakbot: I(<><rect x="4" y="8" width="16" height="11" rx="3" /><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16h5" /><circle cx="12" cy="3.5" r="1" /></>),
}

export const APPS = {
  about: { label: 'À propos', title: '~/about — Youssef Ait Karroum', glyph: '◆', color: '#8B84FF', Comp: About, x: 40, y: 52, w: 600, h: 560 },
  projects: { label: 'Projets', title: '~/projects — graphe de connaissances', glyph: '▦', color: '#6C63FF', Comp: Projects, x: 40, y: 46, w: 920, h: 650 },
  ctf: { label: 'CTF', title: 'scoreboard — Palmarès CTF', glyph: '⚑', color: '#5BE3A9', Comp: Scoreboard, x: 110, y: 50, w: 720, h: 640 },
  path: { label: 'Parcours', title: '~/parcours — journal de quêtes', glyph: '↝', color: '#E8C48A', Comp: QuestLog, x: 90, y: 56, w: 880, h: 620 },
  skills: { label: 'Compétences', title: '~/skills — arbre de talents', glyph: '✦', color: '#8B84FF', Comp: SkillTree, x: 30, y: 46, w: 1100, h: 660 },
  contact: { label: 'Contact', title: './contact.sh', glyph: '@', color: '#5BE3A9', Comp: Contact, x: 200, y: 120, w: 580, h: 440 },
  terminal: { label: 'Terminal', title: 'recon@atlas — youssef.aitkarroum', glyph: '>_', color: '#5BE3A9', Comp: Terminal, x: 420, y: 300, w: 530, h: 380 },
  cv: { label: 'CV', title: 'cv_youssef.pdf', glyph: '▤', color: '#E8C48A', Comp: CV, x: 260, y: 40, w: 640, h: 700 },
  breach: { label: 'Breach', title: 'breach — pirate ce portfolio', glyph: '⛨', color: '#FF6B8B', Comp: Breach, x: 160, y: 60, w: 760, h: 640 },
  arcade: { label: 'Arcade', title: 'arcade — mini-jeux & classement', glyph: '◈', color: '#5BE3A9', Comp: Arcade, x: 190, y: 50, w: 640, h: 600 },
  yakbot: { label: 'YAK-bot', glyph: '◎', color: '#E8C48A', action: openChat },
}

export const DESKTOP_ORDER = ['about', 'projects', 'ctf', 'path', 'skills', 'contact', 'terminal', 'breach', 'arcade', 'yakbot']
