import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Briefcase, Download, Minus, Plus } from 'lucide-react'
import { useApp, pick } from '../context/AppContext'
import { experiences } from '../data/career'
import { profile } from '../data/site'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import Magnetic from './ui/Magnetic'

export default function Career() {
  const { lang, t } = useApp()
  const [openId, setOpenId] = useState(experiences[0].id)

  return (
    <section id="career" className="relative scroll-mt-20 border-t border-line py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading num="04" label={t.career.label} title={t.career.title} lead={t.career.lead} />
          <Reveal from="fade" delay={0.1} className="shrink-0">
            <Magnetic strength={0.2}>
              <a href={profile.cv[lang]} download className="btn-outline group">
                <Download size={16} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-y-0.5" />
                {t.career.downloadCv}
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <div className="mt-14">
          {experiences.map((job, index) => {
            const copy = job[lang] ?? job.fr
            const isOpen = openId === job.id
            const company = pick(job.company, lang)
            const period = pick(job.period, lang)
            const length = pick(job.length, lang)

            return (
              <Reveal key={job.id} delay={index * 0.05}>
                <div
                  className={`group border-t border-line transition-colors duration-500 ${
                    index === experiences.length - 1 ? 'border-b' : ''
                  } ${isOpen ? 'bg-surface/40' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : job.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start gap-4 px-1 py-7 text-left sm:gap-6 sm:px-3"
                  >
                    <span className="mt-1 hidden font-mono text-[11px] text-muted sm:block">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <h3
                          className={`font-display text-xl font-semibold leading-tight tracking-tight transition-colors duration-300 sm:text-[1.6rem] ${
                            isOpen ? 'text-accent' : 'group-hover:text-accent'
                          }`}
                        >
                          {copy.role}
                        </h3>
                        {job.current && (
                          <span className="flex items-center gap-1.5 rounded-full border border-accent/40 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
                            {t.career.current}
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                        <span className="flex items-center gap-1.5 font-medium text-fg">
                          <Briefcase size={13} strokeWidth={1.75} className="text-accent" />
                          {company}
                        </span>
                        <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
                        <span className="font-mono text-[11px] uppercase tracking-wider">{period}</span>
                        {length && (
                          <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider">
                            {length}
                          </span>
                        )}
                      </div>
                    </div>

                    <span
                      className={`mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                        isOpen ? 'border-accent bg-accent text-accent-ink' : 'border-line text-muted group-hover:border-accent group-hover:text-accent'
                      }`}
                    >
                      {isOpen ? <Minus size={15} strokeWidth={2} /> : <Plus size={15} strokeWidth={2} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-1 pb-8 sm:px-3 sm:pl-[3.4rem]">
                          <p className="max-w-2xl text-pretty text-[0.95rem] leading-relaxed text-fg">
                            {copy.summary}
                          </p>

                          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                            {copy.bullets.map((line, i) => (
                              <motion.li
                                key={line}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.08 + i * 0.05, duration: 0.35 }}
                                className="flex gap-3 text-sm leading-relaxed text-muted"
                              >
                                <span className="mt-[0.5rem] h-1 w-1 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                                {line}
                              </motion.li>
                            ))}
                          </ul>

                          <div className="mt-6 flex flex-wrap gap-1.5">
                            {job.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-line bg-elevated px-2.5 py-1 font-mono text-[10px] text-muted"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
