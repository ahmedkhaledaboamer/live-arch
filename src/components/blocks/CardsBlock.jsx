import { ArrowUpRight } from 'lucide-react'
import Img from '../ui/Img'
import Reveal from '../ui/Reveal'
import SmartLink from '../ui/SmartLink'
import BlockTitle from './BlockTitle'
import { WhatsAppIcon } from '../layout/FloatingWhatsApp'

const grids = {
  link: 'sm:grid-cols-2 lg:grid-cols-3',
  feature: 'md:grid-cols-2 lg:grid-cols-3',
  product: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
  swatch: 'grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8',
}

function LinkCard({ item }) {
  return (
    <SmartLink href={item.link?.href} className="focus-ring group relative block aspect-[4/5] overflow-hidden bg-ink">
      <Img
        src={item.image?.src}
        alt={item.image?.alt}
        className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 ease-lux group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7">
        <div>
          <h3 className="font-serif text-[28px] font-light leading-tight text-bone">{item.title}</h3>
          {item.subtitle && <p className="mt-2 text-[13px] text-bone/70">{item.subtitle}</p>}
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold transition-colors duration-200 group-hover:bg-gold group-hover:text-ink">
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </span>
      </div>
    </SmartLink>
  )
}

function FeatureCard({ item }) {
  const inner = (
    <>
      {item.image?.src && (
        <div className="overflow-hidden">
          <Img
            src={item.image.src}
            alt={item.image.alt}
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-lux group-hover:scale-[1.05]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-serif text-2xl font-normal leading-snug text-ink">{item.title}</h3>
        {item.subtitle && <p className="mt-1 text-[12px] uppercase tracking-[0.2em] text-gold-deep">{item.subtitle}</p>}
        <span aria-hidden className="mt-4 block h-px w-10 bg-gold" />
        {item.text.map((t, i) => (
          <p key={i} className="mt-4 text-[14px] leading-[1.8] text-stone-dark">
            {t}
          </p>
        ))}
        {item.link && (
          <span className="mt-auto pt-6 text-[12px] font-semibold uppercase tracking-button text-gold-deep">{item.link.label} →</span>
        )}
      </div>
    </>
  )
  const cls = 'group flex h-full flex-col border border-ink/10 bg-bone transition-shadow duration-300 hover:shadow-[0_24px_60px_-30px_rgba(14,14,14,0.35)]'
  return item.link ? (
    <SmartLink href={item.link.href} className={`focus-ring ${cls}`}>
      {inner}
    </SmartLink>
  ) : (
    <div className={cls}>{inner}</div>
  )
}

function ProductCard({ item }) {
  return (
    <div className="group flex h-full flex-col border border-ink/10 bg-white">
      <div className="flex aspect-square items-center justify-center overflow-hidden p-6">
        <Img
          src={item.image?.src}
          alt={item.image?.alt}
          className="max-h-full w-auto object-contain transition-transform duration-500 ease-lux group-hover:scale-[1.06]"
        />
      </div>
      <div className="flex flex-1 flex-col border-t border-ink/10 p-5">
        <h3 className="text-[14px] font-medium leading-snug text-ink">{item.title}</h3>
        {item.subtitle && <p className="mt-1 text-[12px] text-stone-dark">{item.subtitle}</p>}
        {item.text.map((t, i) => (
          <p key={i} className="mt-2 text-[13px] leading-relaxed text-stone-dark">
            {t}
          </p>
        ))}
        {item.link && (
          <SmartLink
            href={item.link.href}
            className="focus-ring mt-auto inline-flex items-center gap-2 pt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-deep transition-colors hover:text-ink"
          >
            {item.link.external && <WhatsAppIcon className="h-3.5 w-3.5" />}
            {item.link.label}
          </SmartLink>
        )}
      </div>
    </div>
  )
}

function SwatchCard({ item }) {
  return (
    <figure>
      <Img src={item.image?.src} alt={item.image?.alt} className="aspect-square w-full rounded-full border border-ink/10 object-cover" />
      <figcaption className="mt-3 text-center">
        <span className="block text-[13px] text-ink">{item.title}</span>
        {item.subtitle && <span className="block text-[11px] uppercase tracking-[0.16em] text-stone-dark">{item.subtitle}</span>}
      </figcaption>
    </figure>
  )
}

const cards = { link: LinkCard, feature: FeatureCard, product: ProductCard, swatch: SwatchCard }

export default function CardsBlock({ block }) {
  const variant = cards[block.variant] ? block.variant : 'feature'
  const Card = cards[variant]
  return (
    <div className="container-site">
      <BlockTitle eyebrow={block.eyebrow} title={block.title} className="mb-12" />
      <ul className={`grid gap-5 ${grids[variant]}`}>
        {block.items.map((item, i) => (
          <Reveal as="li" key={`${item.title}-${i}`} delay={(i % 4) * 70}>
            <Card item={item} />
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
