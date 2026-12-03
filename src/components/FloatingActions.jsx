import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, MessageCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { whatsappLink } from '../data/site'

export default function FloatingActions() {
  const { lang, t } = useApp()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const waText =
    lang === 'fr'
      ? 'Bonjour Michaël, je vous contacte depuis votre portfolio.'
      : 'Hello Michaël, I am reaching out from your portfolio.'

  return (
    <div className="fixed bottom-5 right-5 z-[75] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {visible && (
          <motion.button
            key="top"
            type="button"
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={t.backToTop}
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/90 text-muted shadow-[var(--shadow-soft)] backdrop-blur transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            <ArrowUp size={17} strokeWidth={2} />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.a
        href={whatsappLink(waText)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.8, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="group relative grid place-items-center rounded-full bg-accent text-accent-ink shadow-[0_14px_40px_-12px_rgb(var(--c-accent)/0.9)]"
        style={{ height: '3.25rem', width: '3.25rem' }}
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-accent/35" aria-hidden="true" />
        <MessageCircle size={21} strokeWidth={2} className="relative" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block">
          WhatsApp
        </span>
      </motion.a>
    </div>
  )
}
