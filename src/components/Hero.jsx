import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { profile, socials } from '../data/site'
import { highlights } from '../data/expertise'
import Magnetic from './ui/Magnetic'

const lineUp = {
  hidden: { y: '110%' },
  show: (i = 0) => ({
    y: 0,
    transition: { duration: 0.95, delay: 0.35 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  const { lang, t } = useApp()
  const [roleIndex, setRoleIndex] = useState(0)
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  useEffect(() => {
    const timer = setInterval(
      () => setRoleIndex((i) => (i + 1) % t.hero.roles.length),
      2800,
    )
    return () => clearInterval(timer)
  }, [t.hero.roles.length])

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-14 pt-24 sm:pb-20 sm:pt-28 lg:pt-32"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 grid-bg radial-fade" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-10 h-[34rem] w-[34rem] rounded-full bg-accent/15 blur-[140px]"
        animate={{ scale: [1, 1.12, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-fg/5 blur-[120px]"
        animate={{ scale: [1.1, 1, 1.1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div style={{ opacity: fade }} className="shell relative w-full">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ------------------------------ Left ------------------------------ */}
          <motion.div style={{ y: contentY }} className="min-w-0 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 py-1.5 pl-2.5 pr-3.5 backdrop-blur sm:pr-4"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wide text-muted sm:text-[11px] sm:tracking-wider">
                {t.hero.status}
              </span>
            </motion.div>

            <h1 className="mt-7 font-display text-[clamp(2.75rem,9.2vw,6.6rem)] font-semibold leading-[0.92] tracking-tightest">
              <span className="block overflow-hidden">
                <motion.span variants={lineUp} initial="hidden" animate="show" custom={0} className="block">
                  {profile.firstName}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  variants={lineUp}
                  initial="hidden"
                  animate="show"
                  custom={1}
                  className="block text-accent"
                >
                  {profile.lastName}
                </motion.span>
              </span>
            </h1>

            {/* Rotating role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.6 }}
              className="mt-6 flex h-6 items-center gap-2.5 overflow-hidden sm:h-7 sm:gap-3"
            >
              <span className="h-px w-5 shrink-0 bg-accent sm:w-8" aria-hidden="true" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ y: 22, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -22, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="whitespace-nowrap font-mono text-[0.62rem] uppercase tracking-wider text-fg xs:text-[0.7rem] sm:text-[0.82rem] sm:tracking-label"
                >
                  {t.hero.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.7 }}
              className="mt-6 max-w-xl text-pretty text-[0.94rem] leading-relaxed text-muted sm:mt-7 sm:text-lg"
            >
              {t.hero.lead}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.7 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Magnetic strength={0.22}>
                <a href="#work" className="btn-solid group">
                  {t.hero.ctaWork}
                  <ArrowUpRight
                    size={17}
                    strokeWidth={2}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </Magnetic>
              <Magnetic strength={0.22}>
                <a href={profile.cv[lang]} download className="btn-outline group">
                  <Download size={16} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-y-0.5" />
                  {t.hero.ctaCv}
                </a>
              </Magnetic>
              <a href="#contact" className="link-underline ml-1 text-sm text-muted transition-colors hover:text-fg">
                {t.hero.ctaContact}
              </a>
            </motion.div>

            {/* Meta row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6"
            >
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                <MapPin size={13} strokeWidth={1.75} className="text-accent" />
                {profile.location}
              </span>
              <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
              <div className="flex items-center gap-2">
                {socials.map(({ id, label, icon: Icon, href }) => (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                  >
                    <Icon size={15} strokeWidth={1.75} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* ------------------------------ Right ----------------------------- */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-w-0 lg:col-span-5"
          >
            <div className="relative mx-auto w-full max-w-[17rem] xs:max-w-[20rem] sm:max-w-[22rem] lg:max-w-none">
              {/* Offset accent frame */}
              <span
                aria-hidden="true"
                className="absolute -right-3 -top-3 h-full w-full rounded-[1.75rem] border border-accent/45"
              />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface">
                <img
                  src={profile.portrait}
                  alt={profile.fullName}
                  width="720"
                  height="960"
                  loading="eager"
                  className="duotone aspect-[3/4] w-full object-cover transition-transform duration-[1.2s] ease-swift hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent/35 via-transparent to-transparent mix-blend-multiply"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-bg to-transparent"
                />

                <div className="absolute inset-x-3 bottom-3 flex flex-wrap gap-1 sm:inset-x-4 sm:bottom-4 sm:gap-1.5">
                  {highlights.map(({ id, icon: Icon, ...labels }) => (
                    <span
                      key={id}
                      className="flex items-center gap-1 rounded-full border border-line bg-bg/80 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wide text-fg backdrop-blur sm:gap-1.5 sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-wider"
                    >
                      <Icon size={11} strokeWidth={2} className="text-accent" />
                      {labels[lang]}
                    </span>
                  ))}
                </div>
              </div>

              {/* Floating year badge */}
              <motion.div
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-4 top-10 hidden rounded-2xl border border-line bg-surface/90 px-4 py-3 backdrop-blur lg:block"
              >
                <p className="font-display text-2xl font-semibold leading-none text-accent">4+</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                  {lang === 'fr' ? "ans d'exp." : 'yrs exp.'}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-14 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-label text-muted transition-colors hover:text-accent lg:inline-flex"
        >
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="grid h-7 w-7 place-items-center rounded-full border border-line"
          >
            <ArrowDown size={12} strokeWidth={2} />
          </motion.span>
          {t.hero.scroll}
        </motion.a>
      </motion.div>
    </section>
  )
}
