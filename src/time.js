// Heure locale de Casablanca (le bureau vit au rythme de Youssef).
export function casablancaTime() {
  const parts = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Africa/Casablanca', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date())
  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 12)
  const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)
  return { h: h % 24, m, label: `${String(h % 24).padStart(2, '0')}:${String(m).padStart(2, '0')}` }
}

export const phaseOf = (h) => (h >= 7 && h < 18 ? 'jour' : h >= 18 && h < 20 ? 'crépuscule' : h >= 5 && h < 7 ? 'aube' : 'nuit')

