import { forwardRef, useImperativeHandle, useRef } from 'react'
import { destinations, hub } from '../../data/locations'
import { VIEW, arcPath, dotsPath, landDots, project } from '../../lib/geo'

// Worked out once when the module loads; the map itself never changes.
const DOTS = dotsPath(landDots())
const HUB = project(hub.coords)
const ROUTES = destinations.map((d) => {
  const point = project(d.coords)
  return { ...d, point, path: arcPath(HUB, point, 0.32) }
})

const GOLD = '#c8a96a'
const clamp01 = (n) => Math.min(1, Math.max(0, n))

/**
 * Dotted region map with arcs from the hub to each destination.
 * The parent drives the arcs with `ref.current.setProgress(0..1)` (scroll),
 * and highlights a route with `activeId` / `onActiveChange` (mouse).
 */
const DottedMap = forwardRef(function DottedMap(
  { activeId = null, onActiveChange = () => {}, pulses = true, className = '' },
  ref,
) {
  const arcs = useRef([])
  const markers = useRef([])
  const travellers = useRef([])

  useImperativeHandle(
    ref,
    () => ({
      setProgress(p) {
        ROUTES.forEach((_, i) => {
          // Each arc starts a little after the previous one.
          const local = clamp01((p - i * 0.07) / 0.5)
          if (arcs.current[i]) arcs.current[i].style.strokeDashoffset = String(1 - local)
          if (markers.current[i]) markers.current[i].style.opacity = String(0.25 + 0.75 * local)
          if (travellers.current[i]) travellers.current[i].style.opacity = local >= 1 ? '1' : '0'
        })
      },
    }),
    [],
  )

  const dimmed = (id) => activeId !== null && activeId !== id

  return (
    <svg
      viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
      className={className}
      role="img"
      aria-label={`Map of routes from ${hub.name} to ${destinations.map((d) => d.name).join(', ')}`}
    >
      <defs>
        <radialGradient id="reach-fade" cx="58%" cy="42%" r="62%">
          <stop offset="0.5" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id="reach-mask">
          <rect width={VIEW.width} height={VIEW.height} fill="url(#reach-fade)" />
        </mask>
        <filter id="reach-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Land as a dot grid, fading out towards the edges */}
      <path d={DOTS} fill="rgba(245, 241, 234, 0.16)" mask="url(#reach-mask)" />

      {/* Routes */}
      <g fill="none" strokeLinecap="round">
        {ROUTES.map((r, i) => (
          <path
            key={r.id}
            ref={(el) => (arcs.current[i] = el)}
            d={r.path}
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
            stroke={GOLD}
            strokeWidth={activeId === r.id ? 3 : 1.8}
            filter={activeId === r.id ? 'url(#reach-glow)' : undefined}
            className={`transition-[opacity,stroke-width] duration-300 ${dimmed(r.id) ? 'opacity-25' : 'opacity-90'}`}
          />
        ))}
      </g>

      {/* Light travelling along each finished route */}
      {pulses &&
        ROUTES.map((r, i) => (
          <circle
            key={r.id}
            ref={(el) => (travellers.current[i] = el)}
            r="4.5"
            fill={GOLD}
            filter="url(#reach-glow)"
            style={{ opacity: 0 }}
            className="transition-opacity duration-500"
          >
            <animateMotion
              dur="2.6s"
              begin={`${i * 0.35}s`}
              repeatCount="indefinite"
              path={r.path}
              calcMode="spline"
              keyTimes="0;1"
              keyPoints="0;1"
              keySplines="0.45 0 0.2 1"
            />
          </circle>
        ))}

      {/* Destinations */}
      {ROUTES.map((r, i) => {
        const [x, y] = r.point
        const active = activeId === r.id
        return (
          <g
            key={r.id}
            ref={(el) => (markers.current[i] = el)}
            data-cursor="hover"
            onMouseEnter={() => onActiveChange(r.id)}
            onMouseLeave={() => onActiveChange(null)}
            className={`cursor-pointer transition-opacity duration-300 ${dimmed(r.id) ? '!opacity-40' : ''}`}
            style={{ opacity: 0.25 }}
          >
            <circle cx={x} cy={y} r="24" fill="transparent" />
            <circle
              cx={x}
              cy={y}
              r={active ? 8 : 6}
              fill={active ? GOLD : '#0e0e0e'}
              stroke={active ? GOLD : 'rgba(245, 241, 234, 0.7)'}
              strokeWidth="2"
              className="transition-all duration-200"
            />
            <text
              x={x + r.label.dx}
              y={y + r.label.dy}
              textAnchor={r.label.anchor}
              className={`font-sans text-[30px] transition-colors duration-200 sm:text-[22px] lg:text-[19px] ${
                active ? 'fill-gold font-semibold' : 'fill-bone/70'
              }`}
            >
              {r.name}
            </text>
          </g>
        )
      })}

      {/* Hub */}
      <g>
        {pulses && (
          <circle cx={HUB[0]} cy={HUB[1]} r="10" fill="none" stroke={GOLD} strokeWidth="1.5">
            <animate attributeName="r" from="10" to="34" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="opacity" from="0.7" to="0" dur="2.4s" repeatCount="indefinite" />
          </circle>
        )}
        <circle cx={HUB[0]} cy={HUB[1]} r="11" fill="none" stroke={GOLD} strokeWidth="2.5" />
        <circle cx={HUB[0]} cy={HUB[1]} r="5" fill={GOLD} filter="url(#reach-glow)" />
        <text
          x={HUB[0] + hub.label.dx}
          y={HUB[1] + hub.label.dy}
          textAnchor={hub.label.anchor}
          className="fill-bone font-sans text-[34px] font-semibold sm:text-[26px] lg:text-[22px]"
        >
          {hub.name}
        </text>
      </g>
    </svg>
  )
})

export default DottedMap
