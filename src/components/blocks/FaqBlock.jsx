import { Plus } from 'lucide-react'
import Reveal from '../ui/Reveal'
import BlockTitle from './BlockTitle'

/** Questions and answers, as native <details> so they work without JavaScript. */
export default function FaqBlock({ block }) {
  return (
    <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <BlockTitle eyebrow="FAQ" title={block.title ?? 'Frequently Asked Questions'} />
      <Reveal className="border-t border-ink/15">
        {block.items.map((item, i) => (
          <details key={i} className="group border-b border-ink/15">
            <summary className="focus-ring flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
              <span className="font-serif text-xl leading-snug text-ink sm:text-2xl">{item.q}</span>
              <Plus aria-hidden className="h-5 w-5 shrink-0 text-gold transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="max-w-2xl pb-7 text-[15px] leading-[1.85] text-stone-dark">{item.a}</p>
          </details>
        ))}
      </Reveal>
    </div>
  )
}
