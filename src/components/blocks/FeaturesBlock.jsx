import Reveal from '../ui/Reveal'
import BlockTitle from './BlockTitle'

/** Numbered points (scope of work, benefits, process steps). */
export default function FeaturesBlock({ block }) {
  const cols = block.items.length % 3 === 0 || block.items.length > 4 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
  return (
    <div className="container-site">
      <BlockTitle eyebrow={block.eyebrow} title={block.title} className="mb-12" />
      <ol className={`grid gap-px bg-ink/10 sm:grid-cols-2 ${cols}`}>
        {block.items.map((item, i) => (
          <Reveal as="li" key={`${item.title}-${i}`} delay={(i % 3) * 80} className="bg-bone p-8 lg:p-10">
            <span className="font-serif text-[44px] font-light leading-none text-gold">{String(i + 1).padStart(2, '0')}</span>
            {item.title && <h3 className="mt-6 font-serif text-2xl font-normal leading-snug text-ink">{item.title}</h3>}
            {item.text.map((t, j) => (
              <p key={j} className="mt-4 text-[14px] leading-[1.8] text-stone-dark">
                {t}
              </p>
            ))}
            {item.list?.length > 0 && (
              <ul className="mt-4 space-y-2">
                {item.list.map((li, j) => (
                  <li key={j} className="flex gap-3 text-[14px] leading-relaxed text-stone-dark">
                    <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-gold" />
                    {li}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </ol>
    </div>
  )
}
