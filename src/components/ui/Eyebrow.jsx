/** Small uppercase, widely spaced label shown above headings. */
export default function Eyebrow({ children, tone = 'gold', line = true, className = '' }) {
  const color = tone === 'gold' ? 'text-gold' : 'text-stone-dark'
  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-eyebrow ${color} ${className}`}
    >
      {line && <span aria-hidden className="h-px w-8 bg-gold" />}
      {children}
    </p>
  )
}
