import { useEffect, useRef, useState } from 'react'

/**
 * A two-part custom cursor: a solid dot that tracks the pointer exactly and a
 * ring that trails behind and grows over interactive elements.
 * Only mounts on devices with a fine pointer and no reduced-motion preference.
 */
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setEnabled(fine && !calm)
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    document.body.classList.add('no-cursor')
    let awake = false
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const trail = { ...target }
    let frame

    const onMove = (event) => {
      if (!awake) {
        awake = true
        trail.x = event.clientX
        trail.y = event.clientY
        if (dot.current) dot.current.style.opacity = '1'
        if (ring.current) ring.current.style.opacity = '1'
      }
      target.x = event.clientX
      target.y = event.clientY
      if (dot.current) {
        dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`
      }
      const interactive = event.target.closest(
        'a, button, input, textarea, select, [role="button"], [data-cursor="grow"]',
      )
      if (ring.current) ring.current.dataset.active = interactive ? 'true' : 'false'
    }

    const loop = () => {
      trail.x += (target.x - trail.x) * 0.16
      trail.y += (target.y - trail.y) * 0.16
      if (ring.current) {
        ring.current.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0)`
      }
      frame = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    frame = requestAnimationFrame(loop)

    return () => {
      document.body.classList.remove('no-cursor')
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div ref={ring} className="cursor-ring" data-active="false" style={{ opacity: 0 }} aria-hidden="true" />
      <div ref={dot} className="cursor-dot" style={{ opacity: 0 }} aria-hidden="true" />
    </>
  )
}
