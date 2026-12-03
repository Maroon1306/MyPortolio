import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUpRight, Download, Languages, Menu, Moon, Sun, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { profile, sections, socials } from '../data/site'
import Magnetic from './ui/Magnetic'

export default function Navbar() {
  const { theme, toggleTheme, lang, setLang, t } = useApp()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState('home')
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > 24))

  /* Scroll spy over the section anchors. */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.2, 0.6, 1] },
    )
    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const navItems = sections.filter((s) => s.id !== 'home')

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[95] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2 focus:text-accent-ink"
      >
        {t.skipToContent}
      </a>

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className={`fixed inset-x-0 top-0 z-[80] transition-colors duration-500 ${
          solid ? 'border-b border-line bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
      >
        <nav className="shell flex h-[4.5rem] items-center justify-between gap-6">
          {/* Monogram */}
          <a href="#home" className="group flex items-center gap-2.5" aria-label={profile.fullName}>
            <span className="relative grid h-9 w-9 place-items-center rounded-full border border-line font-display text-[0.8rem] font-bold transition-colors duration-500 group-hover:border-accent group-hover:text-accent">
              {profile.initials}
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-label text-muted sm:block">
              {lang === 'fr' ? 'Full Stack · IA · SEO' : 'Full Stack · AI · SEO'}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`group relative flex items-baseline gap-1.5 rounded-full px-3.5 py-2 text-sm transition-colors duration-300 ${
                      isActive ? 'text-fg' : 'text-muted hover:text-fg'
                    }`}
                  >
                    <span className={`font-mono text-[10px] ${isActive ? 'text-accent' : 'text-muted/60'}`}>
                      {item.num}
                    </span>
                    {item[lang]}
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-elevated"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
              className="flex items-center gap-1.5 rounded-full border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
              aria-label={t.language}
            >
              <Languages size={14} strokeWidth={1.75} />
              {lang}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
              aria-label={t.theme}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {theme === 'dark' ? <Sun size={16} strokeWidth={1.75} /> : <Moon size={16} strokeWidth={1.75} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <Magnetic strength={0.25} className="hidden sm:block">
              <a
                href={profile.cv[lang]}
                download
                className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-[0.82rem] font-medium text-accent-ink transition-shadow duration-300 hover:shadow-[0_12px_30px_-10px_rgb(var(--c-accent)/0.8)]"
              >
                <Download size={14} strokeWidth={2} />
                CV
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-fg transition-colors duration-300 hover:border-accent hover:text-accent lg:hidden"
              aria-label={t.menu}
            >
              <Menu size={17} strokeWidth={1.75} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] flex flex-col bg-bg lg:hidden"
          >
            <div className="shell flex h-[4.5rem] shrink-0 items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-label text-muted">{t.menu}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-fg"
                aria-label={t.close}
              >
                <X size={17} strokeWidth={1.75} />
              </button>
            </div>

            <nav className="shell flex flex-1 flex-col justify-center">
              <ul className="space-y-1">
                {sections.map((item, index) => (
                  <motion.li
                    key={item.id}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.18 + index * 0.055, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-4 border-b border-line py-4"
                    >
                      <span className="font-mono text-[11px] text-accent">{item.num}</span>
                      <span className="font-display text-3xl font-semibold tracking-tightest transition-colors duration-300 group-hover:text-accent sm:text-4xl">
                        {item[lang]}
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="ml-auto translate-y-1 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
                      />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="shell shrink-0 space-y-4 pb-10">
              <a
                href={profile.cv[lang]}
                download
                onClick={() => setOpen(false)}
                className="btn-solid w-full"
              >
                <Download size={16} strokeWidth={2} />
                {t.hero.ctaCv}
              </a>
              <div className="flex items-center justify-between">
                <a href={`mailto:${profile.email}`} className="font-mono text-[11px] text-muted">
                  {profile.email}
                </a>
                <div className="flex gap-2">
                  {socials.map(({ id, label, icon: Icon, href }) => (
                    <a
                      key={id}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted"
                    >
                      <Icon size={15} strokeWidth={1.75} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
