import { footerColumns } from '../../data/navigation'
import { site } from '../../data/site'
import SmartLink from '../ui/SmartLink'

const contactLines = [
  ...site.phones,
  { label: site.email, href: `mailto:${site.email}` },
  { label: site.address },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-bone">
      <div className="container-site pb-10 pt-20 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.2fr] lg:gap-10">
          <div>
            <img src={site.logo.src} alt={site.logo.alt} width="230" height="80" className="h-20 w-auto object-contain" loading="lazy" />
            <p className="mt-6 max-w-xs font-serif text-xl font-light leading-snug text-bone/80">{site.tagline}</p>
            <ul className="mt-8 flex gap-3">
              {site.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-bone/70 transition-colors duration-150 hover:border-gold hover:text-gold"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
                      <path d={social.iconPath} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:contents">
            {footerColumns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">{column.title}</p>
                <ul className="mt-6 space-y-3">
                  {column.items.map((item) => (
                    <li key={item.href}>
                      <SmartLink href={item.href} className="text-[14px] text-bone/65 transition-colors duration-150 hover:text-bone">
                        {item.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Contact</p>
            <ul className="mt-6 space-y-3">
              {contactLines.map((line) => (
                <li key={line.label}>
                  {line.href ? (
                    <a href={line.href} className="text-[14px] text-bone/65 transition-colors duration-150 hover:text-bone">
                      {line.label}
                    </a>
                  ) : (
                    <address className="text-[14px] not-italic leading-relaxed text-bone/65">{line.label}</address>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-gold/20 pt-8 text-[12px] text-bone/50 sm:flex-row sm:items-center sm:justify-between sm:pr-20">
          <p>{site.copyright}</p>
          <p className="uppercase tracking-[0.2em]">{site.footerNote}</p>
        </div>
      </div>
    </footer>
  )
}
