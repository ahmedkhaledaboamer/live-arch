import SmartLink from './SmartLink'

const base =
  'focus-ring inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sharp text-center text-[12px] font-semibold uppercase tracking-button transition-colors duration-150'

const sizes = {
  sm: 'px-5 py-3 tracking-[0.16em]',
  md: 'px-8 py-4',
  lg: 'px-10 py-4',
}

// `on` is the background the button sits on: dark sections or light ones.
const variants = {
  gold: {
    dark: 'bg-gold text-ink hover:bg-bone',
    light: 'bg-gold text-ink hover:bg-ink hover:text-bone',
  },
  outline: {
    dark: 'border border-bone/40 text-bone hover:border-gold hover:text-gold',
    light: 'border border-ink text-ink hover:bg-ink hover:text-bone',
  },
}

/** Renders a link when `href` is given (router link for internal paths), otherwise a button. */
export default function Button({ variant = 'gold', on = 'dark', size = 'md', href, className = '', children, ...rest }) {
  const classes = [base, sizes[size], variants[variant][on], className].join(' ')

  if (href) {
    return (
      <SmartLink href={href} className={classes} {...rest}>
        {children}
      </SmartLink>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}
