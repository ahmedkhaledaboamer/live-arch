import { ChevronRight } from 'lucide-react'
import SmartLink from './SmartLink'

/** Breadcrumb trail. `items`: [{ label, href? }] — the last item is the current page. */
export default function Breadcrumbs({ items, className = '' }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] uppercase tracking-[0.2em] text-bone/60">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <ChevronRight className="h-3 w-3 text-gold/70" aria-hidden />}
            {item.href && i < items.length - 1 ? (
              <SmartLink href={item.href} className="transition-colors duration-150 hover:text-gold">
                {item.label}
              </SmartLink>
            ) : (
              <span aria-current={i === items.length - 1 ? 'page' : undefined} className="text-bone/85">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
