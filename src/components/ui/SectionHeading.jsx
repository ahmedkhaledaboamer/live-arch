import Eyebrow from './Eyebrow'

const titleSizes = {
  lg: 'text-[40px] sm:text-5xl lg:text-[60px]',
  md: 'text-[40px] sm:text-5xl lg:text-[56px]',
  sm: 'text-[40px] sm:text-5xl',
}

/** Eyebrow + H2 + gold divider (+ optional intro). `on` is the section background. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  on = 'light',
  size = 'lg',
  divider = true,
  className = '',
}) {
  const dark = on === 'dark'
  return (
    <div className={className}>
      {eyebrow && <Eyebrow tone={dark ? 'gold' : 'stone'}>{eyebrow}</Eyebrow>}
      <h2
        className={`mt-6 font-serif font-light leading-[1.05] ${titleSizes[size]} ${
          dark ? 'text-bone' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {divider && <span aria-hidden className="mt-8 block h-px w-16 bg-gold" />}
      {intro && (
        <p
          className={`mt-8 max-w-lg text-[15px] leading-[1.8] ${
            dark ? 'text-bone/60' : 'text-stone-dark'
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  )
}
