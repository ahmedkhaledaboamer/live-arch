import Breadcrumbs from '../ui/Breadcrumbs'
import Img from '../ui/Img'

/** Dark hero at the top of every inner page: breadcrumbs, eyebrow, title, optional lead and photo. */
export default function PageHero({ title, eyebrow, lead, image, breadcrumbs, children, compact = false }) {
  const long = title.length > 60
  return (
    <section className={`relative flex overflow-hidden bg-ink text-bone ${compact ? 'min-h-[420px]' : 'min-h-[560px] lg:min-h-[640px]'}`}>
      {image?.src && (
        <div className="absolute inset-0">
          <Img src={image.src} alt={image.alt} priority className="h-full w-full animate-kenburns object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/55 to-ink/95" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/30 to-transparent" />
        </div>
      )}
      <div className="container-site relative flex flex-col justify-end pb-14 pt-36 lg:pb-20">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-8 animate-rise" />}
        {eyebrow && (
          <p className="mb-5 animate-rise text-[11px] font-semibold uppercase tracking-[0.36em] text-gold" style={{ animationDelay: '40ms' }}>
            {eyebrow}
          </p>
        )}
        <h1
          className={`max-w-5xl animate-rise font-serif font-light leading-[1.02] tracking-[-0.01em] ${
            long ? 'text-[36px] sm:text-5xl lg:text-[60px]' : 'text-[44px] sm:text-6xl lg:text-[80px]'
          }`}
          style={{ animationDelay: '80ms' }}
        >
          {title}
        </h1>
        {lead && (
          <p className="mt-8 max-w-2xl animate-rise text-base leading-relaxed text-bone/75 sm:text-lg" style={{ animationDelay: '140ms' }}>
            {lead}
          </p>
        )}
        {children && (
          <div className="mt-10 animate-rise" style={{ animationDelay: '180ms' }}>
            {children}
          </div>
        )}
      </div>
    </section>
  )
}
