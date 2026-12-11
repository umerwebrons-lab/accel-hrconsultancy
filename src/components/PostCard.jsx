import { ArrowUpRight } from 'lucide-react'
import { asset } from '../data/content'
import { url } from '../lib/url'

export const date = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

// Posts without a featured image get a branded cover.
export function Cover({ post, eager }) {
  return post.image
    ? <img src={url(post.image.src)} width={post.image.w} height={post.image.h} alt={post.title} loading={eager ? 'eager' : 'lazy'} />
    : <span className="cover-fallback" aria-hidden="true"><img src={asset('brand/accel-mark.png')} alt="" /><b>{post.topic}</b></span>
}

export default function PostCard({ post, feature, hidden, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`
  return (
    <article className={`post-card ${feature ? 'is-feature' : ''}`} hidden={hidden}>
      <a href={url(`/${post.slug}/`)}>
        <div className="post-media"><Cover post={post} eager={feature} /></div>
        <div className="post-body">
          <p className="post-meta"><span>{post.topic}</span>{date(post.date)} · {post.read} min read</p>
          <Heading>{post.title}</Heading>
          <p className="post-excerpt">{post.excerpt}</p>
          <span className="post-more">Read article <ArrowUpRight size={15} /></span>
        </div>
      </a>
    </article>
  )
}
