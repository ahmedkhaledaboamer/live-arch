import { ArrowRight } from 'lucide-react'
import BlockRenderer from '../components/blocks/BlockRenderer'
import CtaBand from '../components/layout/CtaBand'
import PageHero from '../components/layout/PageHero'
import Seo from '../components/ui/Seo'
import SmartLink from '../components/ui/SmartLink'
import { pagesInGroup } from '../content'
import usePageData from '../hooks/usePageData'
import { crumbsFor } from './breadcrumbs'
import PageLoading from './PageLoading'
import { withGallery } from './withGallery'

const eyebrows = {
  residential: 'Residential Amenities',
  commercial: 'Commercial Amenities',
  acoustics: 'Acoustics Products',
  brands: 'Authorised Audio Partner',
  laad: 'LAAD · Live Arch Architecture & Design',
}

/** The other pages in the same group, so visitors can keep browsing. */
function Siblings({ meta }) {
  const siblings = pagesInGroup(meta.group).filter((p) => p.id !== meta.id)
  if (meta.type === 'hub' || siblings.length === 0) return null
  return (
    <section aria-label="Related services" className="border-t border-ink/10 bg-bone py-16">
      <div className="container-site">
        <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-stone-dark">More {eyebrows[meta.group] ?? ''}</p>
        <ul className="mt-6 flex flex-wrap gap-3">
          {siblings.map((s) => (
            <li key={s.id}>
              <SmartLink
                href={s.path}
                className="focus-ring group inline-flex items-center gap-2 border border-ink/15 px-5 py-3 text-[13px] text-ink transition-colors duration-150 hover:border-gold hover:text-gold-deep"
              >
                {s.name}
                <ArrowRight className="h-3.5 w-3.5 text-gold-deep transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Hub, service, brand and LAAD pages. */
export default function ContentPage({ meta }) {
  const page = usePageData(meta.id)
  return (
    <>
      <Seo title={meta.seoTitle} description={meta.description} />
      <PageHero
        title={meta.title}
        eyebrow={eyebrows[meta.group]}
        lead={meta.type === 'hub' ? meta.description : undefined}
        image={meta.heroImage}
        breadcrumbs={crumbsFor(meta)}
      />
      {page ? <BlockRenderer blocks={withGallery(page)} /> : <PageLoading />}
      <Siblings meta={meta} />
      <CtaBand topic={meta.type === 'service' ? meta.name : undefined} />
    </>
  )
}
