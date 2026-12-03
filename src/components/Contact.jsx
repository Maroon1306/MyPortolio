import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight, Check, Clock, Copy, Globe, Loader2, Mail, MapPin, MessageCircle, Phone, Send,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { profile, whatsappLink } from '../data/site'
import { sendContactMessage, mailtoFallback } from '../lib/contact'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import Spotlight from './ui/Spotlight'
import Magnetic from './ui/Magnetic'

const EMPTY = { name: '', email: '', subject: '', message: '', website: '' }

export default function Contact() {
  const { lang, t } = useApp()
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sending | sent | activation | error
  const [copied, setCopied] = useState(false)

  const waText =
    lang === 'fr'
      ? 'Bonjour Michaël, je vous contacte depuis votre portfolio au sujet d\u2019un projet.'
      : 'Hello Michaël, I am reaching out from your portfolio about a project.'

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('sending')
    try {
      await sendContactMessage(form, lang)
      setStatus('sent')
      setForm(EMPTY)
    } catch (error) {
      setStatus(error?.reason === 'activation' ? 'activation' : 'error')
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const channels = [
    {
      id: 'whatsapp',
      icon: MessageCircle,
      label: 'WhatsApp',
      value: profile.whatsappDisplay,
      href: whatsappLink(waText),
      cta: t.contact.whatsappCta,
    },
    {
      id: 'email',
      icon: Mail,
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      cta: t.contact.emailCta,
    },
    {
      id: 'phone',
      icon: Phone,
      label: lang === 'fr' ? 'Téléphone' : 'Phone',
      value: profile.phone,
      href: `tel:${profile.phoneRaw}`,
      cta: lang === 'fr' ? 'Appeler' : 'Call',
    },
  ]

  return (
    <section id="contact" className="relative scroll-mt-20 border-t border-line py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 grid-bg radial-fade opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/12 blur-[130px]"
        aria-hidden="true"
      />

      <div className="shell relative">
        <SectionHeading
          num="06"
          label={t.contact.label}
          title={t.contact.title}
          lead={t.contact.lead}
          align="center"
        />

        <div className="mt-12 grid gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-12">
          {/* ---------------------------- Channels --------------------------- */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <Reveal from="right">
              <p className="eyebrow">{t.contact.directTitle}</p>
            </Reveal>

            {channels.map((channel, index) => {
              const Icon = channel.icon
              return (
                <Reveal key={channel.id} from="right" delay={0.06 + index * 0.06}>
                  <Spotlight
                    as="a"
                    href={channel.href}
                    target={channel.href.startsWith('http') ? '_blank' : undefined}
                    rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="card card-hover group flex items-center gap-4 p-5"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-elevated text-accent transition-colors duration-300 group-hover:border-accent/50">
                      <Icon size={18} strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[10px] uppercase tracking-label text-muted">
                        {channel.label}
                      </p>
                      <p className="truncate text-sm font-medium">{channel.value}</p>
                    </div>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                      <ArrowUpRight size={16} strokeWidth={2} />
                    </span>
                  </Spotlight>
                </Reveal>
              )
            })}

            <Reveal from="right" delay={0.26}>
              <div className="card p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-sm text-muted">
                    <Clock size={14} strokeWidth={1.75} className="text-accent" />
                    {t.contact.availability}
                  </span>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
                  >
                    {copied ? <Check size={11} strokeWidth={2.5} /> : <Copy size={11} strokeWidth={2} />}
                    {copied ? t.contact.copied : t.contact.copy}
                  </button>
                </div>
                <div className="mt-4 h-px w-full bg-line" />
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                  <span className="flex items-center gap-2">
                    <MapPin size={14} strokeWidth={1.75} className="text-accent" />
                    {profile.location}
                  </span>
                  <span className="flex items-center gap-2">
                    <Globe size={14} strokeWidth={1.75} className="text-accent" />
                    {t.contact.remote}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* ------------------------------ Form ----------------------------- */}
          <Reveal from="left" delay={0.1} className="min-w-0 lg:col-span-7">
            <Spotlight className="card h-full p-5 sm:p-7 lg:p-9">
              <p className="eyebrow">{t.contact.formTitle}</p>
              <p className="mt-2 text-sm text-muted">{t.contact.formLead}</p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate={false}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="sr-only">{t.contact.name}</span>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                      placeholder={t.contact.name}
                      className="field"
                    />
                  </label>
                  <label className="block">
                    <span className="sr-only">{t.contact.email}</span>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                      placeholder={t.contact.email}
                      className="field"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="sr-only">{t.contact.subject}</span>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    placeholder={t.contact.subject}
                    className="field"
                  />
                </label>

                {/* Honeypot: invisible to people, irresistible to bots. A filled
                    value makes api/contact.js drop the submission silently. */}
                <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                  <label>
                    Website
                    <input
                      type="text"
                      name="website"
                      value={form.website}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="sr-only">{t.contact.message}</span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder={t.contact.messagePlaceholder}
                    className="field resize-none"
                  />
                </label>

                <AnimatePresence mode="wait">
                  {status === 'sent' && (
                    <motion.p
                      key="sent"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-accent"
                    >
                      <Check size={15} strokeWidth={2.5} />
                      {t.contact.success}
                    </motion.p>
                  )}
                  {status === 'activation' && (
                    <motion.div
                      key="activation"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="rounded-xl border border-line bg-elevated px-4 py-4 text-sm text-muted"
                    >
                      <p className="flex items-center gap-2 font-medium text-fg">
                        <Clock size={14} strokeWidth={2} className="shrink-0 text-accent" />
                        {t.contact.activationTitle}
                      </p>
                      <p className="mt-2 leading-relaxed">{t.contact.activationBody}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <a
                          href={whatsappLink(waText)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="chip border-accent/40 text-accent"
                        >
                          <MessageCircle size={11} strokeWidth={2} />
                          WhatsApp
                        </a>
                        <a href={mailtoFallback(form)} className="chip border-accent/40 text-accent">
                          <Mail size={11} strokeWidth={2} />
                          {profile.email}
                        </a>
                      </div>
                    </motion.div>
                  )}
                  {status === 'error' && (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="rounded-xl border border-line bg-elevated px-4 py-4 text-sm text-muted"
                    >
                      <p>
                        {t.contact.error}{' '}
                        <a href={`mailto:${profile.email}`} className="link-underline text-accent">
                          {profile.email}
                        </a>
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <a href={mailtoFallback(form)} className="chip border-accent/40 text-accent">
                          <Mail size={11} strokeWidth={2} />
                          {t.contact.errorMailto}
                        </a>
                        <a
                          href={whatsappLink(waText)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="chip border-accent/40 text-accent"
                        >
                          <MessageCircle size={11} strokeWidth={2} />
                          WhatsApp
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Magnetic strength={0.16}>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-solid w-full disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={16} strokeWidth={2} className="animate-spin" />
                        {t.contact.sending}
                      </>
                    ) : (
                      <>
                        <Send size={15} strokeWidth={2} />
                        {t.contact.send}
                      </>
                    )}
                  </button>
                </Magnetic>
              </form>
            </Spotlight>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
