import { motion, useReducedMotion } from 'framer-motion'

const variants = {
  up: { y: 28, opacity: 0 },
  down: { y: -24, opacity: 0 },
  left: { x: 36, opacity: 0 },
  right: { x: -36, opacity: 0 },
  fade: { opacity: 0 },
  scale: { scale: 0.95, opacity: 0 },
}

export default function Reveal({
  children,
  from = 'up',
  delay = 0,
  duration = 0.7,
  className = '',
  once = true,
  amount = 0.25,
  as = 'div',
}) {
  const calm = useReducedMotion()
  const MotionTag = motion[as] ?? motion.div
  if (calm) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }
  return (
    <MotionTag
      className={className}
      initial={variants[from] ?? variants.up}
      whileInView={{ x: 0, y: 0, scale: 1, opacity: 1 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}

/** Staggers direct children on view. Pair with <RevealItem>. */
export function RevealGroup({ children, className = '', stagger = 0.08, delay = 0, amount = 0.2 }) {
  const calm = useReducedMotion()
  if (calm) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  )
}

export const revealItem = {
  hidden: { y: 26, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export function RevealItem({ children, className = '', as = 'div' }) {
  const calm = useReducedMotion()
  const MotionTag = motion[as] ?? motion.div
  if (calm) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }
  return (
    <MotionTag className={className} variants={revealItem}>
      {children}
    </MotionTag>
  )
}
