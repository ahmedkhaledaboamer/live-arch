import PageHero from '../components/layout/PageHero'
import Contact from '../components/sections/Contact'
import Seo from '../components/ui/Seo'
import { site } from '../data/site'
import { crumbsFor } from './breadcrumbs'

export default function ContactPage({ meta }) {
  return (
    <>
      <Seo title={meta.seoTitle} description={meta.description} />
      <PageHero
        compact
        title="Get in Touch"
        eyebrow="Contact"
        lead="Discussing your project doesn’t oblige you to anything — we’ll tell you how we can help and give you a clear idea of the scope and cost."
        breadcrumbs={crumbsFor(meta)}
      />
      <Contact />
      <section aria-label="Map" className="bg-bone pb-section">
        <div className="container-site">
          <div className="overflow-hidden border border-ink/10">
            <iframe
              title={`${site.name} on Google Maps`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[420px] w-full grayscale-[0.6] transition-[filter] duration-500 hover:grayscale-0"
            />
          </div>
          <p className="mt-4 text-[13px] text-stone-dark">{site.address}</p>
        </div>
      </section>
    </>
  )
}
