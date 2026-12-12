import { useEffect, useRef } from 'react'
import useScrollProgress from '../../hooks/useScrollProgress'
import { initSmoothScroll } from '../../lib/smoothScroll'

/** Starts smooth scrolling and draws a thin gold reading-progress line along the top edge. */
export default function SmoothScroll() {
  const bar = useRef(null)

  useEffect(() => initSmoothScroll(), [])

  useScrollProgress((p) => {
    if (bar.current) bar.current.style.transform = `scaleX(${p})`
  })

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[2px]">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-gradient-to-r from-gold-deep via-gold to-[#e8d3a3]" />
    </div>
  )
}
