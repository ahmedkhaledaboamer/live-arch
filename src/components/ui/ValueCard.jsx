import Img from './Img'

/**
 * Mission / Vision / Why Us card: a tall photo with the text over a dark gradient.
 * On hover the photo zooms, a gold rule sweeps across the top and the copy lifts.
 * `featured` gives the card a gold frame so it reads as the key message.
 */
export default function ValueCard({ index, icon: Icon, title, body, image, featured = false }) {
  return (
    <article
      className={`group relative flex h-full min-h-[520px] flex-col justify-end overflow-hidden bg-ink text-bone lg:min-h-[600px] ${
        featured ? 'ring-1 ring-inset ring-gold/60' : ''
      }`}
    >
      {image && (
        <Img
          src={image.src}
          alt={image.alt}
          className="absolute inset-0 h-full w-full object-cover opacity-85 transition-[transform,opacity] duration-[1400ms] ease-lux group-hover:scale-[1.08] group-hover:opacity-70"
        />
      )}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-transparent" />

      {/* Gold rule that sweeps across on hover */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-700 ease-lux group-hover:scale-x-100"
      />

      {/* Large index number */}
      <span
        aria-hidden
        className="absolute right-6 top-4 font-serif text-[110px] font-light leading-none text-bone/10 transition-colors duration-700 group-hover:text-gold/25 lg:right-8 lg:text-[140px]"
      >
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="relative p-8 transition-transform duration-700 ease-lux group-hover:-translate-y-2 sm:p-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-ink/40 backdrop-blur-sm">
          <Icon className="h-5 w-5 text-gold" strokeWidth={1.4} aria-hidden />
        </span>
        <h3 className="mt-7 font-serif text-[30px] font-normal leading-tight lg:text-[34px]">{title}</h3>
        <span aria-hidden className="mt-5 block h-px w-10 bg-gold transition-[width] duration-700 ease-lux group-hover:w-20" />
        <p className="mt-5 text-[15px] leading-[1.8] text-bone/75">{body}</p>
      </div>
    </article>
  )
}
