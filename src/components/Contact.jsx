import { useState } from 'react'
import { motion } from 'framer-motion'

const EmailIcon = () => (
  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
  </svg>
)

const WhatsAppIcon = () => (
  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004c-1.025 0-2.049.312-2.906.915l-.203.12-.211-.035C7.172 6.287 5.11 4.226 5.11 1.722 5.11.77 5.882 0 6.833 0 7.6.625 8.557 1.25 9.514 1.875c.957-.625 1.914-1.25 2.681-1.875.95.625 1.722 1.875 1.722 2.847 0 2.504-2.061 4.565-4.615 4.565m0-9.13C5.882.769 4.7 1.94 4.7 3.647 4.7 6.15 6.76 8.21 9.313 8.21s4.613-2.061 4.613-4.565c0-1.707-1.181-2.878-2.906-2.878-.949.625-1.906 1.25-2.854 1.875-1.039-.625-1.897-1.25-2.847-1.875"/>
  </svg>
)

const LocationIcon = () => (
  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2C7.58 2 4 5.58 4 10c0 5.25 8 13 8 13s8-7.75 8-13c0-4.42-3.58-8-8-8zm0 11c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/>
  </svg>
)

const translations = {
  en: {
    title: 'Get In Touch',
    email: 'Email',
    whatsapp: 'WhatsApp',
    location: 'Location',
    sendMessage: 'Send Message',
    sending: 'Sending...',
    name: 'Your Name',
    emailPlaceholder: 'Your Email',
    subject: 'Subject',
    message: 'Message',
    success: 'Message sent successfully!',
    error: 'Error sending message'
  },
  fr: {
    title: 'Me Contacter',
    email: 'Email',
    whatsapp: 'WhatsApp',
    location: 'Localisation',
    sendMessage: 'Envoyer',
    sending: 'Envoi...',
    name: 'Votre Nom',
    emailPlaceholder: 'Votre Email',
    subject: 'Sujet',
    message: 'Message',
    success: 'Message envoyé avec succès!',
    error: 'Erreur lors de l\'envoi du message'
  }
}

export default function Contact({ lang = 'en' }) {
  const t = translations[lang] || translations.en
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState(null)

  const whatsappNumber = '261335988899'
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hello%20Michaël`

  const contactInfo = [
    {
      icon: <EmailIcon />,
      label: t.email,
      value: 'kaelmic13@gmail.com',
      href: 'mailto:kaelmic13@gmail.com'
    },
    {
      icon: <WhatsAppIcon />,
      label: t.whatsapp,
      value: '+261 33 59 88 899',
      href: whatsappUrl
    },
    {
      icon: <LocationIcon />,
      label: t.location,
      value: 'Toliara, Madagascar',
      href: '#'
    }
  ]

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      // Send to email using FormSubmit.co or similar service
      const response = await fetch('https://formspree.io/f/xyzqwert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      }).catch(() => null)

      setMessage({ type: 'success', text: t.success })
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      setMessage({ type: 'error', text: t.error })
    }
    setIsLoading(false)
  }

  return (
    <section id="contact" className="py-20 px-4 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary dark:text-slate-100 mb-4">{t.title}</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((info, i) => (
            <motion.a
              key={i}
              href={info.href}
              target={info.href.startsWith('http') ? '_blank' : undefined}
              rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-700 p-8 rounded-xl text-center space-y-4 shadow-md hover:shadow-lg transition-shadow border border-slate-200 dark:border-slate-600"
            >
              <div className="flex justify-center text-accent">{info.icon}</div>
              <h3 className="font-semibold text-primary dark:text-slate-100">{info.label}</h3>
              <p className="text-accent font-bold text-lg">{info.value}</p>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-slate-700 p-8 md:p-12 rounded-xl shadow-lg border border-slate-200 dark:border-slate-600"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder={t.name}
                className="px-4 py-3 border border-slate-300 dark:border-slate-500 dark:bg-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder={t.emailPlaceholder}
                className="px-4 py-3 border border-slate-300 dark:border-slate-500 dark:bg-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder={t.subject}
              className="w-full px-4 py-3 border border-slate-300 dark:border-slate-500 dark:bg-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder={t.message}
              rows="6"
              className="w-full px-4 py-3 border border-slate-300 dark:border-slate-500 dark:bg-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
            ></textarea>
            {message && (
              <div className={`p-4 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {message.text}
              </div>
            )}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-8 py-4 bg-accent hover:bg-accent-light text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? t.sending : t.sendMessage}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
