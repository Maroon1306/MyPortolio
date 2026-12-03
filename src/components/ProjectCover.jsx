import { motion } from 'framer-motion'

/**
 * Generated cover art. No screenshots: each project gets a deterministic
 * composition built from its index so the grid reads as one designed system.
 */
const patterns = [
  {
    id: 'lines',
    style: {
      backgroundImage:
        'repeating-linear-gradient(135deg, rgb(var(--c-fg) / 0.085) 0px, rgb(var(--c-fg) / 0.085) 1px, transparent 1px, transparent 11px)',
    },
  },
  {
    id: 'dots',
    style: {
      backgroundImage: 'radial-gradient(rgb(var(--c-fg) / 0.14) 1px, transparent 1px)',
      backgroundSize: '14px 14px',
    },
  },
  {
    id: 'grid',
    style: {
      backgroundImage:
        'linear-gradient(to right, rgb(var(--c-fg) / 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--c-fg) / 0.09) 1px, transparent 1px)',
      backgroundSize: '26px 26px',
    },
  },
  {
    id: 'arcs',
    style: {
      backgroundImage:
        'repeating-radial-gradient(circle at 78% 18%, transparent 0 22px, rgb(var(--c-fg) / 0.1) 22px 23px)',
    },
  },
]

export default function ProjectCover({ index, name, icon: Icon, tall = false }) {
  const pattern = patterns[index % patterns.length]
  const initials = name
    .split(/[\s-]+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  return (
    <div
      className={`relative overflow-hidden bg-elevated ${tall ? 'aspect-[16/10]' : 'aspect-[16/11]'}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0" style={pattern.style} />
      <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-transparent" />

      {/* Drifting accent blob */}
      <motion.span
        className="absolute -bottom-16 -right-10 h-44 w-44 rounded-full bg-accent/25 blur-3xl"
        animate={{ x: [0, 18, 0], y: [0, -14, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Oversized initials */}
      <span className="stroke-text absolute -bottom-3 left-4 select-none font-display text-[5.5rem] font-bold leading-none tracking-tightest sm:text-[7rem]">
        {initials}
      </span>

      {Icon && (
        <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-xl border border-line bg-bg/70 text-accent backdrop-blur">
          <Icon size={19} strokeWidth={1.75} />
        </span>
      )}

      <span className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-label text-muted">
        {String(index + 1).padStart(2, '0')}
      </span>

      <span className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface to-transparent" />
    </div>
  )
}
