// Point d'entrée du contenu : français (content.js) + surcouche anglaise (content.en.js).
import * as fr from './content'
import * as en from './content.en'
import { lang } from '../i18n'

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v)

// Superpose la traduction sur le français : un champ absent reste en français.
function overlay(base, tr) {
  if (tr == null) return base
  if (Array.isArray(base)) {
    if (!Array.isArray(tr)) return base
    if (base.length && isObj(base[0]) && 'id' in base[0]) {
      const byId = Object.fromEntries(tr.filter(isObj).map((x) => [x.id, x]))
      return base.map((b) => overlay(b, byId[b.id]))
    }
    return base.map((b, i) => (i < tr.length ? overlay(b, tr[i]) : b))
  }
  if (isObj(base)) {
    if (!isObj(tr)) return base
    const out = { ...base }
    for (const k of Object.keys(tr)) out[k] = k in base ? overlay(base[k], tr[k]) : tr[k]
    return out
  }
  return typeof tr === typeof base || base == null ? tr : base
}

// Palette « Atelier de nuit » : on adoucit les couleurs de pôle sans toucher au contenu.
const PALETTE = { '#8b84ff': '#A9A7D6', '#6c63ff': '#A9A7D6', '#5be3a9': '#8DB59B', '#e8c48a': '#E2A64B', '#ff6b8b': '#D7735F' }
function recolor(v) {
  if (typeof v === 'string') return PALETTE[v.toLowerCase()] || v
  if (Array.isArray(v)) return v.map(recolor)
  if (isObj(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, recolor(x)]))
  return v
}

const pick = (k) => recolor(lang === 'en' ? overlay(fr[k], en[k]) : fr[k])
const tagFix = (list) => (lang === 'en' ? list.map((p) => ({ ...p, tags: p.tags.map((x) => en.TAGS[x] || x) })) : list)

export const profile = pick('profile')
export const recon = pick('recon')
export const about = pick('about')
export const projects = tagFix(pick('projects'))
export const wings = pick('wings')
export const ctf = pick('ctf')
export const timeline = pick('timeline')
export const skills = pick('skills')
export const languages = pick('languages')
export const stations = fr.stations
