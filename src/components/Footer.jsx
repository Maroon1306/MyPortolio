import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

const translations = {
  en: {
    role: 'Full Stack Developer',
    quickLinks: 'Quick Links',
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    services: 'Services',
    webDev: 'Web Development',
    apiDesign: 'API Design',
    contact: 'Contact',
    email: 'Email',
    phone: 'Phone',
    copyright: '© 2026 Michaël Fanasina. All rights reserved.',
    backToTop: 'Back to Top'
  },
  fr: {
    role: 'Développeur Full Stack',
    quickLinks: 'Liens Rapides',
    home: 'Accueil',
    about: 'À propos',
    projects: 'Projets',
    services: 'Services',
    webDev: 'Développement Web',
    apiDesign: 'Conception API',
    contact: 'Contact',
    email: 'Email',
    phone: 'Téléphone',
    copyright: '© 2026 Michaël Fanasina. Tous droits réservés.',
    backToTop: 'Retour au Haut'
  }
}

export default function Footer({ lang = 'en', theme = 'light' }) {
  const t = translations[lang] || translations.en
  
  const socialLinks = [
    { icon: Github, href: 'https://github.com/Maroon1306', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:fanasinamichael@gmail.com', label: 'Email' }
  ]

  return (
    <footer className="bg-slate-50 dark:bg-slate-900 pt-16 pb-8 px-4 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-primary'}`}>MF</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">{t.role}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-primary dark:text-white">{t.quickLinks}</h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="#home" className="hover:text-accent transition-colors">{t.home}</a></li>
              <li><a href="#about" className="hover:text-accent transition-colors">{t.about}</a></li>
              <li><a href="#projects" className="hover:text-accent transition-colors">{t.projects}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-primary dark:text-white">{t.services}</h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="#services" className="hover:text-accent transition-colors">{t.webDev}</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">{t.apiDesign}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-primary dark:text-white">{t.contact}</h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="mailto:fanasinamichael@gmail.com" className="hover:text-accent transition-colors">{t.email}</a></li>
              <li><a href="tel:+261387739390" className="hover:text-accent transition-colors">{t.phone}</a></li>
            </ul>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent rounded-full mb-8"></div>

        <div className="flex justify-center gap-4 mb-8">
          {socialLinks.map((link, i) => {
            const Icon = link.icon
            return (
              <a key={i} href={link.href} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-accent/20 hover:bg-accent/30 text-accent transition-colors">
                <Icon size={20} />
              </a>
            )
          })}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
          <p>{t.copyright}</p>
          <motion.button whileHover={{ y: -3 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 hover:text-accent transition-colors">
            {t.backToTop} <ArrowUp size={16} />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
