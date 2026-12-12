/** Paragraphs, sub-headings and bullet lists from a prose block's `content`. */
export default function Rich({ content, dark = false }) {
  const body = dark ? 'text-bone/70' : 'text-stone-dark'
  const head = dark ? 'text-bone' : 'text-ink'
  return (
    <div className={`space-y-5 text-[15px] leading-[1.85] ${body}`}>
      {content.map((item, i) => {
        if (item.type === 'h')
          return (
            <h3 key={i} className={`pt-4 font-serif text-2xl font-normal leading-snug ${head}`}>
              {item.text}
            </h3>
          )
        if (item.type === 'ul')
          return (
            <ul key={i} className="space-y-3">
              {item.items.map((li, j) => (
                <li key={j} className="flex gap-4">
                  <span aria-hidden className="mt-[0.8em] h-px w-4 shrink-0 bg-gold" />
                  <span>
                    {li.title && <strong className={`font-semibold ${head}`}>{li.title}: </strong>}
                    {li.text}
                  </span>
                </li>
              ))}
            </ul>
          )
        return (
          <p key={i}>
            {item.title && <strong className={`mb-1 block font-semibold ${head}`}>{item.title}</strong>}
            {item.text}
          </p>
        )
      })}
    </div>
  )
}
