import { techBand } from '../data/site'

export default function TechBand() {
  const row = [...techBand, ...techBand]

  return (
    <div className="relative border-y border-line bg-surface/50 py-5">
      <div className="mask-fade-x group overflow-hidden">
        <div className="marquee-track animate-marquee items-center gap-10 pr-10">
          {row.map((item, index) => (
            <span key={`${item}-${index}`} className="flex shrink-0 items-center gap-10">
              <span className="whitespace-nowrap font-mono text-[12px] uppercase tracking-wider text-muted transition-colors duration-300 hover:text-accent">
                {item}
              </span>
              <span className="h-1 w-1 shrink-0 rotate-45 bg-accent/60" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
