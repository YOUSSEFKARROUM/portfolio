// Scan « inverse » ludique du visiteur. Tout reste dans le navigateur : rien n'est envoyé.
export function visitorScan() {
  const ua = navigator.userAgent
  const browser = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'navigateur inconnu'
  const os = /Windows/.test(ua) ? 'Windows' : /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : /Mac OS X/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'OS inconnu'
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '?'
  const time = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  const lang = navigator.language || '?'
  const scr = `${screen.width}×${screen.height}`
  const cores = navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} cœurs` : ''
  const hour = new Date().getHours()
  const mood = hour < 6 ? 'insomniaque (ou en pleine CTF)' : hour < 12 ? 'matinal' : hour < 18 ? 'en pleine journée' : 'oiseau de nuit'
  return [
    { t: '', c: 'mute' },
    { t: '└─$ nmap -sV --reverse visiteur', c: 'green' },
    { t: `[+] Hôte détecté .... ${os} · ${browser}${cores ? ' · ' + cores : ''}`, c: 'text' },
    { t: `[+] Locale ........... ${lang} · ${tz} · ${time} (${mood})`, c: 'text' },
    { t: `[+] Écran ............ ${scr} · connexion ${location.protocol === 'https:' ? 'chiffrée' : 'locale'}`, c: 'text' },
    { t: '[i] Rien n’a quitté ton navigateur. Mais un attaquant, lui, aurait tout gardé.', c: 'gold' },
  ]
}
