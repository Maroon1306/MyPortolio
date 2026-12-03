import { profile } from '../data/site'

/**
 * Where the contact form posts.
 *
 * Default: FormSubmit's AJAX endpoint, which relays the message to
 * `profile.email` without any backend of our own. The very first submission
 * triggers a one-time confirmation email that must be accepted; after that,
 * messages arrive directly.
 *
 * To switch provider (Formspree, a Vercel function, ...) set
 * `VITE_CONTACT_ENDPOINT` in the Vercel project settings — no code change needed.
 */
export const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_ENDPOINT ||
  `https://formsubmit.co/ajax/${profile.email}`

export async function sendContactMessage(payload, lang = 'fr') {
  const response = await fetch(CONTACT_ENDPOINT, {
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

  if (!response.ok) {
    throw new Error(`Contact endpoint responded with ${response.status}`)
  }

  const data = await response.json().catch(() => ({}))
  if (data.success === 'false' || data.success === false) {
    throw new Error(data.message || 'Contact endpoint rejected the message')
  }
  return data
}

export const mailtoFallback = (payload) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(payload.subject || 'Contact portfolio')}&body=${encodeURIComponent(
    `${payload.message || ''}\n\n— ${payload.name || ''} (${payload.email || ''})`,
  )}`
