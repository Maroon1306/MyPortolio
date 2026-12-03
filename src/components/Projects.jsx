import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight, Bot, Github, GitBranch, Globe, Lock, ShoppingCart, Sparkles, Layers,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { projects, projectFilters } from '../data/projects'
import { profile } from '../data/site'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import Spotlight from './ui/Spotlight'
import ProjectCover from './ProjectCover'

const tagIcon = { ai: Bot, ecommerce: ShoppingCart, devops: GitBranch, web: Layers }

export default function Projects() {
  const { lang, t } = useApp()
  const [filter, setFilter] = useState('all')

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.tags.includes(filter))),
    [filter],
  )

  return (
    <section id="work" className="relative scroll-mt-20 border-t border-line py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading num="03" label={t.work.label} title={t.work.title} lead={t.work.lead} />

          <Reveal from="fade" delay={0.1} className="shrink-0">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
            >
              <Github size={16} strokeWidth={1.75} />
              <span className="link-underline">{t.work.all}</span>
              <ArrowUpRight size={15} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        {/* Filters */}
        <Reveal from="fade" delay={0.12} className="mt-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="eyebrow mr-1 hidden sm:inline">{t.work.filter}</span>
            {projectFilters.map((item) => {
              const isActive = filter === item.id
              const count =
                item.id === 'all'
                  ? projects.length
                  : projects.filter((p) => p.tags.includes(item.id)).length
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={isActive}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                    isActive ? 'text-accent-ink' : 'text-muted hover:text-fg'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter"
                      className="absolute inset-0 -z-10 rounded-full bg-accent"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {!isActive && <span className="absolute inset-0 -z-10 rounded-full border border-line" />}
                  {item[lang]}
                  <span className={`ml-1.5 font-mono text-[10px] ${isActive ? 'opacity-80' : 'text-muted/70'}`}>
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => {
              const copy = project[lang] ?? project.fr
              const Icon = tagIcon[project.tags[0]] ?? Layers
              const primary = project.live ?? project.repo
              const isFeatured = Boolean(project.featured)

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: index * 0.035 }}
                  className={isFeatured ? 'sm:col-span-2 lg:col-span-1' : ''}
                >
                  <Spotlight className="card card-hover group flex h-full flex-col">
                    <ProjectCover index={index} name={project.name} icon={Icon} tall={isFeatured} />

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          {project.year}
                        </span>
                        {isFeatured && (
                          <span className="chip border-accent/40 text-accent">
                            <Sparkles size={10} strokeWidth={2} />
                            {t.work.featured}
                          </span>
                        )}
                        {project.kind === 'private' && (
                          <span className="chip">
                            <Lock size={10} strokeWidth={2} />
                            {t.work.privateLabel}
                          </span>
                        )}
                        {project.wip && <span className="chip">{t.work.wipLabel}</span>}
                      </div>

                      <h3 className="mt-3 font-display text-xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-accent sm:text-2xl">
                        {project.name}
                      </h3>
                      <p className="mt-1 font-mono text-[10px] uppercase leading-relaxed tracking-wide text-accent/90 sm:text-[11px] sm:tracking-wider">
                        {copy.role}
                      </p>

                      <p className="mt-3.5 text-pretty text-sm leading-relaxed text-muted">
                        {copy.summary}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {copy.highlights.slice(0, 3).map((line) => (
                          <li key={line} className="flex gap-2.5 text-[0.82rem] leading-relaxed text-muted">
                            <span className="mt-[0.45rem] h-1 w-1 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                            {line}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-line px-2 py-0.5 font-mono text-[10px] text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 6 && (
                          <span className="rounded-md border border-line px-2 py-0.5 font-mono text-[10px] text-muted">
                            +{project.stack.length - 6}
                          </span>
                        )}
                      </div>

                      <div className="mt-6 flex items-center gap-4 border-t border-line pt-4">
                        {primary ? (
                          <>
                            {project.live && (
                              <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent"
                              >
                                <Globe size={14} strokeWidth={1.75} />
                                {t.work.visit}
                                <ArrowUpRight
                                  size={14}
                                  strokeWidth={2}
                                  className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                                />
                              </a>
                            )}
                            {project.repo && (
                              <a
                                href={project.repo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
                              >
                                <Github size={14} strokeWidth={1.75} />
                                {t.work.source}
                              </a>
                            )}
                          </>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                            <Lock size={14} strokeWidth={1.75} />
                            {t.work.privateLabel}
                          </span>
                        )}
                      </div>
                    </div>
                  </Spotlight>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <p className="mt-12 text-center text-muted">{t.work.empty}</p>
        )}
      </div>
    </section>
  )
}
