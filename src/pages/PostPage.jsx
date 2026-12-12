import BlockRenderer from '../components/blocks/BlockRenderer'
import CtaBand from '../components/layout/CtaBand'
import PageHero from '../components/layout/PageHero'
import LatestPosts from '../components/sections/LatestPosts'
import Seo from '../components/ui/Seo'
import usePageData from '../hooks/usePageData'
import { crumbsFor } from './breadcrumbs'
import PageLoading from './PageLoading'

export default function PostPage({ meta }) {
  const page = usePageData(meta.id)
  return (
    <>
      <Seo title={meta.seoTitle} description={meta.description} />
      <PageHero compact title={meta.title} eyebrow="Journal" image={meta.heroImage} breadcrumbs={crumbsFor(meta)} />
      {page ? <BlockRenderer blocks={page.blocks} /> : <PageLoading />}
      <LatestPosts title="Keep Reading" exclude={meta.id} />
      <CtaBand />
    </>
  )
}
