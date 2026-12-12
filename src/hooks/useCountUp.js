import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

/** Counts from 0 to `target` (ease-out) once `start` is true. */
export default function useCountUp(target, { start = true, duration = 1400 } = {}) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start) return

    if (prefersReducedMotion()) {
      setValue(target)
      return
    }

    let frame
    const startedAt = performance.now()
    const tick = (now) => {
      const progress = Math.min(1, (now - startedAt) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, start, duration])

  return value
}
