import { useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import useScrollProgress from '../../hooks/useScrollProgress'
import { prefersReducedMotion } from '../../lib/motion'

const SIZE = 56
const STROKE = 3
const RADIUS = (SIZE - STROKE) / 2 - 1
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

/** Round back-to-top button with a ring showing how far down the page you are. */
export default function ScrollProgress() {
  const ringRef = useRef(null)
  const [percent, setPercent] = useState(0)

  useScrollProgress((p) => {
    if (ringRef.current) ringRef.current.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - p))
    const next = Math.round(p * 100)
    setPercent((current) => (current === next ? current : next))
  })

  const visible = percent > 3

  return (
    <button
      type="button"
      aria-label={`Back to top (${percent}% scrolled)`}
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })}
      className={`focus-ring group fixed bottom-[5.5rem] right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-bone shadow-[0_10px_30px_-8px_rgba(0,0,0,0.5)] transition-[opacity,transform] duration-300 ease-lux hover:scale-105 sm:bottom-[6.5rem] sm:right-8 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
        <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} fill="none" stroke="rgba(245, 241, 234, 0.18)" strokeWidth={STROKE} />
        <circle
          ref={ringRef}
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="#c8a96a"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE}
        />
      </svg>
      <span className="relative flex flex-col items-center leading-none">
        <ArrowUp className="h-3.5 w-3.5 text-gold transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden />
        <span className="mt-1 text-[11px] font-semibold tabular-nums">{percent}%</span>
      </span>
    </button>
  )
}
