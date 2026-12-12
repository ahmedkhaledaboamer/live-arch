import { Quote } from 'lucide-react'
import Reveal from '../ui/Reveal'
import StarRating from '../ui/StarRating'
import BlockTitle from './BlockTitle'

export default function QuotesBlock({ block }) {
  return (
    <div className="container-site">
      <BlockTitle eyebrow="Client Stories" title={block.title ?? 'What Our Clients Say'} className="mb-12" />
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {block.items.map((item, i) => (
          <Reveal as="li" key={item.name} delay={(i % 3) * 80} className="flex flex-col border border-ink/10 bg-bone p-8">
            <Quote className="h-7 w-7 text-gold" aria-hidden />
            <blockquote className="mt-6 flex-1 font-serif text-xl font-light leading-relaxed text-ink">“{item.quote}”</blockquote>
            <div className="mt-8 flex items-center justify-between border-t border-ink/10 pt-5">
              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-ink">{item.name}</p>
              <StarRating />
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
