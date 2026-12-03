import { profile } from '../data/site'

/**
 * Contact form transport.
 *
 * Two paths, tried in order.
 *
 * 1. `/api/contact` — our own Vercel serverless function (see api/contact.js).
 *    Sends through Resend, server-side. Preferred when available because the
 *    credential never reaches the browser. It answers 503 "not_configured"
 *    when RESEND_API_KEY is not set in Vercel, and we fall through.
 *
 * 2. Web3Forms, called FROM THE BROWSER. This is the path that works today and
 *    needs no configuration.
 *
 *    The call has to happen client-side: Web3Forms answers
 *      403 "This method is not allowed. Use our API in client side or contact
 *           support with server IP address (Pro plan is required)"
 *    to any request coming from a server, so it cannot be relayed through
 *    api/contact.js on the free plan.
 *
 *    Unlike FormSubmit, Web3Forms needs no per-domain activation: the same key
 *    works from localhost and from the deployed site. FormSubmit was removed
 *    from this chain because its activation is bound to the sending domain,
 *    which silently broke delivery in production while local development
 *    appeared to work.
 *
 * The access key below is public by design — Web3Forms' own integration snippet
 * puts it in the browser bundle. It only authorises posting to this one form,
 * whose destination address is fixed at web3forms.com. Override it with
 * `VITE_WEB3FORMS_KEY` in Vercel to rotate it without touching the code.
 *
 * If both paths fail, the UI falls back to WhatsApp and `mailtoFallback`.
 */
const RELAY_ENDPOINT = '/api/contact'
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

export const WEB3FORMS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || 'a6756679-0474-4448-96aa-62e81dd2b93d'

/** Thrown when the transport worked but the message was not delivered. */
export class ContactError extends Error {
  constructor(reason, detail) {
    super(detail || reason)
    this.name = 'ContactError'
    this.reason = reason // 'rejected' | 'network'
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
      }),
    })
  } catch {
    return null // offline, or no function in this environment
  }

  // 404/405 => the function is not deployed here (plain `vite dev`, for example).
  if (response.status === 404 || response.status === 405) return null

  const data = await response.json().catch(() => ({}))

  if (response.ok && data.ok) return data
  if (data.code === 'invalid') throw new ContactError('rejected', 'invalid payload')

  return null // not_configured or relay_failed: let Web3Forms try
}

/** POST to Web3Forms from the browser, the only usage its free plan allows. */
async function sendViaWeb3Forms(payload, lang) {
  let response
  try {
    response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: `Portfolio — ${payload.subject}`,
        from_name: payload.name,
        replyto: payload.email,
        name: payload.name,
        email: payload.email,
        message: payload.message,
        botcheck: '',
        language: lang,
      }),
    })
  } catch (error) {
    throw new ContactError('network', error?.message)
  }

  const data = await response.json().catch(() => ({}))
  if (response.ok && (data.success === true || data.success === 'true')) return data

  throw new ContactError('rejected', String(data.message || `HTTP ${response.status}`))
}

export async function sendContactMessage(payload, lang = 'fr') {
  // Honeypot: a filled `website` means a bot. Report success, send nothing.
  if (payload.website) return { ok: true, via: 'honeypot' }

  const override = import.meta.env.VITE_CONTACT_ENDPOINT
  if (override) {
    const response = await fetch(override, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    }).catch((error) => {
      throw new ContactError('network', error?.message)
    })
    if (!response.ok) throw new ContactError('network', `HTTP ${response.status}`)
    return response.json().catch(() => ({ ok: true }))
  }

  const relayed = await trySelfHostedRelay(payload)
  if (relayed) return relayed

  return sendViaWeb3Forms(payload, lang)
}

export const mailtoFallback = (payload) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(payload.subject || 'Contact portfolio')}&body=${encodeURIComponent(
    `${payload.message || ''}\n\n— ${payload.name || ''} (${payload.email || ''})`,
  )}`
