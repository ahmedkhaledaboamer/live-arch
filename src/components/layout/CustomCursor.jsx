import { useEffect, useRef, useState } from 'react'
import { hasFinePointer, prefersReducedMotion } from '../../lib/motion'

const INTERACTIVE = 'a, button, select, label, [role="tab"], [data-cursor="hover"]'

/**
 * A gold ring that trails the mouse and grows over links and buttons.
 * Only on devices with a mouse, and not when reduced motion is requested.
 * The normal cursor stays visible, so text fields and accessibility are unaffected.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const outer = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    setEnabled(hasFinePointer() && !prefersReducedMotion())
  }, [])

  useEffect(() => {
    if (!enabled) return
    const el = outer.current
    const inner = ring.current
    let x = -100
    let y = -100
    let targetX = x
    let targetY = y
    let frame = 0

    const render = () => {
      x += (targetX - x) * 0.2
      y += (targetY - y) * 0.2
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.1 ? requestAnimationFrame(render) : 0
    }

    const onMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      if (inner.dataset.visible !== 'true') {
        // Appear where the mouse is instead of flying in from the corner.
        x = targetX
        y = targetY
        inner.dataset.visible = 'true'
      }
      inner.dataset.hover = String(Boolean(event.target.closest?.(INTERACTIVE)))
      if (!frame) frame = requestAnimationFrame(render)
    }
    const onDown = () => (inner.dataset.down = 'true')
    const onUp = () => (inner.dataset.down = 'false')
    const onLeave = (event) => {
      if (!event.relatedTarget) inner.dataset.visible = 'false'
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseout', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseout', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={outer}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] will-change-transform"
    >
      <div
        ref={ring}
        data-visible="false"
        className="-ml-[18px] -mt-[18px] h-9 w-9 rounded-full border border-gold/80 opacity-0 transition-[transform,opacity,background-color,border-color] duration-200 ease-lux data-[visible=true]:opacity-100 data-[hover=true]:scale-[1.7] data-[hover=true]:border-gold data-[hover=true]:bg-gold/10 data-[down=true]:scale-75"
      />
    </div>
  )
}
