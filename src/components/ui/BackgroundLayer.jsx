// Fine paper grain, generated once as an SVG data URI.
export const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

// Faint architectural grid, faded towards the edges.
const grid = {
  backgroundImage:
    'linear-gradient(to right, rgba(14,14,14,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,14,14,0.045) 1px, transparent 1px)',
  backgroundSize: '88px 88px',
  maskImage: 'radial-gradient(ellipse 70% 65% at 50% 45%, #000 30%, transparent 100%)',
  WebkitMaskImage: 'radial-gradient(ellipse 70% 65% at 50% 45%, #000 30%, transparent 100%)',
}

/**
 * Decorative layer behind a light section: grain, grid, a large gold arch outline and a soft glow.
 * The section needs `relative overflow-hidden`; its content needs `relative`.
 * `arch`: which side the arch sits on ('left' | 'right' | 'none').
 */
export default function BackgroundLayer({ arch = 'right' }) {
  const side = arch === 'left' ? '-left-[12%]' : '-right-[12%]'
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={grid} />

      {arch !== 'none' && (
        <>
          <div
            className={`absolute top-[8%] h-[120%] w-[46vw] max-w-[720px] ${side} bg-[radial-gradient(closest-side,rgba(200,169,106,0.14),transparent)]`}
          />
          <svg
            viewBox="0 0 400 600"
            preserveAspectRatio="xMidYMin meet"
            className={`absolute top-[6%] h-[115%] w-[38vw] max-w-[620px] ${side}`}
          >
            <path d="M20 600 V200 A180 180 0 0 1 380 200 V600" fill="none" stroke="#c8a96a" strokeOpacity="0.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <path d="M50 600 V205 A150 150 0 0 1 350 205 V600" fill="none" stroke="#c8a96a" strokeOpacity="0.28" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
        </>
      )}

      <div className="absolute inset-0 opacity-[0.07] mix-blend-multiply" style={{ backgroundImage: grain }} />
    </div>
  )
}
