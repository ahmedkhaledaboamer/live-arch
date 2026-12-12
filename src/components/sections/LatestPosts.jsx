import { ArrowRight } from 'lucide-react'
import { pagesOfType } from '../../content'
import PostCard from '../ui/PostCard'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import SmartLink from '../ui/SmartLink'

/** The newest articles (the export lists them newest first). */
export default function LatestPosts({ limit = 3, title = 'Insights & Ideas', exclude }) {
  const posts = pagesOfType('post')
    .filter((p) => p.id !== exclude)
    .slice(0, limit)

  return (
    <section aria-label="From the blog" className="section-y bg-bone">
      <div className="container-site">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="From the Blog" title={title} size="md" className="max-w-2xl" />
          <SmartLink
            href="/blog/"
            className="focus-ring group inline-flex shrink-0 items-center gap-3 self-start border-b border-gold pb-1.5 text-[12px] font-semibold uppercase tracking-button text-ink md:self-auto"
          >
            All Articles
            <ArrowRight className="h-4 w-4 text-gold-deep transition-transform duration-200 group-hover:translate-x-1" />
          </SmartLink>
        </Reveal>
        <ul className="mt-14 grid gap-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.id} delay={i * 80}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
