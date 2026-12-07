import { defineConfig } from 'vite'
import path from 'node:path'
import react from '@vitejs/plugin-react'

const PROXY = 'https://yak-bot-proxy.yak-bot-yk.workers.dev'

// GitHub Pages ne permet pas d'en-têtes HTTP : la CSP passe par une balise <meta>.
// Injectée seulement au build, car le serveur de dev de Vite utilise des scripts inline.
// - style-src 'unsafe-inline' : chatbot.js et drei <Html> posent des styles en ligne.
// - font-src data: : Vite intègre les petites polices en data: URI.
// - troika-three-text tourne sans worker blob: (voir src/three/fonts.js).
// frame-ancestors n'est pas supporté dans une <meta> : impossible à imposer sur Pages.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob:",
  `connect-src 'self' ${PROXY}`,
  "worker-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  'upgrade-insecure-requests',
].join('; ')

const securityMeta = () => ({
  name: 'security-meta',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' },
    { tag: 'meta', attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' }, injectTo: 'head-prepend' },
  ],
})

// Aperçu hors GitHub Pages (YK_PREVIEW=1) : pas de chatbot, car le proxy y est
// injoignable. On retire ses balises pour éviter des 404 dans la console.
const noChatbot = () => ({
  name: 'no-chatbot',
  apply: 'build',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => (process.env.YK_PREVIEW ? html.replace(/\s*<script src="assets\/chatbot[^"]*\.js" defer><\/script>/g, '') : html),
  },
})

// @react-three/fiber 9 crée encore un THREE.Clock (déprécié depuis three r183, avertissement
// en console) : au build, on le remplace par une horloge compatible (src/three/clock.js).
const compatClock = () => ({
  name: 'compat-clock',
  enforce: 'pre',
  transform(code, id) {
    if (!/@react-three[\\/]fiber[\\/]dist[\\/].*\.js$/.test(id) || !code.includes('new THREE.Clock()')) return null
    const clock = path.resolve(import.meta.dirname, 'src/three/clock.js').replace(/\\/g, '/')
    return `import { CompatClock as __CompatClock } from ${JSON.stringify(clock)};\n` + code.replaceAll('new THREE.Clock()', 'new __CompatClock()')
  },
})

// base relative : le site est servi sous /portfolio/ sur GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [react(), securityMeta(), noChatbot(), compatClock()],
  build: {
    chunkSizeWarningLimit: 1200,
    sourcemap: false,
  },
})
