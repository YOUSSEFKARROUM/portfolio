import { createRoot } from 'react-dom/client'
import '@fontsource/space-grotesk/600.css'
import '@fontsource/space-grotesk/700.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/600.css'
import './styles.css'
import App from './App'
import ErrorBoundary from './ErrorBoundary'
import { profile } from './data'
import { t } from './i18n'

const Fallback = (
  <main className="crash">
    <h1>{profile.name}</h1>
    <p>{t("Ingénieur IA & Cybersécurité. Le portfolio n'a pas pu se charger sur ce navigateur.", 'AI & Cybersecurity Engineer. The portfolio could not load in this browser.')}</p>
    <p>
      <a href={`mailto:${profile.email}`}>{profile.email}</a> ·{' '}
      <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a> ·{' '}
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </p>
  </main>
)

createRoot(document.getElementById('root')).render(
  <ErrorBoundary fallback={Fallback}>
    <App />
  </ErrorBoundary>,
)

// Clin d'œil aux curieux qui ouvrent la console.
console.log(
  t('%c⛨ AtlasOS %c Tu inspectes le code ? Bon réflexe. 3 flags YK{...} sont cachés ici : tape `hack` dans le terminal.', '%c⛨ AtlasOS %c Inspecting the code? Good instinct. 3 YK{...} flags are hidden here: type `hack` in the terminal.'),
  'background:#D7735F;color:#0b0b1d;font-weight:700;padding:3px 6px;border-radius:4px',
  'color:#8DB59B',
)
