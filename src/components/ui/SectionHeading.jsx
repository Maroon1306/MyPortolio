import Reveal from './Reveal'

export default function SectionHeading({ num, label, title, lead, align = 'left', className = '' }) {
  const centered = align === 'center'
  return (
    <header className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      <Reveal from="fade">
        <div className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
          {num && <span className="font-mono text-[11px] text-accent">{num}</span>}
          <span className="eyebrow">{label}</span>
          <span className="h-px w-10 bg-line sm:w-16" aria-hidden="true" />
        </div>
      </Reveal>

      <Reveal delay={0.06}>
        <h2 className="mt-5 text-balance font-display text-[clamp(1.7rem,7.6vw,3.6rem)] font-semibold leading-[1.05] tracking-tightest">
          {title}
        </h2>
      </Reveal>

      {lead && (
        <Reveal delay={0.12}>
          <p className={`mt-5 text-pretty text-[0.95rem] leading-relaxed text-muted sm:text-lg ${centered ? 'mx-auto' : ''}`}>
            {lead}
          </p>
        </Reveal>
      )}
    </header>
  )
}
