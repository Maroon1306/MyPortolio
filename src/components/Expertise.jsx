import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { skillGroups } from '../data/expertise'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import Spotlight from './ui/Spotlight'

export default function Expertise() {
  const { lang, t } = useApp()
  const [activeId, setActiveId] = useState(skillGroups[0].id)
  const active = skillGroups.find((group) => group.id === activeId) ?? skillGroups[0]
  const ActiveIcon = active.icon

  return (
    <section id="expertise" className="relative scroll-mt-20 border-t border-line py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 grid-bg radial-fade opacity-60" aria-hidden="true" />

      <div className="shell relative">
        <SectionHeading num="02" label={t.expertise.label} title={t.expertise.title} lead={t.expertise.lead} />

        <div className="mt-12 grid gap-8 sm:mt-14 lg:grid-cols-12 lg:gap-10">
          {/* Selector */}
          <Reveal from="right" className="min-w-0 lg:col-span-5">
            <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:pb-0">
              {skillGroups.map((group, index) => {
                const Icon = group.icon
                const isActive = group.id === activeId
                return (
                  <li key={group.id} className="shrink-0 lg:shrink">
                    <button
                      type="button"
                      onClick={() => setActiveId(group.id)}
                      aria-pressed={isActive}
                      className={`group relative flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left transition-colors duration-300 ${
                        isActive ? 'text-fg' : 'text-muted hover:text-fg'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="expertise-pill"
                          className="absolute inset-0 -z-10 rounded-xl border border-accent/35 bg-elevated"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        />
                      )}
                      <span className="hidden font-mono text-[10px] text-muted/70 lg:block">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <Icon
                        size={17}
                        strokeWidth={1.75}
                        className={isActive ? 'text-accent' : 'text-muted transition-colors group-hover:text-fg'}
                      />
                      <span className="whitespace-nowrap font-display text-base font-semibold lg:text-lg">
                        {group[lang]}
                      </span>
                      <span className="ml-auto hidden font-mono text-[10px] text-muted lg:block">
                        {String(group.items.length).padStart(2, '0')}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </Reveal>

          {/* Detail */}
          <div className="min-w-0 lg:col-span-7">
            <Spotlight className="card min-h-[20rem] p-5 sm:p-7 lg:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-start gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-accent/35 bg-accent/10 text-accent">
                      <ActiveIcon size={20} strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                        {active[lang]}
                      </h3>
                      <p className="mt-1.5 text-sm text-muted">
                        {lang === 'fr' ? active.descFr : active.descEn}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 h-px w-full bg-line" />

                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {active.items.map((item, index) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 + index * 0.035, duration: 0.35 }}
                        className="flex items-center gap-2.5 rounded-lg border border-line bg-elevated px-3.5 py-2.5 text-sm text-fg"
                      >
                        <Check size={13} strokeWidth={2.5} className="shrink-0 text-accent" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </Spotlight>
          </div>
        </div>
      </div>
    </section>
  )
}
