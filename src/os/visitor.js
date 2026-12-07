import { t as tx } from '../i18n'
// Scan « inverse » ludique du visiteur. Tout reste dans le navigateur : rien n'est envoyé.
export function visitorScan() {
  const ua = navigator.userAgent
  const browser = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : tx('navigateur inconnu', 'unknown browser')
  const os = /Windows/.test(ua) ? 'Windows' : /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : /Mac OS X/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : tx('OS inconnu', 'unknown OS')
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '?'
  const time = new Date().toLocaleTimeString(tx('fr-FR', 'en-GB'), { hour: '2-digit', minute: '2-digit' })
  const lang = navigator.language || '?'
  const scr = `${screen.width}×${screen.height}`
  const cores = navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} ${tx('cœurs', 'cores')}` : ''
  const hour = new Date().getHours()
  const mood = hour < 6 ? tx('insomniaque (ou en pleine CTF)', 'insomniac (or mid-CTF)') : hour < 12 ? tx('matinal', 'early bird') : hour < 18 ? tx('en pleine journée', 'mid-day') : tx('oiseau de nuit', 'night owl')
  return [
    { t: '', c: 'mute' },
    { t: tx('└─$ nmap -sV --reverse visiteur', '└─$ nmap -sV --reverse visitor'), c: 'green' },
    { t: tx('[+] Hôte détecté .... ', '[+] Host detected .... ') + `${os} · ${browser}${cores ? ' · ' + cores : ''}`, c: 'text' },
    { t: `[+] Locale ........... ${lang} · ${tz} · ${time} (${mood})`, c: 'text' },
    { t: tx('[+] Écran ............ ', '[+] Screen ........... ') + `${scr} · ` + (location.protocol === 'https:' ? tx('connexion chiffrée', 'encrypted connection') : tx('connexion locale', 'local connection')), c: 'text' },
    { t: tx('[i] Rien n’a quitté ton navigateur. Mais un attaquant, lui, aurait tout gardé.', '[i] Nothing left your browser. An attacker, though, would have kept it all.'), c: 'gold' },
  ]
}
