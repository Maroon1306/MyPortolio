import { profile } from '../data/site'

/**
 * Contact form transport, in order of preference.
 *
 * 1. `VITE_CONTACT_ENDPOINT` — an explicit override. If this env var is set in
 *    the Vercel project settings, it is the only endpoint used.
 *
 * 2. `/api/contact` — our own Vercel serverless function (see api/contact.js).
 *    This is the real path: the email is sent server-side, so there is no CORS,
 *    no Referer check and no per-domain activation. It needs ONE environment
 *    variable in Vercel (RESEND_API_KEY or WEB3FORMS_KEY). Without it the
 *    function answers 503 / "not_configured" and we fall through to step 3.
 *
 * 3. FormSubmit — legacy fallback, kept so behaviour never regresses. Its
 *    activation is bound to the sending DOMAIN: a form activated from
 *    localhost is NOT activated for the vercel.app host, which is why
 *    production used to fail while local development worked.
 *
 * If every transport fails the UI falls back to WhatsApp and `mailtoFallback`,
 * which always work.
 */
const RELAY_ENDPOINT = '/api/contact'
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`

export const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || RELAY_ENDPOINT

/** Thrown when the transport worked but the message was not delivered. */
export class ContactError extends Error {
  constructor(reason, detail) {
    super(detail || reason)
    this.name = 'ContactError'
    this.reason = reason // 'activation' | 'rejected' | 'network'
    this.detail = detail
  }
}

/** POST to our own relay. Returns null when it cannot handle the request. */
async function trySelfHostedRelay(payload) {
  let response
  try {
    response = await fetch(RELAY_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        subject: payload.subject,
        message: payload.message,
        website: payload.website || '',
      }),
    })
  } catch {
    return null // offline, or no function in this environment
  }

  // 404/405 => the function is not deployed here (plain `vite dev`, for example).
  if (response.status === 404 || response.status === 405) return null

  const data = await response.json().catch(() => ({}))

  if (response.ok && data.ok) return data
  if (data.code === 'not_configured') return null // no provider key set in Vercel
  if (data.code === 'invalid') throw new ContactError('rejected', 'invalid payload')

  return null // relay_failed or unexpected: let the fallback try
}

/** POST to FormSubmit, or to an explicit VITE_CONTACT_ENDPOINT override. */
async function postToFormSubmit(endpoint, payload, lang) {
  let response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        subject: payload.subject,
        message: payload.message,
        _subject: `Portfolio — ${payload.subject}`,
        _template: 'table',
        _captcha: 'false',
        _language: lang,
      }),
    })
  } catch (error) {
    throw new ContactError('network', error?.message)
  }

  if (!response.ok) throw new ContactError('network', `HTTP ${response.status}`)

  const data = await response.json().catch(() => ({}))
  if (data.success === true || data.success === 'true') return data

  const message = String(data.message || '')
  if (/activat/i.test(message)) throw new ContactError('activation', message)
  throw new ContactError('rejected', message)
}

export async function sendContactMessage(payload, lang = 'fr') {
  const override = import.meta.env.VITE_CONTACT_ENDPOINT
  if (override) return postToFormSubmit(override, payload, lang)

  const relayed = await trySelfHostedRelay(payload)
  if (relayed) return relayed

  return postToFormSubmit(FORMSUBMIT_ENDPOINT, payload, lang)
}

export const mailtoFallback = (payload) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(payload.subject || 'Contact portfolio')}&body=${encodeURIComponent(
    `${payload.message || ''}\n\n— ${payload.name || ''} (${payload.email || ''})`,
  )}`
