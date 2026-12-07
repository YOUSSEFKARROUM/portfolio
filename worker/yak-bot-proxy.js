/* ============================================================
   YAK-bot — proxy Cloudflare Worker durci
   Le navigateur n'envoie que l'historique de conversation. Tout le reste
   (clé, modèle, prompt système, max_tokens, limites) est décidé ici.

   Secrets / bindings attendus (voir wrangler.toml) :
     - LLM_API_KEY       : `wrangler secret put LLM_API_KEY`
     - RATE_LIMITER      : binding Rate Limiting (par IP)
     - ALLOWED_ORIGINS   : liste séparée par des virgules
   ============================================================ */
import { SYSTEM_PROMPT } from './system-prompt.js'

const UPSTREAM = 'https://api.groq.com/openai/v1/chat/completions'
const MODEL = 'llama-3.3-70b-versatile'
const MAX_BODY_BYTES = 16 * 1024
const MAX_MESSAGES = 12
const MAX_CHARS_PER_MESSAGE = 1500 // les réponses du bot peuvent dépasser la limite client (500)
const MAX_USER_CHARS = 500

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  }
}

function json(status, body, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      ...(origin ? cors(origin) : {}),
    },
  })
}

// N'accepte que des tours user/assistant bien formés : un rôle « system »
// envoyé par le client (prompt injection directe) est ignoré.
function sanitizeMessages(input) {
  if (!Array.isArray(input)) return null
  const out = []
  for (const m of input.slice(-MAX_MESSAGES)) {
    if (!m || (m.role !== 'user' && m.role !== 'assistant')) continue
    if (typeof m.content !== 'string') return null
    const limit = m.role === 'user' ? MAX_USER_CHARS : MAX_CHARS_PER_MESSAGE
    if (m.content.length > limit) return null
    out.push({ role: m.role, content: m.content })
  }
  if (!out.length || out[out.length - 1].role !== 'user') return null
  return out
}

export default {
  async fetch(request, env) {
    const allowed = (env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean)
    const origin = request.headers.get('Origin') || ''
    const okOrigin = allowed.includes(origin)

    if (request.method === 'OPTIONS') {
      return okOrigin ? new Response(null, { status: 204, headers: cors(origin) }) : new Response(null, { status: 403 })
    }
    if (request.method !== 'POST') return json(405, { error: 'method_not_allowed' }, okOrigin && origin)
    // L'en-tête Origin se falsifie hors navigateur : c'est un filtre, pas une authentification.
    // La limite de débit ci-dessous est ce qui borne réellement le coût.
    if (!okOrigin) return json(403, { error: 'forbidden_origin' })

    const ip = request.headers.get('CF-Connecting-IP') || 'unknown'
    if (env.RATE_LIMITER) {
      const { success } = await env.RATE_LIMITER.limit({ key: ip })
      if (!success) return json(429, { error: 'rate_limited' }, origin)
    }

    const type = request.headers.get('Content-Type') || ''
    if (!type.startsWith('application/json')) return json(415, { error: 'unsupported_media_type' }, origin)
    const len = Number(request.headers.get('Content-Length') || 0)
    if (len > MAX_BODY_BYTES) return json(413, { error: 'payload_too_large' }, origin)
    const raw = await request.text()
    if (raw.length > MAX_BODY_BYTES) return json(413, { error: 'payload_too_large' }, origin)

    let body
    try {
      body = JSON.parse(raw)
    } catch {
      return json(400, { error: 'bad_json' }, origin)
    }
    const messages = sanitizeMessages(body && body.messages)
    if (!messages) return json(400, { error: 'bad_messages' }, origin)

    const upstream = await fetch(UPSTREAM, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.LLM_API_KEY}` },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
        temperature: 0.5,
        max_tokens: 600,
        stream: true,
      }),
    })

    if (!upstream.ok || !upstream.body) {
      // Ne jamais renvoyer le corps d'erreur du fournisseur (il peut nommer le modèle, le compte, etc.).
      const status = upstream.status === 429 ? 429 : 502
      return json(status, { error: status === 429 ? 'rate_limited' : 'upstream_error' }, origin)
    }

    return new Response(upstream.body, {
      status: 200,
      headers: {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        ...cors(origin),
      },
    })
  },
}
