import { about, ctf, languages, profile, projects, skills, timeline } from '../data'
import { sfx } from './sound'
import { lang, t as tx } from '../i18n'

// CV d'une page généré depuis le contenu du portfolio, imprimable en PDF.
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const first = (s) => (String(s || '').match(/^.+?[.!?](\s|$)/) || [s])[0].trim()

export function cvHTML() {
  const flag = projects.filter((p) => p.flagship).slice(0, 6)
  const exp = timeline.find((g) => /exp/i.test(g.group))?.items || []
  const edu = timeline.find((g) => /form|educ/i.test(g.group))?.items || []
  const certs = timeline.find((g) => /certif/i.test(g.group))?.items || []
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>CV — ${esc(profile.name)}</title><style>
  @page { size: A4; margin: 12mm; }
  * { box-sizing: border-box; }
  body { font: 10.2pt/1.42 Inter, system-ui, sans-serif; color: #15142a; margin: 0; }
  h1 { font: 700 22pt/1.1 'Space Grotesk', system-ui, sans-serif; margin: 0; letter-spacing: -0.02em; }
  h2 { font: 700 9pt 'JetBrains Mono', monospace; letter-spacing: .12em; text-transform: uppercase; color: #5a50f0; border-bottom: 1.5px solid #5a50f0; padding-bottom: 2px; margin: 12px 0 6px; }
  .tag { color: #4a4a6a; margin: 3px 0 4px; }
  .dispo { display: inline-block; background: #e6fbf2; color: #0f7a52; border: 1px solid #5be3a9; border-radius: 999px; padding: 2px 10px; font-size: 9pt; font-weight: 600; }
  .contact { font: 8.6pt 'JetBrains Mono', monospace; color: #4a4a6a; margin-top: 6px; }
  .grid { display: grid; grid-template-columns: 1.55fr 1fr; gap: 18px; }
  .item { margin-bottom: 6px; break-inside: avoid; }
  .item b { font-weight: 650; }
  .meta { color: #6a6a8a; font-size: 8.8pt; }
  ul { margin: 2px 0 0; padding-left: 14px; } li { margin: 1px 0; }
  .chips span { display: inline-block; font: 8pt 'JetBrains Mono', monospace; background: #f0effe; border-radius: 4px; padding: 1px 5px; margin: 0 3px 3px 0; }
  .foot { margin-top: 10px; font-size: 8pt; color: #8a8aa8; }
  </style></head><body>
  <header><h1>${esc(profile.name)}</h1><div class="tag">${esc(profile.tagline)} · ${esc(profile.school)}</div>
  ${profile.availability ? `<span class="dispo">${esc(profile.availability)}</span>` : ''}
  <div class="contact">${esc(profile.email)} · ${esc(profile.location)} · ${esc(profile.github.replace(/^https?:\/\//, ''))} · LinkedIn</div></header>
  <p style="margin:8px 0 0">${esc(about.text[0])}</p>
  <div class="grid"><div>
  <h2>${tx('Expériences', 'Experience')}</h2>${exp.map((e) => `<div class="item"><b>${esc(e.title)}</b> <span class="meta">· ${esc(e.date)}</span><div>${esc(first(e.text))}</div></div>`).join('')}
  <h2>${tx('Projets phares', 'Flagship projects')}</h2>${flag.map((p) => `<div class="item"><b>${esc(p.title.split(' — ')[0])}</b> <span class="meta">· ${esc(p.meta)}</span><div>${esc(first(p.desc))}</div></div>`).join('')}
  </div><div>
  <h2>${tx('Distinctions', 'Awards')}</h2><ul>${ctf.slice(0, 6).map((c) => `<li><b>${esc(c.rank)}</b> · ${esc(c.event)}</li>`).join('')}</ul>
  <h2>${tx('Compétences', 'Skills')}</h2>${skills.map((g) => `<div class="item"><b>${esc(g.group)}</b><div class="chips">${(g.words || []).slice(0, 10).map((w) => `<span>${esc(w)}</span>`).join('')}</div></div>`).join('')}
  <h2>${tx('Formation', 'Education')}</h2>${edu.map((e) => `<div class="item"><b>${esc(e.title)}</b><div class="meta">${esc(e.date)}</div></div>`).join('')}
  ${certs.length ? `<h2>Certifications</h2><ul>${certs.map((c) => `<li>${esc(c.title)}</li>`).join('')}</ul>` : ''}
  <h2>${tx('Langues', 'Languages')}</h2><div>${esc(languages)}</div>
  </div></div>
  <div class="foot">${tx('Généré depuis le portfolio interactif', 'Generated from the interactive portfolio')} · youssefkarroum.github.io/portfolio</div>
  </body></html>`
}

export function printCV() {
  sfx('open')
  const w = window.open('', '_blank', 'noopener=no,width=900,height=1100')
  if (!w) return false
  w.document.open()
  w.document.write(cvHTML())
  w.document.close()
  setTimeout(() => {
    try {
      w.focus()
      w.print()
    } catch {}
  }, 400)
  return true
}

export function CV() {
  return (
    <div className="app cv-app">
      <div className="mono small mute">$ lpr -P atlas-printer cv_youssef.pdf</div>
      <h2>{tx('CV, une page', 'One-page résumé')}</h2>
      <p className="small">{tx("Généré à partir du contenu du portfolio, donc toujours à jour. Choisis « Enregistrer en PDF » dans la fenêtre d'impression.", 'Generated from the portfolio content, so always up to date. Choose “Save as PDF” in the print dialog.')}</p>
      <button className="btn primary big" onClick={printCV}>{tx('🖨 Imprimer / enregistrer en PDF', '🖨 Print / save as PDF')}</button>
      <div className="cv-paper" aria-hidden="true">
        <iframe title={tx('Aperçu du CV', 'Résumé preview')} srcDoc={cvHTML()} sandbox="" />
      </div>
    </div>
  )
}
