import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToTarget } from '../../lib/smoothScroll'

/** Starts each new page at the top, or at the #section its address names. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        scrollToTarget(el)
        return
      }
    }
    scrollToTarget(0, { immediate: true })
  }, [pathname, hash])
  return null
}
