/**
 * Vercel serverless function: relays the portfolio contact form by email.
 *
 * Running the relay server-side removes every browser-origin problem (CORS,
 * Referer checks, per-domain activation) that third-party form services impose.
 *
 * Delivery works out of the box through Web3Forms, using the access key below.
 * Two optional environment variables change that, set in the Vercel project
 * settings:
 *
 *   WEB3FORMS_KEY    overrides DEFAULT_WEB3FORMS_KEY. Use it to rotate the key
 *                    without a code change.
 *
 *   RESEND_API_KEY   a Resend API key (resend.com). When present, Resend is
 *                    tried FIRST and Web3Forms becomes the automatic fallback.
 *                    RESEND_FROM optionally overrides the sender address; the
 *                    default needs no domain verification.
 *
 * If every provider fails the function answers 502 / code "relay_failed", and
 * the front-end falls back to the direct WhatsApp and mailto channels.
 */

const TO = 'kaelmic13@gmail.com'
const DEFAULT_FROM = 'Portfolio <onboarding@resend.dev>'
const MAX = { name: 120, email: 160, subject: 200, message: 6000 }

/**
 * Web3Forms access key. Public by design: Web3Forms' own integration snippet
 * puts this value in the browser bundle, so it is readable by anyone visiting
 * the deployed site. It only authorises posting to this one form, whose
 * destination address is fixed at web3forms.com and cannot be changed with the
 * key alone.
 *
 * Setting WEB3FORMS_KEY in the Vercel environment overrides this default, which
 * is how to rotate the key without touching the code.
 */
const DEFAULT_WEB3FORMS_KEY = 'a6756679-0474-4448-96aa-62e81dd2b93d'
const web3formsKey = () => process.env.WEB3FORMS_KEY || DEFAULT_WEB3FORMS_KEY

const clean = (value, limit) =>
  typeof value === 'string' ? value.trim().slice(0, limit) : ''

const looksLikeEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]))

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body) } catch { return {} }
  }
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  if (!chunks.length) return {}
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')) } catch { return {} }
}

async function sendWithResend(payload) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM || DEFAULT_FROM,
      to: [TO],
      reply_to: payload.email,
      subject: `Portfolio — ${payload.subject}`,
      text:
        `Nom     : ${payload.name}\n` +
        `Email   : ${payload.email}\n` +
        `Sujet   : ${payload.subject}\n\n` +
        `${payload.message}\n`,
      html:
        `<h2 style="font:600 18px system-ui;margin:0 0 16px">Nouveau message depuis le portfolio</h2>` +
        `<p style="font:14px system-ui;margin:0 0 4px"><strong>Nom :</strong> ${escapeHtml(payload.name)}</p>` +
        `<p style="font:14px system-ui;margin:0 0 4px"><strong>Email :</strong> ${escapeHtml(payload.email)}</p>` +
        `<p style="font:14px system-ui;margin:0 0 16px"><strong>Sujet :</strong> ${escapeHtml(payload.subject)}</p>` +
        `<div style="font:14px/1.6 system-ui;white-space:pre-wrap;border-left:3px solid #FF4D2E;padding-left:14px">` +
        `${escapeHtml(payload.message)}</div>`,
    }),
  })

  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new Error(`Resend ${response.status}: ${detail.slice(0, 300)}`)
  }
  return 'resend'
}

async function sendWithWeb3Forms(payload) {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: web3formsKey(),
      subject: `Portfolio — ${payload.subject}`,
      from_name: payload.name,
      replyto: payload.email,
      name: payload.name,
      email: payload.email,
      message: payload.message,
    }),
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok || data.success === false) {
    throw new Error(`Web3Forms ${response.status}: ${String(data.message || '').slice(0, 300)}`)
  }
  return 'web3forms'
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS')
    return res.status(204).end()
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS')
    return res.status(405).json({ ok: false, code: 'method_not_allowed' })
  }

  const body = await readBody(req)

  // Honeypot: bots fill every field they find, humans never see this one.
  if (clean(body.website, 50)) return res.status(200).json({ ok: true })

  const payload = {
    name: clean(body.name, MAX.name),
    email: clean(body.email, MAX.email),
    subject: clean(body.subject, MAX.subject) || 'Message depuis le portfolio',
    message: clean(body.message, MAX.message),
  }

  if (!payload.name || !payload.message || !looksLikeEmail(payload.email)) {
    return res.status(400).json({ ok: false, code: 'invalid' })
  }

  const providers = []
  if (process.env.RESEND_API_KEY) providers.push(sendWithResend)
  if (web3formsKey()) providers.push(sendWithWeb3Forms)

  if (!providers.length) {
    return res.status(503).json({ ok: false, code: 'not_configured' })
  }

  let lastError
  for (const send of providers) {
    try {
      const via = await send(payload)
      return res.status(200).json({ ok: true, via })
    } catch (error) {
      lastError = error
    }
  }

  console.error('contact relay failed:', lastError?.message)
  return res.status(502).json({ ok: false, code: 'relay_failed' })
}
