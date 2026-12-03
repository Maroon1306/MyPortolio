import { ArrowUpRight, Download, Mail, MapPin, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { profile, sections, socials } from '../data/site'

export default function Footer() {
  const { lang, t } = useApp()
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-line pt-20">
      <div className="shell">
        {/* Call to action */}
        <div className="flex flex-col gap-8 pb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">{t.footer.tagline}</p>
            <a
              href={`mailto:${profile.email}`}
              className="group mt-4 flex max-w-full flex-wrap items-center gap-3 font-display text-[clamp(1.3rem,5.4vw,3.5rem)] font-semibold leading-none tracking-tightest"
            >
              <span className="break-all transition-colors duration-300 group-hover:text-accent">
                {profile.email}
              </span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink sm:h-12 sm:w-12">
                <ArrowUpRight size={20} strokeWidth={2} />
              </span>
            </a>
          </div>

          <a href={profile.cv[lang]} download className="btn-outline group shrink-0">
            <Download size={16} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-y-0.5" />
            {t.hero.ctaCv}
          </a>
        </div>

        <div className="hair" />

        {/* Columns */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-line font-display text-[0.8rem] font-bold">
                {profile.initials}
              </span>
              <span className="font-display text-lg font-semibold">{profile.fullName}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{t.footer.built}</p>
          </div>

          <nav>
            <p className="eyebrow">{t.footer.nav}</p>
            <ul className="mt-4 space-y-2.5">
              {sections.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group flex items-baseline gap-2 text-sm text-muted transition-colors hover:text-accent"
                  >
                    <span className="font-mono text-[10px] text-muted/60">{item.num}</span>
                    <span className="link-underline">{item[lang]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow">{t.footer.contact}</p>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>
                <a href={`mailto:${profile.email}`} className="flex items-center gap-2.5 transition-colors hover:text-accent">
                  <Mail size={14} strokeWidth={1.75} className="text-accent" />
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={`tel:${profile.phoneRaw}`} className="flex items-center gap-2.5 transition-colors hover:text-accent">
                  <Phone size={14} strokeWidth={1.75} className="text-accent" />
                  {profile.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin size={14} strokeWidth={1.75} className="text-accent" />
                {profile.location}
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow">{t.footer.elsewhere}</p>
            <ul className="mt-4 space-y-2.5">
              {socials.map(({ id, label, icon: Icon, href }) => (
                <li key={id}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-accent"
                  >
                    <Icon size={14} strokeWidth={1.75} className="text-accent" />
                    <span className="link-underline">{label}</span>
                    <ArrowUpRight
                      size={13}
                      strokeWidth={2}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hair" />

        <div className="flex flex-col items-center justify-between gap-3 py-7 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
            {year} — {profile.fullName}. {t.footer.rights}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
            Toliara · {profile.location.split(', ')[1]}
          </p>
        </div>
      </div>

      {/* Oversized watermark */}
      <motion.p
        aria-hidden="true"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="stroke-text pointer-events-none w-full select-none overflow-hidden whitespace-nowrap text-center font-display text-[17vw] font-bold leading-[0.78] tracking-tightest"
      >
        {profile.lastName.toUpperCase()}
      </motion.p>
    </footer>
  )
}
