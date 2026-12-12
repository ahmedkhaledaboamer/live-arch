import { useEffect, useRef } from 'react'

/**
 * Calls `onProgress(p)` (0 → 1) on scroll, at most once per frame, without re-rendering.
 * - No `targetRef`: progress through the whole page.
 * - With `targetRef`: 0 when the element's top enters the bottom of the viewport,
 *   1 when its centre reaches the middle of the viewport.
 */
export default function useScrollProgress(onProgress, targetRef) {
  const callback = useRef(onProgress)
  callback.current = onProgress

  useEffect(() => {
    let frame = 0

    const measure = () => {
      frame = 0
      const vh = window.innerHeight
      let p
      if (targetRef) {
        const el = targetRef.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const start = vh // element top at the viewport bottom
        const end = vh / 2 - rect.height / 2 // element centre at the viewport centre
        p = (start - rect.top) / (start - end)
      } else {
        const max = document.documentElement.scrollHeight - vh
        p = max > 0 ? window.scrollY / max : 0
      }
      callback.current(Math.min(1, Math.max(0, p)))
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [targetRef])
}
