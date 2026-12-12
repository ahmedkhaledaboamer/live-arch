/** Section heading used by content blocks: optional eyebrow, serif title, gold rule. */
export default function BlockTitle({ eyebrow, title, dark = false, center = false, as: Tag = 'h2', className = '' }) {
  if (!title && !eyebrow) return null
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && (
        <p
          className={`mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-eyebrow ${center ? 'justify-center' : ''} ${
            dark ? 'text-gold' : 'text-stone-dark'
          }`}
        >
          <span aria-hidden className="h-px w-8 bg-gold" />
          {eyebrow}
        </p>
      )}
      {title && (
        <Tag className={`font-serif text-[32px] font-light leading-[1.1] sm:text-[42px] ${dark ? 'text-bone' : 'text-ink'}`}>{title}</Tag>
      )}
      <span aria-hidden className={`mt-6 block h-px w-16 bg-gold ${center ? 'mx-auto' : ''}`} />
    </div>
  )
}
