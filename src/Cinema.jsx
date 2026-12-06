import { useEffect, useState } from 'react'
import { ctf, profile, projects } from './data/content'
import { storage, uiStore, useUI } from './store'
import { casablancaTime } from './three/Living'

// Bandeaux noirs + texte façon générique, pendant le plan-séquence d'arrivée.
export default function Cinema() {
  const cine = useUI((s) => s.cine)
  const ready = useUI((s) => s.ready)
  const [step, setStep] = useState(0)
  const { label } = casablancaTime()
  const nasa = ctf.find((c) => /nasa/i.test(c.event))
  const LINES = [
    `Casablanca. ${label}.`,
    'Quelque part, quelqu’un construit des IA…',
    '…et les attaque pour les rendre plus solides.',
    `${projects.length} projets${nasa ? ` · ${nasa.event.replace(/ \d{4}$/, '')} ${nasa.rank}` : ''}`,
    profile.name.toUpperCase(),
  ]
  useEffect(() => {
    if (!cine || !ready) return
    setStep(0)
    const id = setInterval(() => setStep((s) => s + 1), 1600)
    return () => clearInterval(id)
  }, [cine, ready])
  useEffect(() => {
    if (!cine) storage.set('yk-intro', '1')
  }, [cine])
  if (!cine) return null
  const skip = () => uiStore.set({ cine: false })
  return (
    <div className="cinema" aria-live="polite">
      <div className="bar top" />
      <div className="bar bottom" />
      {ready && step < LINES.length && (
        <div key={step} className={`cine-line ${step === LINES.length - 1 ? 'title' : ''}`}>{LINES[step]}</div>
      )}
      <button className="cine-skip mono" onClick={skip}>Passer ⏭</button>
    </div>
  )
}
