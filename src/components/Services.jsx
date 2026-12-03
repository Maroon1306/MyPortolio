import { ArrowUpRight } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { services } from '../data/expertise'
import SectionHeading from './ui/SectionHeading'
import { RevealGroup, RevealItem } from './ui/Reveal'
import Reveal from './ui/Reveal'
import Spotlight from './ui/Spotlight'
import Magnetic from './ui/Magnetic'

export default function Services() {
  const { lang, t } = useApp()

  return (
    <section id="services" className="relative scroll-mt-20 border-t border-line py-24 sm:py-32">
      <div className="shell">
        <SectionHeading
          num="05"
          label={t.services.label}
          title={t.services.title}
          lead={t.services.lead}
          align="center"
        />

        <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ id, icon: Icon, ...copy }, index) => (
            <RevealItem key={id}>
              <Spotlight className="group relative h-full bg-bg p-6 transition-colors duration-500 hover:bg-surface sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-elevated text-accent transition-all duration-500 group-hover:-translate-y-1 group-hover:border-accent/50">
                    <Icon size={19} strokeWidth={1.75} />
                  </span>
                  <span className="font-mono text-[10px] text-muted/60">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-semibold leading-snug tracking-tight transition-colors duration-300 group-hover:text-accent">
                  {copy[lang].title}
                </h3>
                <p className="mt-2.5 text-pretty text-sm leading-relaxed text-muted">
                  {copy[lang].desc}
                </p>
              </Spotlight>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-12 flex justify-center">
          <Magnetic strength={0.24}>
            <a href="#contact" className="btn-solid group">
              {t.services.cta}
              <ArrowUpRight
                size={17}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  )
}
