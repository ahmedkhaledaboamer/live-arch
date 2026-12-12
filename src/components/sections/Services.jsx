import { useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { serviceTabs, servicesHeading } from '../../data/services'
import SmartLink from '../ui/SmartLink'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import ServiceCard from '../ui/ServiceCard'

/** Bento placement by index on large screens: featured 2×2, four singles, one wide, two singles. */
const BENTO = {
  8: ['md:col-span-2 lg:col-span-2 lg:row-span-2', '', '', '', '', 'lg:col-span-2', '', 'md:col-span-2 lg:col-span-1'],
  6: ['md:col-span-2 lg:col-span-2 lg:row-span-2', '', '', 'lg:col-span-2', '', 'md:col-span-2 lg:col-span-2'],
}
const bentoFor = (count) => BENTO[count] ?? BENTO[8]

export default function Services() {
  const [tab, setTab] = useState(serviceTabs[0].id)
  const current = serviceTabs.find((t) => t.id === tab)
  const layout = bentoFor(current.items.length)
  const tabRefs = useRef([])

  // Arrow keys move between tabs, as screen-reader users expect from a tablist.
  const onTabKeyDown = (event, index) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    const step = event.key === 'ArrowRight' ? 1 : -1
    const next = (index + step + serviceTabs.length) % serviceTabs.length
    setTab(serviceTabs[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="services" className="section-y bg-ink text-bone">
      <div className="container-site">
        <Reveal className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading on="dark" className="max-w-2xl" {...servicesHeading} />

          <div
            role="tablist"
            aria-label="Service category"
            className="flex self-start border border-white/15 p-1 lg:self-auto"
          >
            {serviceTabs.map((t, i) => {
              const active = tab === t.id
              return (
                <button
                  key={t.id}
                  ref={(el) => (tabRefs.current[i] = el)}
                  id={`tab-${t.id}`}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  aria-controls="services-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setTab(t.id)}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                  className={`focus-ring px-6 py-3 text-[12px] font-semibold uppercase tracking-button transition-colors duration-200 ${
                    active ? 'bg-gold text-ink' : 'text-bone/60 hover:text-bone'
                  }`}
                >
                  {t.label}
                </button>
              )
            })}
          </div>
        </Reveal>

        <ul
          key={tab}
          id="services-panel"
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
          className="mt-14 grid animate-fade-up auto-rows-[300px] gap-3 md:grid-cols-2 lg:mt-16 lg:auto-rows-[260px] lg:grid-cols-4"
        >
          {current.items.map((service, i) => (
            <li key={service.id} className={layout[i] ?? ''}>
              <ServiceCard service={service} featured={i === 0} />
            </li>
          ))}
        </ul>

        {current.hub && (
          <SmartLink
            href={current.hub.path}
            className="focus-ring group mt-10 inline-flex items-center gap-3 border-b border-gold pb-1.5 text-[12px] font-semibold uppercase tracking-button text-bone"
          >
            All {current.label} Amenities
            <ArrowRight className="h-4 w-4 text-gold transition-transform duration-200 group-hover:translate-x-1" />
          </SmartLink>
        )}
      </div>
    </section>
  )
}
