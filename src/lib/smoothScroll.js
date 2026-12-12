// One shared Lenis instance: inertial, eased scrolling for wheel and trackpad.
// Touch devices keep native scrolling; reduced-motion visitors get plain scrolling.
import Lenis from 'lenis'
import { prefersReducedMotion } from './motion'

let lenis = null

export function initSmoothScroll() {
  if (lenis || prefersReducedMotion()) return () => {}
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => 1 - Math.pow(1 - t, 4), // ease-out quart: quick response, long soft landing
    wheelMultiplier: 0.9,
    autoRaf: true,
    anchors: true, // in-page #links; the navbar offset comes from html { scroll-padding-top }
  })
  return () => {
    lenis?.destroy()
    lenis = null
  }
}

/** Scroll to a position or element (smoothly when Lenis is running). */
export function scrollToTarget(target, { immediate = false, offset = 0 } = {}) {
  if (lenis) {
    lenis.scrollTo(target, { immediate, offset, duration: 1.4 })
    return
  }
  const behavior = immediate || prefersReducedMotion() ? 'auto' : 'smooth'
  if (typeof target === 'number') window.scrollTo({ top: target, behavior })
  else target?.scrollIntoView({ behavior })
}

/** Pause page scrolling while a modal (menu, lightbox) is open. */
export const lockScroll = () => lenis?.stop()
export const unlockScroll = () => lenis?.start()
