import { useState } from 'react'
import { Menu, X, Moon, Sun, Globe } from 'lucide-react'
import { motion } from 'framer-motion'

const translations = {
  en: {
    nav: { 
      home: 'Home', 
      about: 'About', 
      skills: 'Skills', 
      experience: 'Experience', 
      projects: 'Projects', 
      services: 'Services', 
      contact: 'Contact',
      english: 'English',
      french: 'Français'
    }
  },
  fr: {
    nav: { 
      home: 'Accueil', 
      about: 'À propos', 
      skills: 'Compétences', 
      experience: 'Expérience', 
      projects: 'Projets', 
      services: 'Services', 
      contact: 'Contact',
      english: 'English',
      french: 'Français'
    }
  }
}

export default function Navbar({ theme, toggleTheme, currentLang, changeLanguage }) {
  const [isOpen, setIsOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const t = translations[currentLang]?.nav || translations.en.nav

  const navItems = [
    { label: t.home, href: '#home' },
    { label: t.about, href: '#about' },
    { label: t.skills, href: '#skills' },
    { label: t.experience, href: '#experience' },
    { label: t.projects, href: '#projects' },
    { label: t.services, href: '#services' },
    { label: t.contact, href: '#contact' },
  ]

  return (
    <nav className={`fixed w-full top-0 z-50 ${theme === 'dark' ? 'bg-slate-900/90' : 'bg-white/90'} backdrop-blur-md border-b ${theme === 'dark' ? 'border-slate-700' : 'border-slate-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-shrink-0"
          >
            <a href="#home" className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-primary'}`}>
              MF
            </a>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`px-3 py-2 rounded-md text-sm font-medium hover:text-primary transition-colors ${theme === 'dark' ? 'hover:bg-slate-800' : 'hover:bg-gray-100'}`}
              >
                {item.label}
              </motion.a>
            ))}
          </div>

          {/* Right side controls */}
          <div className="flex items-center space-x-4">
            {/* Language Switcher */}
            <div className="relative">
              <button 
                onClick={() => setLangOpen(!langOpen)}
                className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${theme === 'dark' ? 'hover:bg-slate-800' : 'hover:bg-gray-100'}`}
              >
                <Globe size={18} />
                <span className="text-sm font-medium">{currentLang.toUpperCase()}</span>
              </button>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`absolute right-0 mt-2 w-32 rounded-md shadow-lg z-50 ${theme === 'dark' ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'}`}
                >
                  <button
                    onClick={() => {
                      changeLanguage('en')
                      setLangOpen(false)
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-accent hover:text-white transition-colors rounded-t-md ${currentLang === 'en' ? 'text-accent font-bold' : ''}`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => {
                      changeLanguage('fr')
                      setLangOpen(false)
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-accent hover:text-white transition-colors rounded-b-md ${currentLang === 'fr' ? 'text-accent font-bold' : ''}`}
                  >
                    Français
                  </button>
                </motion.div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${theme === 'dark' ? 'text-yellow-400 hover:bg-slate-800' : 'text-slate-700 hover:bg-gray-100'}`}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden btn btn-ghost btn-sm"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-4"
          >
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className={`block px-3 py-2 rounded-md text-base font-medium hover:text-primary transition-colors ${theme === 'dark' ? 'hover:bg-slate-800' : 'hover:bg-gray-100'}`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </div>
    </nav>
  )
}
