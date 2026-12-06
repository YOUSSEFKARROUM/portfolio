import { configureTextBuilder } from 'troika-three-text'

// Mise en page des textes 3D sur le thread principal : sans worker « blob: »,
// la CSP peut garder script-src 'self' (quelques courtes chaînes, coût négligeable).
// On ne passe pas non plus par le CDN de polices de secours de troika : polices locales uniquement.
configureTextBuilder({ useWorker: false })

const base = import.meta.env.BASE_URL
export const MONO = `${base}fonts/jetbrains-mono-latin-400-normal.woff`
export const MONO_BOLD = `${base}fonts/jetbrains-mono-latin-700-normal.woff`
export const DISPLAY = `${base}fonts/space-grotesk-latin-700-normal.woff`
