import { ArrowRight } from 'lucide-react'
import ImageZoom from './ImageZoom'
import SmartLink from './SmartLink'

/** Blog post teaser. */
export default function PostCard({ post }) {
  return (
    <article className="group flex h-full flex-col">
      <ImageZoom
        href={post.path}
        src={post.heroImage?.src ?? '/images/site/2025-09-home-theater-in-duabi.webp'}
        alt={post.heroImage?.alt || post.title}
        className="focus-ring rounded-sharp bg-bone-2"
        imgClassName="aspect-[16/10]"
        tabIndex={-1}
        aria-hidden
      />
      <h3 className="mt-6 font-serif text-[26px] font-normal leading-tight text-ink">
        <SmartLink href={post.path} className="focus-ring transition-colors duration-150 hover:text-gold-deep">
          {post.title}
        </SmartLink>
      </h3>
      {post.description && (
        <p className="mt-3 line-clamp-3 text-[14px] leading-relaxed text-stone-dark">{post.description}</p>
      )}
      <SmartLink
        href={post.path}
        className="mt-auto inline-flex items-center gap-2 pt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink"
        tabIndex={-1}
      >
        Read article
        <ArrowRight className="h-3.5 w-3.5 text-gold-deep transition-transform duration-200 group-hover:translate-x-1" />
      </SmartLink>
    </article>
  )
}
