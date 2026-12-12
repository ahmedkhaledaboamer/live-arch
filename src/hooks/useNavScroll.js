import { useEffect, useState } from 'react'

/**
 * Navbar scroll state: `scrolled` past the top, and `hidden` while scrolling down
 * (shown again as soon as the visitor scrolls up).
 */
export default function useNavScroll({ threshold = 40, hideAfter = 480 } = {}) {
  const [state, setState] = useState({ scrolled: false, hidden: false })

  useEffect(() => {
    let last = window.scrollY
    let frame = 0
    const update = () => {
      const y = window.scrollY
      const delta = y - last
      setState((s) => {
        const scrolled = y > threshold
        let hidden = s.hidden
        if (y < hideAfter) hidden = false
        else if (delta > 6) hidden = true
        else if (delta < -6) hidden = false
        return scrolled === s.scrolled && hidden === s.hidden ? s : { scrolled, hidden }
      })
      if (Math.abs(delta) > 6) last = y
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [threshold, hideAfter])

  return state
}
