import { useEffect, useMemo, useState } from 'react'
import { ctf, profile, projects, skills } from '../data'
import { sfx } from './sound'
import { t as tx } from '../i18n'

// Visite guidée « recruteur » : 6 étapes de 5 s, les apps s'ouvrent toutes seules.
export function useTourSteps() {
  return useMemo(() => {
    const flagships = projects.filter((p) => p.flagship)
    const nasaP = projects.find((p) => /nasa/i.test(p.meta || ''))
    const first = flagships.find((p) => p !== nasaP) || projects[0]
    const nasa = ctf.find((c) => /nasa/i.test(c.event))
    const talents = skills.reduce((n, g) => n + (g.words?.length || 0), 0)
    const steps = [
      { app: 'about', t: tx(`${profile.first}, élève-ingénieur IA & Cybersécurité (ENSA Béni Mellal).`, `${profile.first}, AI & Cybersecurity engineering student (ENSA Béni Mellal).`) + (profile.availability ? ` ${profile.availability}.` : '') },
      { app: 'projects', props: { select: first.id }, t: tx(`${projects.length} projets, dont ${flagships.length} phares. Par exemple : ${first.title.split(' — ')[0]}.`, `${projects.length} projects, ${flagships.length} of them flagships. For example: ${first.title.split(' — ')[0]}.`) },
    ]
    if (nasaP) steps.push({ app: 'projects', props: { select: nasaP.id }, t: tx(`${nasa?.event || 'NASA Space Apps'} : ${nasa?.rank || 'Global Nominee'} avec ${nasaP.title.split(' — ')[0]}.`, `${nasa?.event || 'NASA Space Apps'}: ${nasa?.rank || 'Global Nominee'} with ${nasaP.title.split(' — ')[0]}.`) })
    steps.push(
      { app: 'ctf', t: tx(`${ctf.length} distinctions en CTF et compétitions, dont ${ctf[0].rank} au ${ctf[0].event}.`, `${ctf.length} CTF and competition awards, including ${ctf[0].rank} at ${ctf[0].event}.`) },
      { app: 'skills', t: `${talents} talents : ${skills.map((g) => g.group).join(', ')}.` },
      { app: 'contact', t: tx('Intéressé ? Un mail suffit. Merci pour ces 30 secondes !', 'Interested? One email is enough. Thanks for these 30 seconds!') },
    )
    return steps
  }, [])
}

export function Tour({ open, onEnd }) {
  const steps = useTourSteps()
  const [i, setI] = useState(0)
  const ms = 5000
  useEffect(() => {
    const s = steps[i]
    if (!s) return onEnd()
    open(s.app, s.props ? { ...s.props, n: Date.now() } : undefined)
    sfx('ping')
    const id = setTimeout(() => setI((v) => v + 1), ms)
    return () => clearTimeout(id)
  }, [i, steps, open, onEnd])
  const s = steps[i]
  if (!s) return null
  return (
    <div className="tour" role="status">
      <div className="tour-top mono small">
        <span>⚡ {tx('VISITE RECRUTEUR', 'RECRUITER TOUR')} · {i + 1}/{steps.length}</span>
        <span className="tour-ctl">
          <button onClick={() => setI((v) => Math.max(0, v - 1))} aria-label={tx('Étape précédente', 'Previous step')}>‹</button>
          <button onClick={() => setI((v) => v + 1)} aria-label={tx('Étape suivante', 'Next step')}>›</button>
          <button onClick={onEnd} aria-label={tx('Arrêter la visite', 'Stop the tour')}>✕</button>
        </span>
      </div>
      <p key={i}>{s.t}</p>
      <div className="tour-bar"><span key={i} style={{ animationDuration: `${ms}ms` }} /></div>
    </div>
  )
}
