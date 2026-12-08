import { useCallback, useEffect, useRef, useState } from 'react'
import { addScore, fmtTime, pseudo, topScores } from './scores'
import { sfx } from './sound'
import { t as tx } from '../i18n'

// Salle d'arcade d'AtlasOS : deux mini-jeux « sécu » et un classement local.
const GAMES = [
  { id: 'snake', label: 'Packet Snake', desc: tx('Avale les paquets, évite le pare-feu (et ta propre queue).', 'Eat the packets, avoid the firewall (and your own tail).') },
  { id: 'firewall', label: 'Firewall', desc: tx('Des attaques tombent : tape-les avant qu’elles touchent le serveur.', 'Attacks are falling: type them before they hit the server.') },
  { id: 'board', label: tx('Classement', 'Leaderboard'), desc: tx('Tes meilleurs scores sur cet appareil.', 'Your best scores on this device.') },
]

export function Arcade({ game: initial }) {
  const [tab, setTab] = useState(GAMES.some((g) => g.id === initial) ? initial : 'snake')
  useEffect(() => {
    if (initial) setTab(initial)
  }, [initial])
  const g = GAMES.find((x) => x.id === tab)
  return (
    <div className="app arcade">
      <nav className="ar-tabs" role="tablist">
        {GAMES.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} className={`ar-tab mono ${tab === x.id ? 'on' : ''}`} onClick={() => setTab(x.id)}>
            {x.label}
          </button>
        ))}
        <Pseudo />
      </nav>
      <p className="ar-desc small mute">{g.desc}</p>
      {tab === 'snake' && <Snake />}
      {tab === 'firewall' && <Firewall />}
      {tab === 'board' && <Board />}
    </div>
  )
}

function Pseudo() {
  const [v, setV] = useState(pseudo.get())
  return (
    <label className="ar-pseudo mono small">
      {tx('pseudo', 'name')}&nbsp;
      <input
        value={v}
        maxLength={16}
        placeholder={tx('visiteur', 'visitor')}
        onChange={(e) => {
          setV(e.target.value)
          pseudo.set(e.target.value)
        }}
        onKeyDown={(e) => e.stopPropagation()}
        spellCheck="false"
        autoComplete="off"
      />
    </label>
  )
}

const rankLabel = (rank) => (rank === 0 ? tx(' · nouveau record !', ' · new record!') : rank > 0 ? tx(` · ${rank + 1}e au classement`, ` · #${rank + 1} on the board`) : '')

/* ---------------- Packet Snake ---------------- */
const COLS = 22
const ROWS = 15
const CELL = 26

function Snake() {
  const cv = useRef(null)
  const st = useRef(null)
  const [phase, setPhase] = useState('idle') // idle | run | over
  const [score, setScore] = useState(0)
  const [rank, setRank] = useState(-1)
  const best = topScores('snake')[0]?.v || 0

  const reset = useCallback(() => {
    st.current = { body: [{ x: 6, y: 7 }, { x: 5, y: 7 }, { x: 4, y: 7 }], dir: { x: 1, y: 0 }, next: { x: 1, y: 0 }, food: { x: 14, y: 7 }, walls: [], t: 0, speed: 130, score: 0 }
    setScore(0)
    setRank(-1)
    setPhase('run')
    sfx('open')
    cv.current?.focus()
  }, [])

  const turn = useCallback((x, y) => {
    const s = st.current
    if (!s) return
    if (x === -s.dir.x && y === -s.dir.y) return
    s.next = { x, y }
  }, [])

  // Boucle de jeu (pas fixe, rendu à chaque frame).
  useEffect(() => {
    if (phase !== 'run') return
    let raf
    let last = performance.now()
    const free = (p, s) => !s.body.some((b) => b.x === p.x && b.y === p.y) && !s.walls.some((w) => w.x === p.x && w.y === p.y)
    const spawn = (s) => {
      for (let i = 0; i < 200; i++) {
        const p = { x: (Math.random() * COLS) | 0, y: (Math.random() * ROWS) | 0 }
        if (free(p, s)) return p
      }
      return { x: 1, y: 1 }
    }
    const step = (now) => {
      const s = st.current
      s.t += now - last
      last = now
      while (s.t >= s.speed) {
        s.t -= s.speed
        s.dir = s.next
        const h = { x: s.body[0].x + s.dir.x, y: s.body[0].y + s.dir.y }
        const dead = h.x < 0 || h.y < 0 || h.x >= COLS || h.y >= ROWS || !free(h, { body: s.body.slice(0, -1), walls: s.walls })
        if (dead) {
          sfx('close')
          setRank(s.score > 0 ? addScore('snake', s.score) : -1)
          setPhase('over')
          draw(s, true)
          return
        }
        s.body.unshift(h)
        if (h.x === s.food.x && h.y === s.food.y) {
          s.score += 10
          setScore(s.score)
          sfx('key')
          s.food = spawn(s)
          s.speed = Math.max(60, s.speed - 3)
          // Tous les 50 points, le pare-feu ajoute un bloc.
          if (s.score % 50 === 0) s.walls.push(spawn(s))
        } else s.body.pop()
      }
      draw(s, false)
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [phase])

  const draw = (s, over) => {
    const c = cv.current
    if (!c) return
    const x = c.getContext('2d')
    // Couleurs prises dans le thème actif (Violet, Matrix ou Ambre).
    const cs = getComputedStyle(c)
    const green = cs.getPropertyValue('--green').trim() || '#8DB59B'
    const gold = cs.getPropertyValue('--gold').trim() || '#E2A64B'
    x.clearRect(0, 0, c.width, c.height)
    x.strokeStyle = 'rgba(255,255,255,0.05)'
    for (let i = 1; i < COLS; i++) x.strokeRect(i * CELL, 0, 0, c.height)
    for (let j = 1; j < ROWS; j++) x.strokeRect(0, j * CELL, c.width, 0)
    x.fillStyle = '#D7735F'
    s.walls.forEach((w) => x.fillRect(w.x * CELL + 3, w.y * CELL + 3, CELL - 6, CELL - 6))
    // paquet
    x.fillStyle = gold
    x.shadowColor = gold
    x.shadowBlur = 12
    x.fillRect(s.food.x * CELL + 6, s.food.y * CELL + 6, CELL - 12, CELL - 12)
    x.shadowBlur = 0
    s.body.forEach((b, i) => {
      const k = 1 - i / (s.body.length + 4)
      x.globalAlpha = over ? k : i === 0 ? 1 : 0.35 + 0.55 * k
      x.fillStyle = over ? '#D7735F' : green
      x.fillRect(b.x * CELL + 2, b.y * CELL + 2, CELL - 4, CELL - 4)
    })
    x.globalAlpha = 1
  }

  useEffect(() => {
    if (phase === 'idle') {
      st.current = { body: [{ x: 6, y: 7 }, { x: 5, y: 7 }, { x: 4, y: 7 }], walls: [], food: { x: 14, y: 7 } }
      draw(st.current, false)
    }
  }, [phase])

  const onKey = (e) => {
    const k = e.key.toLowerCase()
    const map = { arrowup: [0, -1], z: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1], arrowleft: [-1, 0], q: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0] }
    if (map[k]) {
      e.preventDefault()
      e.stopPropagation()
      if (phase !== 'run') reset()
      else turn(...map[k])
    } else if (k === ' ' || k === 'enter') {
      e.preventDefault()
      e.stopPropagation()
      if (phase !== 'run') reset()
    } else if (k === 'escape') e.stopPropagation()
  }

  // Glisser du doigt sur mobile.
  const touch = useRef(null)
  const onTouchStart = (e) => {
    const t = e.touches[0]
    touch.current = { x: t.clientX, y: t.clientY }
  }
  const onTouchEnd = (e) => {
    if (!touch.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touch.current.x
    const dy = t.clientY - touch.current.y
    touch.current = null
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return phase !== 'run' && reset()
    if (Math.abs(dx) > Math.abs(dy)) turn(Math.sign(dx), 0)
    else turn(0, Math.sign(dy))
  }

  return (
    <div className="ar-game">
      <div className="ar-hud mono small">
        <span>score <b className="g">{score}</b></span>
        <span>{tx('record', 'best')} <b>{Math.max(best, score)}</b></span>
        <span className="mute">{tx('flèches / ZQSD · Espace', 'arrows / WASD · Space')}</span>
      </div>
      <div className="ar-stage">
        <canvas
          ref={cv}
          width={COLS * CELL}
          height={ROWS * CELL}
          tabIndex={0}
          aria-label={tx('Packet Snake : flèches pour diriger, Espace pour commencer', 'Packet Snake: arrows to steer, Space to start')}
          onKeyDown={onKey}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onClick={() => phase !== 'run' && reset()}
        />
        {phase !== 'run' && (
          <div className="ar-over">
            {phase === 'over' ? (
              <>
                <strong className="mono">{tx('CONNEXION PERDUE', 'CONNECTION LOST')}</strong>
                <span className="mono">{score} pts{rankLabel(rank)}</span>
              </>
            ) : (
              <strong className="mono">PACKET SNAKE</strong>
            )}
            <button className="btn primary" onClick={reset}>{phase === 'over' ? tx('Rejouer', 'Play again') : tx('Jouer', 'Play')}</button>
          </div>
        )}
      </div>
      <div className="ar-pad" aria-hidden="true">
        <button onClick={() => (phase !== 'run' ? reset() : turn(0, -1))}>▲</button>
        <button onClick={() => turn(-1, 0)}>◀</button>
        <button onClick={() => turn(0, 1)}>▼</button>
        <button onClick={() => turn(1, 0)}>▶</button>
      </div>
    </div>
  )
}

/* ---------------- Firewall ---------------- */
const ATTACKS = [
  'nmap', 'sqlmap', 'hydra', 'mimikatz', 'rm -rf', '<script>', "' or 1=1", 'phishing', 'ddos', 'ransomware', 'xss', 'csrf',
  'kerberoast', 'pass the hash', 'bruteforce', 'zero-day', 'keylogger', 'botnet', 'backdoor', 'jwt none', 'ssrf', 'lfi', 'rce',
  'prompt injection', 'dns spoof', 'arp poison', 'golden ticket', 'shellcode',
]

function Firewall() {
  const [phase, setPhase] = useState('idle')
  const [items, setItems] = useState([])
  const [val, setVal] = useState('')
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [rank, setRank] = useState(-1)
  const [flash, setFlash] = useState(null)
  const input = useRef(null)
  const s = useRef(null)
  const best = topScores('firewall')[0]?.v || 0

  const start = () => {
    s.current = { id: 0, items: [], t0: performance.now(), lastSpawn: 0, score: 0, lives: 3 }
    setItems([])
    setScore(0)
    setLives(3)
    setRank(-1)
    setVal('')
    setPhase('run')
    sfx('open')
    setTimeout(() => input.current?.focus(), 30)
  }

  useEffect(() => {
    if (phase !== 'run') return
    let raf
    let last = performance.now()
    const tick = (now) => {
      const g = s.current
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const el = (now - g.t0) / 1000
      const every = Math.max(0.75, 2.1 - el * 0.025)
      if (el - g.lastSpawn > every) {
        g.lastSpawn = el
        const used = new Set(g.items.map((i) => i.w))
        const pool = ATTACKS.filter((w) => !used.has(w))
        g.items.push({ id: ++g.id, w: pool[(Math.random() * pool.length) | 0], x: 6 + Math.random() * 72, y: -6 })
      }
      const speed = 9 + el * 0.22
      g.items.forEach((i) => (i.y += speed * dt))
      const hit = g.items.filter((i) => i.y >= 88)
      if (hit.length) {
        g.items = g.items.filter((i) => i.y < 88)
        g.lives -= hit.length
        setLives(Math.max(0, g.lives))
        setFlash('ko')
        sfx('close')
        setTimeout(() => setFlash(null), 250)
        if (g.lives <= 0) {
          setRank(g.score > 0 ? addScore('firewall', g.score) : -1)
          setItems([...g.items])
          setPhase('over')
          return
        }
      }
      setItems([...g.items])
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [phase])

  const onChange = (e) => {
    const v = e.target.value
    const g = s.current
    if (phase !== 'run' || !g) return setVal(v)
    const m = g.items.find((i) => i.w === v.trim().toLowerCase())
    if (m) {
      g.items = g.items.filter((i) => i !== m)
      g.score += 10 + m.w.length
      setScore(g.score)
      setItems([...g.items])
      setFlash('ok')
      sfx('key')
      setTimeout(() => setFlash(null), 200)
      setVal('')
    } else setVal(v)
  }

  const typed = val.trim().toLowerCase()
  return (
    <div className="ar-game">
      <div className="ar-hud mono small">
        <span>{tx('bloquées', 'blocked')} <b className="g">{score}</b></span>
        <span>{tx('serveur', 'server')} {'♥'.repeat(Math.max(0, lives))}<span className="mute">{'♥'.repeat(3 - Math.max(0, lives))}</span></span>
        <span>{tx('record', 'best')} <b>{Math.max(best, score)}</b></span>
      </div>
      <div className={`ar-stage fw ${flash || ''}`} onClick={() => input.current?.focus()}>
        {items.map((i) => (
          <span key={i.id} className={`fw-atk mono ${typed && i.w.startsWith(typed) ? 'aim' : ''}`} style={{ left: `${i.x}%`, top: `${i.y}%` }}>
            {i.w}
          </span>
        ))}
        <div className="fw-server mono small">▣ srv-atlas · 10.0.0.1</div>
        {phase !== 'run' && (
          <div className="ar-over">
            {phase === 'over' ? (
              <>
                <strong className="mono">{tx('SERVEUR COMPROMIS', 'SERVER COMPROMISED')}</strong>
                <span className="mono">{score} pts{rankLabel(rank)}</span>
              </>
            ) : (
              <strong className="mono">FIREWALL</strong>
            )}
            <button className="btn primary" onClick={start}>{phase === 'over' ? tx('Rejouer', 'Play again') : tx('Lancer la défense', 'Start defending')}</button>
          </div>
        )}
      </div>
      <input
        ref={input}
        className="fw-input mono"
        value={val}
        onChange={onChange}
        onKeyDown={(e) => {
          e.stopPropagation()
          if (e.key === 'Enter' && phase !== 'run') start()
        }}
        placeholder={phase === 'run' ? tx('tape l’attaque…', 'type the attack…') : tx('Entrée pour commencer', 'Enter to start')}
        aria-label={tx("Tape le nom de l'attaque pour la bloquer", 'Type the attack name to block it')}
        spellCheck="false"
        autoComplete="off"
        autoCapitalize="off"
      />
    </div>
  )
}

/* ---------------- Classement ---------------- */
function Board() {
  const [, force] = useState(0)
  useEffect(() => {
    const on = () => force((n) => n + 1)
    window.addEventListener('yk-scores', on)
    return () => window.removeEventListener('yk-scores', on)
  }, [])
  const cols = [
    { id: 'snake', label: 'Packet Snake', f: (v) => `${v} pts` },
    { id: 'firewall', label: 'Firewall', f: (v) => `${v} pts` },
    { id: 'breach', label: tx('Breach (3 flags)', 'Breach (3 flags)'), f: (v) => fmtTime(v) },
  ]
  return (
    <div className="ar-board">
      {cols.map((c) => {
        const l = topScores(c.id)
        return (
          <section key={c.id}>
            <h3 className="mono small">{c.label}</h3>
            {l.length ? (
              <ol>
                {l.map((e, i) => (
                  <li key={i} className="mono small">
                    <span className="mute">#{i + 1}</span> <span>{e.n}</span> <b>{c.f(e.v)}</b>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="small mute">{tx('Aucun score pour l’instant.', 'No scores yet.')}</p>
            )}
          </section>
        )
      })}
      <p className="small mute ar-note">{tx('Classement stocké uniquement dans ton navigateur : rien n’est envoyé.', 'Leaderboard stored only in your browser: nothing is sent.')}</p>
    </div>
  )
}
