import { ArrowRight } from 'lucide-react'
import SmartLink from '../ui/SmartLink'

/** Desktop drop-down: link columns plus a short prompt. */
export default function MegaMenu({ id, menu, open, onMouseEnter, onMouseLeave, onNavigate }) {
  return (
    <div
      id={id}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`absolute inset-x-0 top-full hidden border-y border-white/10 bg-ink/95 backdrop-blur-xl transition-[opacity,transform,visibility] duration-200 ease-lux lg:block ${
        open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
      }`}
    >
      <div className="container-site grid grid-cols-[1fr_1fr_0.9fr] gap-12 py-12">
        {menu.columns.map((column) => (
          <div key={column.title}>
            <p className="mb-6 border-b border-gold/30 pb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              {column.href ? (
                <SmartLink href={column.href} onClick={onNavigate} className="group inline-flex items-center gap-2 hover:text-bone">
                  {column.title}
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                </SmartLink>
              ) : (
                column.title
              )}
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {column.items.map((item) => (
                <li key={item.href}>
                  <SmartLink
                    href={item.href}
                    onClick={onNavigate}
                    className="text-[14px] text-bone/75 transition-colors duration-150 hover:text-bone focus-visible:text-gold focus-visible:outline-none"
                  >
                    {item.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="border-l border-white/10 pl-12">
          <p className="font-serif text-3xl font-light leading-tight text-bone">{menu.promo.text}</p>
          <SmartLink
            href={menu.promo.cta.href}
            onClick={onNavigate}
            className="focus-ring mt-6 inline-block border-b border-gold pb-1 text-[12px] font-semibold uppercase tracking-button text-gold"
          >
            {menu.promo.cta.label}
          </SmartLink>
        </div>
      </div>
    </div>
  )
}
