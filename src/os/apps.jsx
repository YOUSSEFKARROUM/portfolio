import { useEffect, useMemo, useRef, useState } from 'react'
import { about, ctf, languages, profile, projects, recon, skills, timeline, wings } from '../data'
import { useOS } from './OS'
import Projects from './projects'
import { QuestLog, Scoreboard, SkillTree } from './showcase'
import { sfx } from './sound'
import { Breach, SECRET_B64, submitFlag } from './breach'
import { Arcade } from './arcade'
import { visitorScan } from './visitor'
import { CV } from './cv'
import { setLang, t } from '../i18n'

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
        <button className="btn primary" onClick={() => open('projects')}>{t('Voir les projets →', 'See the projects →')}</button>
        <button className="btn" onClick={() => open('contact')}>./contact.sh</button>
        <button className="btn" onClick={() => open('cv')}>{t('▤ CV en PDF', '▤ PDF résumé')}</button>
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
      <h2>{t('Construisons quelque chose de solide.', "Let's build something solid.")}</h2>
      <p>
        {t('Ouvert aux opportunités en IA, cybersécurité et ingénierie logicielle : stages, projets, collaborations.', 'Open to opportunities in AI, cybersecurity and software engineering: internships, projects, collaborations.')}
      </p>
      {profile.availability && <div className="avail-pill mono"><span className="led" /> {profile.availability}</div>}
      <a className="btn primary big" href={`mailto:${profile.email}`}>{profile.email}</a>
      <div className="row">
        <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <button className="btn" onClick={() => open('cv')}>{t('▤ CV en PDF', '▤ PDF résumé')}</button>
        <button className="btn" onClick={openChat}>{t('◎ Parler à YAK-bot', '◎ Talk to YAK-bot')}</button>
      </div>
      <p className="small mute">© 2026 {profile.name}</p>
    </div>
  )
}

/* ---------------- Terminal ---------------- */
const COLORS = { mute: '#6E6E92', green: '#8DB59B', text: '#C7C7E0', gold: '#E2A64B', violet: '#A9A7D6', red: '#D7735F' }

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
        setLines((ls) => [...ls, ...visitorScan(), { t: '' }, { t: t('Tape `help` pour la liste des commandes.', 'Type `help` to list the commands.'), c: 'mute' }])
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
        { t: t('Commandes disponibles :', 'Available commands:'), c: 'green' },
        ...[
          ['whoami', t('qui suis-je', 'who am I')],
          ['ls projects', t('liste des projets', 'list the projects')],
          [t('cat <projet>', 'cat <project>'), t('ouvre un projet (ex. cat najda)', 'open a project (e.g. cat najda)')],
          ['ctf', t('palmarès CTF', 'CTF results')],
          ['skills', t('compétences', 'skills')],
          ['parcours', t('expériences et formation', 'experience and education')],
          ['contact', t('me contacter', 'get in touch')],
          ['yakbot', t("parler à l'assistant IA", 'talk to the AI assistant')],
          ['open <app>', 'about · projects · ctf · path · skills · contact'],
          ['cv', t('mon CV en PDF', 'my résumé as a PDF')],
          ['scan', t('et toi, qui es-tu ?', 'and who are you?')],
          ['hack', t('pirate ce portfolio (mini-CTF)', 'hack this portfolio (mini-CTF)')],
          ['snake', t('mini-jeu Packet Snake', 'Packet Snake mini-game')],
          ['firewall', t('mini-jeu : bloque les attaques', 'mini-game: block the attacks')],
          ['scores', t('classement des mini-jeux', 'mini-game leaderboard')],
          ['lang en|fr', t('change de langue', 'switch language')],
          ['clear', t("efface l'écran", 'clear the screen')],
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
        if (arg === '.secret' || arg === './.secret') return [{ t: SECRET_B64, c: 'gold' }, { t: t('# encodé, pas chiffré ;)', '# encoded, not encrypted ;)'), c: 'mute' }]
        const p = projects.find((x) => x.id === arg || x.short.toLowerCase() === (arg || '').toLowerCase())
        if (!p) return [{ t: t(`cat: ${arg || ''}: projet introuvable (essaie \`ls projects\`)`, `cat: ${arg || ''}: project not found (try \`ls projects\`)`), c: 'red' }]
        open('projects', { select: p.id })
        return [{ t: t(`Ouverture de ${p.title}…`, `Opening ${p.title}…`), c: 'green' }]
      },
      ctf: () => (open('ctf'), [{ t: t(`${ctf.length} distinctions. Ouverture du scoreboard…`, `${ctf.length} awards. Opening the scoreboard…`), c: 'green' }]),
      skills: () => (open('skills'), [{ t: t('Ouverture des compétences…', 'Opening skills…'), c: 'green' }]),
      parcours: () => (open('path'), [{ t: t('Ouverture du parcours…', 'Opening the journey…'), c: 'green' }]),
      contact: () => (open('contact'), [{ t: profile.email, c: 'gold' }]),
      yakbot: () => (openChat() ? [{ t: t('Connexion à YAK-bot…', 'Connecting to YAK-bot…'), c: 'green' }] : [{ t: t('YAK-bot est hors ligne ici. Ouverture de contact.sh…', 'YAK-bot is offline here. Opening contact.sh…'), c: 'gold' }]),
      open: (arg = '') => (open(arg === 'parcours' ? 'path' : arg) ? [{ t: t(`Ouverture de ${arg}…`, `Opening ${arg}…`), c: 'green' }] : [{ t: t(`open: ${arg}: application inconnue`, `open: ${arg}: unknown app`), c: 'red' }]),
      sudo: (arg) =>
        /^rm\s/.test(arg || '')
          ? (setTimeout(() => window.dispatchEvent(new Event('yk-panic')), 600), [{ t: t('[sudo] mot de passe accepté. Mauvaise idée…', '[sudo] password accepted. Bad idea…'), c: 'red' }])
          : /hire|recrute|embauche/i.test(arg || '')
          ? (open('contact'), [{ t: t('[sudo] accès accordé. Excellente décision. 🚀', '[sudo] access granted. Excellent decision. 🚀'), c: 'green' }])
          : [{ t: t("youssef n'est pas dans le fichier sudoers. Cet incident sera signalé. 😉", 'youssef is not in the sudoers file. This incident will be reported. 😉'), c: 'red' }],
      coffee: () => [
        { t: '      ( (', c: 'mute' },
        { t: '       ) )', c: 'mute' },
        { t: '    ........', c: 'gold' },
        { t: '    |      |]', c: 'gold' },
        { t: '    \\      /', c: 'gold' },
        { t: "     `----'", c: 'gold' },
        { t: t('[+] Café injecté. Productivité +42 %. Prêt pour le prochain CTF.', '[+] Coffee injected. Productivity +42%. Ready for the next CTF.'), c: 'green' },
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
        if (!m) return [{ t: t('usage : base64 -d <texte>', 'usage: base64 -d <text>'), c: 'mute' }]
        try {
          return [{ t: decodeURIComponent(escape(atob(m[1]))), c: 'green' }]
        } catch {
          return [{ t: t('base64: entrée invalide', 'base64: invalid input'), c: 'red' }]
        }
      },
      jwt: (arg = '') => {
        const parts = arg.trim().split('.')
        if (parts.length < 2) return [{ t: t('usage : jwt <jeton>', 'usage: jwt <token>'), c: 'mute' }]
        try {
          const dec = (x) => JSON.stringify(JSON.parse(atob(x.replace(/-/g, '+').replace(/_/g, '/'))), null, 2)
          return [{ t: '// header', c: 'mute' }, ...dec(parts[0]).split('\n').map((t) => ({ t, c: 'violet' })), { t: '// payload', c: 'mute' }, ...dec(parts[1]).split('\n').map((t) => ({ t, c: 'green' })), { t: t('// alg: none → aucune signature. Ne jamais faire ça en prod.', '// alg: none → no signature. Never do this in prod.'), c: 'red' }]
        } catch {
          return [{ t: t('jwt: jeton illisible', 'jwt: unreadable token'), c: 'red' }]
        }
      },
      submit: (arg = '') => {
        submitFlag(arg).then((r) =>
          setLines((ls) => [
            ...ls,
            r.ok
              ? { t: r.already ? t(`[=] Déjà capturé : ${r.name}`, `[=] Already captured: ${r.name}`) : t(`[+] FLAG ACCEPTÉ : ${r.name} (${r.count}/3)${r.count === 3 ? ' · ACCÈS ROOT ACCORDÉ, tape \`hack\`' : ''}`, `[+] FLAG ACCEPTED: ${r.name} (${r.count}/3)${r.count === 3 ? ' · ROOT ACCESS GRANTED, type \`hack\`' : ''}`), c: 'green' }
              : { t: t('[-] Flag invalide. Format : YK{...}', '[-] Invalid flag. Format: YK{...}'), c: 'red' },
          ]),
        )
        return [{ t: t('Vérification du flag…', 'Checking the flag…'), c: 'mute' }]
      },
      cv: () => (open('cv'), [{ t: t('[+] Impression du CV lancée sur atlas-printer…', '[+] Résumé sent to atlas-printer…'), c: 'green' }]),
      scan: () => visitorScan(),
      nmap: () => visitorScan(),
      matrix: () => (window.dispatchEvent(new Event('yk-matrix')), [{ t: t('Suivez le lapin blanc…', 'Follow the white rabbit…'), c: 'green' }]),
      snake: () => (open('arcade', { game: 'snake' }), [{ t: t('[*] Chargement de Packet Snake… flèches pour diriger.', '[*] Loading Packet Snake… arrow keys to steer.'), c: 'green' }]),
      firewall: () => (open('arcade', { game: 'firewall' }), [{ t: t('[*] Pare-feu armé. Tape les attaques avant l’impact.', '[*] Firewall armed. Type the attacks before they hit.'), c: 'green' }]),
      arcade: () => (open('arcade'), [{ t: t('[*] Salle d’arcade ouverte.', '[*] Arcade open.'), c: 'green' }]),
      scores: () => (open('arcade', { game: 'board' }), [{ t: t('[*] Classement local ouvert.', '[*] Local leaderboard open.'), c: 'green' }]),
      hack: () => (open('breach'), [{ t: t('[*] Lancement de breach… 3 flags cachés. Bonne chasse.', '[*] Launching breach… 3 hidden flags. Happy hunting.'), c: 'green' }]),
      rm: (arg = '') => {
        if (/-\w*r\w*f?\w*\s+\/(\*|\s|$)/.test(arg + ' ')) {
          setTimeout(() => window.dispatchEvent(new Event('yk-panic')), 600)
          return [{ t: t('rm: êtes-vous sûr ? … trop tard.', 'rm: are you sure? … too late.'), c: 'red' }]
        }
        return [{ t: t('rm: opération refusée — système durci.', 'rm: operation denied, hardened system.'), c: 'red' }]
      },
      exit: () => [{ t: t('Il n\'y a pas de sortie. Seulement plus de projets.', 'There is no exit. Only more projects.'), c: 'violet' }],
      lang: (arg = '') => {
        const l = arg.trim().toLowerCase()
        if (l !== 'en' && l !== 'fr') return [{ t: 'usage : lang en | lang fr', c: 'mute' }]
        setTimeout(() => setLang(l), 400)
        return [{ t: l === 'en' ? '[*] Switching to English…' : '[*] Passage en français…', c: 'green' }]
      },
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
    const out = fn ? fn(rest.join(' ')) : [{ t: t(`${name}: commande introuvable. Tape \`help\`.`, `${name}: command not found. Type \`help\`.`), c: 'red' }]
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
            aria-label={t('Commande du terminal', 'Terminal command')}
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
  about: { label: t('À propos', 'About'), title: '~/about — Youssef Ait Karroum', glyph: '◆', color: '#A9A7D6', Comp: About, x: 40, y: 52, w: 600, h: 560 },
  projects: { label: t('Projets', 'Projects'), title: t('~/projects — graphe de connaissances', '~/projects — knowledge graph'), glyph: '▦', color: '#A9A7D6', Comp: Projects, x: 40, y: 46, w: 920, h: 650 },
  ctf: { label: 'CTF', title: t('scoreboard — Palmarès CTF', 'scoreboard — CTF results'), glyph: '⚑', color: '#8DB59B', Comp: Scoreboard, x: 110, y: 50, w: 720, h: 640 },
  path: { label: t('Parcours', 'Journey'), title: t('~/parcours — journal de quêtes', '~/journey — quest log'), glyph: '↝', color: '#E2A64B', Comp: QuestLog, x: 90, y: 56, w: 880, h: 620 },
  skills: { label: t('Compétences', 'Skills'), title: t('~/skills — arbre de talents', '~/skills — talent tree'), glyph: '✦', color: '#A9A7D6', Comp: SkillTree, x: 30, y: 46, w: 1100, h: 660 },
  contact: { label: 'Contact', title: './contact.sh', glyph: '@', color: '#8DB59B', Comp: Contact, x: 200, y: 120, w: 580, h: 440 },
  terminal: { label: 'Terminal', title: 'recon@atlas — youssef.aitkarroum', glyph: '>_', color: '#8DB59B', Comp: Terminal, x: 420, y: 300, w: 530, h: 380 },
  cv: { label: t('CV', 'Résumé'), title: 'cv_youssef.pdf', glyph: '▤', color: '#E2A64B', Comp: CV, x: 260, y: 40, w: 640, h: 700 },
  breach: { label: 'Breach', title: t('breach — pirate ce portfolio', 'breach — hack this portfolio'), glyph: '⛨', color: '#D7735F', Comp: Breach, x: 160, y: 60, w: 760, h: 640 },
  arcade: { label: 'Arcade', title: t('arcade — mini-jeux & classement', 'arcade — mini-games & leaderboard'), glyph: '◈', color: '#8DB59B', Comp: Arcade, x: 190, y: 50, w: 640, h: 600 },
  yakbot: { label: 'YAK-bot', glyph: '◎', color: '#E2A64B', action: openChat },
}

export const DESKTOP_ORDER = ['about', 'projects', 'ctf', 'path', 'skills', 'contact', 'terminal', 'breach', 'arcade', 'yakbot']
