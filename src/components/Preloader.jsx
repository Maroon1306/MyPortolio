import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../data/site'

export default function Preloader({ onDone }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false)
      onDone?.()
      return undefined
    }

    let value = 0
    const timer = setInterval(() => {
      value = Math.min(100, value + Math.random() * 18 + 6)
      setProgress(Math.round(value))
      if (value >= 100) {
        clearInterval(timer)
        setTimeout(() => {
          setVisible(false)
          onDone?.()
        }, 420)
      }
    }, 130)

    return () => clearInterval(timer)
  }, [onDone])

  useEffect(() => {
    document.body.style.overflow = visible ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-bg px-4 py-8 sm:px-12 sm:py-10"
        >
          <div className="flex items-start justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted sm:text-[11px] sm:tracking-label">
              {profile.location}
            </span>
            <span className="font-mono text-[11px] tabular-nums text-accent">
              {String(progress).padStart(3, '0')}
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.4rem,13vw,9rem)] font-semibold leading-[0.92] tracking-tightest">
            {[profile.firstName, profile.lastName].map((part, index) => (
              <span key={part} className="block overflow-hidden">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 + index * 0.08 }}
                  className={`block ${index === 1 ? 'text-accent' : ''}`}
                >
                  {part}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="space-y-4">
            <div className="h-px w-full bg-line">
              <motion.div
                className="h-px bg-accent"
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'linear', duration: 0.18 }}
              />
            </div>
            <div className="flex justify-between gap-3 font-mono text-[10px] uppercase tracking-wider text-muted sm:text-[11px] sm:tracking-label">
              <span>Full Stack</span>
              <span>IA &amp; Agents</span>
              <span className="hidden sm:inline">SEO / GEO / AIO</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
