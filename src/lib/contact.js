import { profile } from '../data/site'

/**
 * Where the contact form posts.
 *
 * Default: FormSubmit's AJAX endpoint, which relays the message to
 * `profile.email` without any backend of our own.
 *
 * FormSubmit requires a ONE-TIME activation: the first submission makes it send
 * an "Activate Form" email to `profile.email`. Until that link is clicked every
 * submission comes back with success:"false" and an activation message, and no
 * message is delivered. `sendContactMessage` reports that case separately so the
 * UI can explain it instead of showing a generic failure.
 *
 * To switch provider (Formspree, Web3Forms, a serverless function, ...) set
 * `VITE_CONTACT_ENDPOINT` in the Vercel project settings — no code change needed.
 * Once the form is activated, FormSubmit also issues a random token endpoint
 * (https://formsubmit.co/ajax/<token>) that keeps the address out of the bundle;
 * putting that token in VITE_CONTACT_ENDPOINT is the recommended final setup.
 */
export const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_ENDPOINT || `https://formsubmit.co/ajax/${profile.email}`

/** Thrown when the transport worked but the message was not delivered. */
export class ContactError extends Error {
  constructor(reason, detail) {
    super(detail || reason)
    this.name = 'ContactError'
    this.reason = reason // 'activation' | 'rejected' | 'network'
    this.detail = detail
  }
}

export async function sendContactMessage(payload, lang = 'fr') {
  let response
  try {
    response = await fetch(CONTACT_ENDPOINT, {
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

  if (!response.ok) {
    throw new ContactError('network', `HTTP ${response.status}`)
  }

  const data = await response.json().catch(() => ({}))
  const ok = data.success === true || data.success === 'true'
  if (ok) return data

  const message = String(data.message || '')
  if (/activat/i.test(message)) {
    throw new ContactError('activation', message)
  }
  throw new ContactError('rejected', message)
}

export const mailtoFallback = (payload) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(payload.subject || 'Contact portfolio')}&body=${encodeURIComponent(
    `${payload.message || ''}\n\n— ${payload.name || ''} (${payload.email || ''})`,
  )}`
