import { ArrowUpRight } from 'lucide-react'
import { url } from '../lib/url'
import PostCard from './PostCard'

export default function Reading({ posts, title = 'Related reading' }) {
  if (!posts?.length) return null
  return (
    <section className="sec sec--white">
      <div className="wrap">
        <div className="sec-row">
          <h2 className="h-sec">{title}</h2>
          <a className="text-link" href={url('/blog/')}>All articles <ArrowUpRight size={15} /></a>
        </div>
        <div className="post-grid">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </div>
    </section>
  )
}
