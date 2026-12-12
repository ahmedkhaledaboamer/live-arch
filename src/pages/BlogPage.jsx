import PageHero from '../components/layout/PageHero'
import PostCard from '../components/ui/PostCard'
import Reveal from '../components/ui/Reveal'
import Seo from '../components/ui/Seo'
import { pagesOfType } from '../content'
import { crumbsFor } from './breadcrumbs'

export default function BlogPage({ meta }) {
  const [featured, ...rest] = pagesOfType('post')
  return (
    <>
      <Seo title={meta.seoTitle} description={meta.description} />
      <PageHero
        compact
        title="Insights & Ideas"
        eyebrow="Blog"
        lead="Guides and news on home cinemas, wellness spaces, pools, flooring and acoustics in Dubai."
        image={featured?.heroImage}
        breadcrumbs={crumbsFor(meta)}
      />
      <section className="section-y bg-bone">
        <div className="container-site">
          {featured && (
            <Reveal className="mb-20 border-b border-ink/10 pb-20 lg:[&_article]:grid lg:[&_article]:grid-cols-2 lg:[&_article]:gap-x-12">
              <PostCard post={featured} />
            </Reveal>
          )}
          <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, i) => (
              <Reveal as="li" key={post.id} delay={(i % 3) * 70}>
                <PostCard post={post} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
