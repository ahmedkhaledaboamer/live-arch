import Reveal from '../ui/Reveal'
import BlockTitle from './BlockTitle'

/** Short lists: application areas (tags), facts, or titled points. */
export default function ListBlock({ block }) {
  const short = block.items.every((i) => !i.title && i.text.length < 40)

  if (short) {
    return (
      <div className="container-site">
        <BlockTitle eyebrow={block.eyebrow} title={block.title} className="mb-10" />
        <Reveal as="ul" className="flex flex-wrap gap-3">
          {block.items.map((item, i) => (
            <li key={i} className="border border-gold/50 px-5 py-2.5 text-[13px] uppercase tracking-[0.14em] text-ink">
              {item.text}
            </li>
          ))}
        </Reveal>
      </div>
    )
  }

  return (
    <div className="container-site">
      <BlockTitle eyebrow={block.eyebrow} title={block.title} className="mb-12" />
      <ul className={`grid gap-x-12 gap-y-8 ${block.items.length > 1 ? 'md:grid-cols-2' : ''}`}>
        {block.items.map((item, i) => (
          <Reveal as="li" key={i} delay={(i % 2) * 80} className="border-l-2 border-gold pl-6">
            {item.title && <h3 className="mb-2 font-serif text-xl text-ink">{item.title}</h3>}
            <p className="text-[15px] leading-[1.85] text-stone-dark">{item.text}</p>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
