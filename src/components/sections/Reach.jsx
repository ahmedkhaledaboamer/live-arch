import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { destinations, reachHeading } from '../../data/locations'
import useScrollProgress from '../../hooks/useScrollProgress'
import { hasFinePointer, prefersReducedMotion } from '../../lib/motion'
import DottedMap from '../ui/DottedMap'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import SmartLink from '../ui/SmartLink'

const SPOT_DEFAULT = { x: '18%', y: '85%' }

/**
 * Regional reach: dotted map whose routes draw in as you scroll,
 * with mouse parallax, a following glow, and hover-to-highlight routes.
 */
export default function Reach() {
  const sectionRef = useRef(null)
  const mapRef = useRef(null)
  const parallaxRef = useRef(null)
  const lineRef = useRef(null)
  const knobRef = useRef(null)
  const [activeId, setActiveId] = useState(null)
  const [motion, setMotion] = useState({ reduced: false, pointer: false })

  useEffect(() => {
    setMotion({ reduced: prefersReducedMotion(), pointer: hasFinePointer() })
  }, [])

  // Scroll: draw the routes and fill the progress line.
  useScrollProgress((p) => {
    const value = motion.reduced ? 1 : p
    mapRef.current?.setProgress(value)
    if (lineRef.current) lineRef.current.style.transform = `scaleX(${value})`
    if (knobRef.current) knobRef.current.style.left = `${value * 100}%`
  }, sectionRef)

  // Mouse: glow follows the pointer; the map drifts slightly the other way.
  const onMouseMove = (event) => {
    if (!motion.pointer) return
    const section = sectionRef.current
    const rect = section.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    section.style.setProperty('--spot-x', `${x}px`)
    section.style.setProperty('--spot-y', `${y}px`)
    if (!motion.reduced && parallaxRef.current) {
      const dx = (x / rect.width - 0.5) * -24
      const dy = (y / rect.height - 0.5) * -16
      parallaxRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`
    }
  }

  const onMouseLeave = () => {
    const section = sectionRef.current
    section.style.setProperty('--spot-x', SPOT_DEFAULT.x)
    section.style.setProperty('--spot-y', SPOT_DEFAULT.y)
    if (parallaxRef.current) parallaxRef.current.style.transform = 'translate3d(0, 0, 0)'
    setActiveId(null)
  }

  return (
    <section
      ref={sectionRef}
      id="reach"
      aria-label="Regional reach"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ '--spot-x': SPOT_DEFAULT.x, '--spot-y': SPOT_DEFAULT.y }}
      className="section-y relative overflow-hidden bg-ink text-bone"
    >
      {/* Soft gold glow that follows the mouse */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(520px_circle_at_var(--spot-x)_var(--spot-y),rgba(200,169,106,0.13),transparent_65%)]"
      />

      <div className="container-site relative grid items-center gap-14 lg:grid-cols-[5fr_7fr] lg:gap-10">
        <Reveal>
          <SectionHeading
            on="dark"
            size="md"
            eyebrow={reachHeading.eyebrow}
            title={reachHeading.title}
            intro={reachHeading.intro}
          />

          {/* Scroll progress line */}
          <div aria-hidden className="relative mt-10 h-px w-full max-w-md bg-white/15">
            <span ref={lineRef} className="absolute inset-0 origin-left scale-x-0 bg-gold" />
            <span
              ref={knobRef}
              className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_12px_3px_rgba(200,169,106,0.6)]"
              style={{ left: 0 }}
            />
          </div>

          {/* Cities — hovering or focusing one highlights its route */}
          <ul className="mt-10 grid max-w-md grid-cols-2 gap-x-6 gap-y-3">
            {destinations.map((d) => (
              <li
                key={d.id}
                tabIndex={0}
                data-cursor="hover"
                onMouseEnter={() => setActiveId(d.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(d.id)}
                onBlur={() => setActiveId(null)}
                className={`focus-ring flex cursor-default items-center gap-3 text-[14px] transition-colors duration-200 ${
                  activeId === d.id ? 'text-gold' : 'text-bone/70'
                }`}
              >
                <span
                  aria-hidden
                  className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                    activeId === d.id ? 'bg-gold' : 'bg-bone/30'
                  }`}
                />
                {d.name}
                <span className="text-[11px] uppercase tracking-[0.2em] text-bone/40">{d.country}</span>
              </li>
            ))}
          </ul>

          <SmartLink
            href={reachHeading.cta.href}
            className="focus-ring group mt-12 inline-flex items-center gap-3 rounded-full border border-bone/25 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-bone transition-colors duration-150 hover:border-gold hover:text-gold"
          >
            {reachHeading.cta.label}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </SmartLink>
        </Reveal>

        <div className="relative lg:-mr-8">
          <div ref={parallaxRef} className="transition-transform duration-700 ease-lux will-change-transform">
            <DottedMap
              ref={mapRef}
              activeId={activeId}
              onActiveChange={setActiveId}
              pulses={!motion.reduced}
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
