import { ArrowUpRight } from 'lucide-react'
import ImageZoom from './ImageZoom'

/** A service tile in the bento grid. `featured` makes it the large "Signature" tile. */
export default function ServiceCard({ service, featured = false }) {
  return (
    <ImageZoom
      href={service.href}
      src={service.image?.src}
      alt={service.image?.alt || `${service.title} by Live Arch`}
      zoom="group-hover:scale-[1.05] group-focus-visible:scale-[1.05]"
      className="focus-ring flex h-full flex-col justify-end rounded-sharp bg-ink-3"
      imgClassName="absolute inset-0 h-full"
    >
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/5" />
      <div className="relative flex items-end justify-between gap-4 p-6 lg:p-7">
        <div className="min-w-0">
          {featured && (
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">Signature</p>
          )}
          <h3
            className={`font-serif font-normal leading-tight text-bone ${
              featured ? 'text-4xl lg:text-5xl' : 'text-[26px]'
            }`}
          >
            {service.title}
          </h3>
          <p className={`mt-2 text-[13px] leading-relaxed text-bone/70 ${featured ? 'max-w-sm lg:text-[15px]' : ''}`}>
            {service.description}
          </p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold transition-colors duration-200 group-hover:bg-gold group-hover:text-ink">
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </span>
      </div>
    </ImageZoom>
  )
}
