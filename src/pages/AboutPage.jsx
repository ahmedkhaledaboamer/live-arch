import BlockRenderer from '../components/blocks/BlockRenderer'
import CtaBand from '../components/layout/CtaBand'
import PageHero from '../components/layout/PageHero'
import Stats from '../components/sections/Stats'
import Values from '../components/sections/Values'
import Seo from '../components/ui/Seo'
import usePageData from '../hooks/usePageData'
import { crumbsFor } from './breadcrumbs'
import PageLoading from './PageLoading'

// The export's opening paragraph starts mid-sentence ("where we bring…"); restore its lead-in.
const fixIntro = (blocks) =>
  blocks.map((b, i) =>
    i === 0 && b.type === 'prose' && /^where we/i.test(b.content?.[0]?.text ?? '')
      ? {
          ...b,
          eyebrow: 'Who We Are',
          title: 'Welcome to Live Arch',
          content: [{ ...b.content[0], text: `Welcome to Live Arch, ${b.content[0].text}` }, ...b.content.slice(1)],
        }
      : b,
  )

export default function AboutPage({ meta }) {
  const page = usePageData(meta.id)
  return (
    <>
      <Seo title={meta.seoTitle} description={meta.description} />
      <PageHero
        title={meta.title}
        eyebrow="Our Story"
        lead="Bespoke luxury amenities, designed and delivered turnkey by one team of over 200 professionals."
        image={meta.heroImage}
        breadcrumbs={crumbsFor(meta)}
      />
      {page ? <BlockRenderer blocks={fixIntro(page.blocks)} skip={['quotes']} /> : <PageLoading />}
      <div className="bg-bone pt-section lg:pt-section-lg">
        <Values />
      </div>
      <Stats />
      {page && <BlockRenderer blocks={page.blocks.filter((b) => b.type === 'quotes')} />}
      <CtaBand />
    </>
  )
}
