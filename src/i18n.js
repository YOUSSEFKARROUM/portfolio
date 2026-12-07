import { storage } from './store'

// Langue : ?lang=en|fr dans l'URL > choix mémorisé > français.
const fromUrl = new URLSearchParams(window.location.search).get('lang')
export const lang = fromUrl === 'en' || fromUrl === 'fr' ? fromUrl : storage.get('yk-lang') === 'en' ? 'en' : 'fr'
if (fromUrl === 'en' || fromUrl === 'fr') storage.set('yk-lang', fromUrl)
document.documentElement.lang = lang

// t('texte FR', 'English text') : renvoie la version de la langue active.
export const t = (fr, en) => (lang === 'en' && en != null ? en : fr)

export function setLang(l) {
  storage.set('yk-lang', l)
  const u = new URL(window.location.href)
  u.searchParams.set('lang', l)
  window.location.replace(u.toString())
}

if (lang === 'en') {
  document.title = 'Youssef Ait Karroum — AI & Cybersecurity Engineer'
  document.querySelector('meta[name="description"]')?.setAttribute('content', '3D portfolio of Youssef Ait Karroum, AI & Cybersecurity engineering student (ENSA Béni Mellal): AI projects, offensive security, CTFs, journey and skills.')
}
