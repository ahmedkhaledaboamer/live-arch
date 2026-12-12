/** Placeholder body while a page's content chunk downloads (client-side navigation only). */
export default function PageLoading() {
  return (
    <div aria-busy="true" aria-live="polite" className="bg-bone py-32">
      <div className="container-site space-y-5">
        <span className="sr-only">Loading…</span>
        {[80, 95, 70, 88].map((w) => (
          <div key={w} className="h-4 animate-pulse bg-ink/10" style={{ width: `${w}%` }} />
        ))}
      </div>
    </div>
  )
}
