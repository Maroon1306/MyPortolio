/**
 * Vercel serverless function: relays the portfolio contact form by email.
 *
 * Running the relay server-side removes every browser-origin problem (CORS,
 * Referer checks, per-domain activation) that third-party form services impose.
 *
 * This function is the PREFERRED path because the credential never reaches the
 * browser, but it is OPTIONAL: it only sends when RESEND_API_KEY is set in the
 * Vercel project settings. Without it the function answers 503 /
 * "not_configured" and the front-end sends through Web3Forms from the browser
 * instead (see src/lib/contact.js).
 *
 *   RESEND_API_KEY   a Resend API key (resend.com). The default sender,
 *                    onboarding@resend.dev, needs no domain verification.
 *   RESEND_FROM      optional custom sender address.
 *
 * Web3Forms deliberately has NO server-side implementation here. It answers
 *   403 "This method is not allowed. Use our API in client side or contact
 *        support with server IP address (Pro plan is required)"
 * to any request originating from a server, so relaying it is impossible on the
 * free plan and it has to be called from the browser.
 */

const TO = 'kaelmic13@gmail.com'
const DEFAULT_FROM = 'Portfolio <onboarding@resend.dev>'
const MAX = { name: 120, email: 160, subject: 200, message: 6000 }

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

  if (!process.env.RESEND_API_KEY) {
    return res.status(503).json({ ok: false, code: 'not_configured' })
  }

  try {
    const via = await sendWithResend(payload)
    return res.status(200).json({ ok: true, via })
  } catch (error) {
    console.error('contact relay failed:', error?.message)
    return res.status(502).json({ ok: false, code: 'relay_failed' })
  }
}
