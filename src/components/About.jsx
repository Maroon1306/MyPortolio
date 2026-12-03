import { ArrowUpRight, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { education, languages, stats } from '../data/career'
import { highlights } from '../data/expertise'
import { profile } from '../data/site'
import SectionHeading from './ui/SectionHeading'
import Reveal, { RevealGroup, RevealItem } from './ui/Reveal'
import Counter from './ui/Counter'
import Spotlight from './ui/Spotlight'

export default function About() {
  const { lang, t } = useApp()

  return (
    <section id="about" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="shell">
        <SectionHeading num="01" label={t.about.label} title={t.about.title} />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Narrative */}
          <div className="min-w-0 lg:col-span-7">
            <div className="space-y-5 text-pretty text-[0.98rem] leading-relaxed text-muted sm:text-[1.05rem]">
              <Reveal delay={0.04}>
                <p className="border-l-2 border-accent pl-5 text-fg">{t.about.p1}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>{t.about.p2}</p>
              </Reveal>
              <Reveal delay={0.16}>
                <p>{t.about.p3}</p>
              </Reveal>
            </div>

            {/* Focus chips */}
            <Reveal delay={0.2} className="mt-9">
              <p className="eyebrow">{t.about.focus}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {highlights.map(({ id, icon: Icon, ...labels }) => (
                  <span key={id} className="chip text-fg">
                    <Icon size={12} strokeWidth={2} className="text-accent" />
                    {labels[lang]}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Stats */}
            <RevealGroup className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
              {stats.map((stat) => (
                <RevealItem key={stat.id} className="bg-bg p-5">
                  <p className="font-display text-3xl font-semibold leading-none text-accent sm:text-4xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase leading-snug tracking-wider text-muted">
                    {stat[lang]}
                  </p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          {/* Side panel */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <Reveal from="left" delay={0.06}>
              <Spotlight className="card p-6">
                <div className="flex items-center gap-2.5">
                  <GraduationCap size={16} strokeWidth={1.75} className="text-accent" />
                  <p className="eyebrow">{t.about.education}</p>
                </div>
                {education.map((item) => (
                  <div key={item.id} className="mt-4">
                    <p className="font-display text-lg font-semibold">{item[lang].degree}</p>
                    <p className="mt-1 text-sm text-muted">{item.school}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="chip">{item.period}</span>
                      <span className="chip border-accent/40 text-accent">
                        <Sparkles size={11} strokeWidth={2} />
                        {item[lang].note}
                      </span>
                    </div>
                  </div>
                ))}
              </Spotlight>
            </Reveal>

            <Reveal from="left" delay={0.12}>
              <Spotlight className="card p-6">
                <p className="eyebrow">{t.about.languages}</p>
                <ul className="mt-4 space-y-4">
                  {languages.map((item) => (
                    <li key={item.en}>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-sm font-medium">{item[lang]}</span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          {lang === 'fr' ? item.levelFr : item.levelEn}
                        </span>
                      </div>
                      <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-line">
                        <motion.div
                          className="h-full rounded-full bg-accent"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.value}%` }}
                          viewport={{ once: true, amount: 0.8 }}
                          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </Spotlight>
            </Reveal>

            <Reveal from="left" delay={0.18}>
              <a
                href="#contact"
                className="card card-hover group flex items-center justify-between gap-4 p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-muted">
                    <MapPin size={14} strokeWidth={1.75} className="text-accent" />
                    <span className="font-mono text-[11px] uppercase tracking-wider">
                      {profile.location}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-lg font-semibold">
                    {profile.availableFrom[lang]}
                  </p>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                  <ArrowUpRight size={17} strokeWidth={2} />
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
