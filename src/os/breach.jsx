import { useEffect, useState } from 'react'
import { profile } from '../data'
import { storage } from '../store'
import { sfx } from './sound'
import { addScore, topScores, fmtTime } from './scores'
import { t as tx } from '../i18n'

// Mini-CTF caché dans le portfolio : 3 flags à trouver.
// On ne stocke que les empreintes SHA-256 des flags dans le bundle.
export const FLAGS = [
  {
    id: 'src',
    name: tx('Le code ne ment pas', 'Code never lies'),
    hash: '957e3e137c1f0557b9a0400de860f780c000273d34324404abbb3d4a4cc0b6e0',
    hint: tx("Les développeurs oublient parfois des commentaires dans le HTML. Ctrl+U… ou la commande `view-source` dans le terminal.", 'Developers sometimes leave comments in the HTML. Ctrl+U… or the `view-source` command in the terminal.'),
  },
  {
    id: 'b64',
    name: tx('Fichier caché', 'Hidden file'),
    hash: 'b70d8e74f76ec18e5311bb5817683896db56cd10c217445b8de78a5f9c7b622f',
    hint: tx("Dans le terminal, les fichiers qui commencent par un point sont cachés (`ls -a`). Et du base64, ça se décode.", 'In the terminal, files starting with a dot are hidden (`ls -a`). And base64 can be decoded.'),
  },
  {
    id: 'jwt',
    name: tx('Badge de sécurité', 'Security badge'),
    hash: '478b1c2cb11ca8cd1acdf75d8fae8ab3ddda6335ba2aef3a13bcc53da8b7c57b',
    hint: tx("Le voyant SEC de la barre de menu garde un jeton de session. Un JWT est signé, pas chiffré : `jwt <jeton>`.", 'The SEC light in the menu bar holds a session token. A JWT is signed, not encrypted: `jwt <token>`.'),
  },
]

export const SECRET_B64 = 'WUt7YjRzM182NF8xc19uMHRfM25jcnlwdDEwbn0='
export const SESSION_JWT =
  'eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJ2aXNpdGV1ciIsInJvbGUiOiJndWVzdCIsImlzcyI6ImF0bGFzLnlrIiwiZmxhZyI6IllLe2p3dF9wNHlsMDRkc180cjNfcHVibDFjfSJ9.'

const KEY = 'yk-flags'
export const found = () => {
  try {
    return JSON.parse(storage.get(KEY) || '[]')
  } catch {
    return []
  }
}

async function sha256(s) {
  if (!window.crypto?.subtle) return ''
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

// Vérifie un flag. Renvoie { ok, id, already, count }.
export async function submitFlag(raw) {
  const h = await sha256((raw || '').trim())
  const f = FLAGS.find((x) => x.hash === h)
  if (!f) return { ok: false }
  const list = found()
  const already = list.includes(f.id)
  if (!already) {
    if (!storage.get('yk-breach-start')) storage.set('yk-breach-start', String(Date.now()))
    list.push(f.id)
    storage.set(KEY, JSON.stringify(list))
    if (list.length === FLAGS.length && !storage.get('yk-breach-end')) {
      const end = Date.now()
      storage.set('yk-breach-end', String(end))
      addScore('breach', end - Number(storage.get('yk-breach-start') || end), true)
    }
    window.dispatchEvent(new CustomEvent('yk-flag', { detail: f.id }))
    sfx(list.length === FLAGS.length ? 'boot' : 'ping')
  }
  return { ok: true, id: f.id, name: f.name, already, count: list.length }
}

export function markStart() {
  if (!storage.get('yk-breach-start')) storage.set('yk-breach-start', String(Date.now()))
}

const fmt = (ms) => {
  const s = Math.max(0, Math.round(ms / 1000))
  return `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s`
}

export function Breach() {
  const [list, setList] = useState(found)
  const [hints, setHints] = useState({})
  const [val, setVal] = useState('')
  const [msg, setMsg] = useState(null)
  useEffect(() => {
    markStart()
    const on = () => setList(found())
    window.addEventListener('yk-flag', on)
    return () => window.removeEventListener('yk-flag', on)
  }, [])

  const done = list.length === FLAGS.length
  const start = Number(storage.get('yk-breach-start') || Date.now())
  const end = Number(storage.get('yk-breach-end') || 0)
  // Chrono en direct tant que les 3 flags ne sont pas capturés.
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    if (done) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [done])
  const best = topScores('breach')[0]

  const submit = async (e) => {
    e.preventDefault()
    const r = await submitFlag(val)
    setMsg(r.ok ? { ok: true, t: r.already ? tx(`Déjà capturé : ${r.name}`, `Already captured: ${r.name}`) : tx(`Flag accepté : ${r.name} (${r.count}/${FLAGS.length})`, `Flag accepted: ${r.name} (${r.count}/${FLAGS.length})`) } : { ok: false, t: tx('Flag invalide. Format attendu : YK{...}', 'Invalid flag. Expected format: YK{...}') })
    if (r.ok) setVal('')
  }

  return (
    <div className={`app breach ${done ? 'pwned' : ''}`}>
      <header className="br-head">
        <div>
          <div className="mono small mute">$ ./breach --target atlas.yk</div>
          <h2>{done ? tx('ACCÈS ROOT ACCORDÉ', 'ROOT ACCESS GRANTED') : tx('Pirate ce portfolio', 'Hack this portfolio')}</h2>
          <p className="small">
            {done
              ? tx(`Les 3 flags sont capturés en ${fmt(end - start)}. Bien joué.`, `All 3 flags captured in ${fmt(end - start)}. Well done.`)
              : tx('3 flags au format YK{...} sont cachés dans ce site. Trouve-les, soumets-les ici ou avec `submit` dans le terminal.', '3 flags in the YK{...} format are hidden in this site. Find them, then submit them here or with `submit` in the terminal.')}
          </p>
        </div>
        <div className="br-side mono">
          <div className="br-count">
            <span className="big">{list.length}</span>/{FLAGS.length}
          </div>
          <div className={`br-timer small ${done ? 'g' : ''}`} title={tx("Chrono depuis l'ouverture de Breach", 'Time since Breach was opened')}>
            ⏱ {fmtTime((done ? end : now) - start)}
          </div>
          {best && <div className="small mute">{tx('record', 'best')} : {fmtTime(best.v)}</div>}
        </div>
      </header>

      <div className="br-flags">
        {FLAGS.map((f, i) => {
          const ok = list.includes(f.id)
          return (
            <div key={f.id} className={`br-flag ${ok ? 'ok' : ''}`} style={{ '--i': i }}>
              <span className="mono small">FLAG 0{i + 1}</span>
              <strong>{f.name}</strong>
              <span className="br-state mono small">{ok ? tx('✓ CAPTURÉ', '✓ CAPTURED') : tx('🔒 VERROUILLÉ', '🔒 LOCKED')}</span>
              {!ok &&
                (hints[f.id] ? (
                  <p className="small">{f.hint}</p>
                ) : (
                  <button className="btn ghost" onClick={() => setHints((h) => ({ ...h, [f.id]: true }))}>{tx('Indice', 'Hint')}</button>
                ))}
            </div>
          )
        })}
      </div>

      {!done && (
        <form className="br-form" onSubmit={submit}>
          <input value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => e.stopPropagation()} placeholder="YK{...}" aria-label="Flag" spellCheck="false" autoComplete="off" />
          <button className="btn primary" type="submit">{tx('Soumettre', 'Submit')}</button>
        </form>
      )}
      {msg && <div className={`br-msg mono small ${msg.ok ? 'ok' : 'ko'}`}>{msg.t}</div>}

      {done && (
        <section className="br-secret">
          <span className="mono small">{tx('// DOSSIER SECRET DÉCLASSIFIÉ', '// SECRET FILE DECLASSIFIED')}</span>
          <p>
            {tx("Si tu es arrivé ici, tu as fait exactement ce que je fais au quotidien : lire le code, repérer ce qui est mal protégé et le prouver. J'aimerais en parler avec toi.", "If you made it here, you did exactly what I do every day: read the code, spot what is poorly protected and prove it. I'd love to talk about it with you.")}
          </p>
          <div className="row">
            <a className="btn primary" href={`mailto:${profile.email}?subject=${encodeURIComponent(tx('J’ai piraté ton portfolio (3/3 flags)', 'I hacked your portfolio (3/3 flags)'))}`}>{tx('Écrire à Youssef', 'Email Youssef')}</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </section>
      )}
    </div>
  )
}
