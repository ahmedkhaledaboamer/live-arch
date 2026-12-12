import { brandsStrip } from '../../data/home'
import SmartLink from '../ui/SmartLink'

export default function Brands() {
  return (
    <section aria-label="Brand partners" className="border-y border-ink/10 bg-bone">
      <div className="container-site flex flex-col gap-8 py-12 lg:flex-row lg:items-center lg:gap-16">
        <p className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.3em] text-stone-dark lg:w-52">{brandsStrip.label}</p>
        <ul className="grid flex-1 grid-cols-2 gap-y-8 sm:grid-cols-4">
          {brandsStrip.brands.map((brand) => (
            <li key={brand.name} className="flex items-center justify-center">
              <SmartLink href={brand.href} className="focus-ring group px-2 py-1">
                <span className={`${brand.className} whitespace-nowrap text-stone transition-colors duration-200 ${brand.hover}`}>
                  {brand.name}
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
