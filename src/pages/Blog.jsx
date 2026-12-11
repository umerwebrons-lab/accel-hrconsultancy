import { useState } from 'react'
import { Search } from 'lucide-react'
import PageHero from '../components/PageHero'
import PostCard from '../components/PostCard'

const STEP = 12

export default function Blog({ data }) {
  const [topic, setTopic] = useState('All')
  const [query, setQuery] = useState('')
  const [count, setCount] = useState(STEP)
  const topics = ['All', ...new Set(data.map((p) => p.topic))]
  const q = query.trim().toLowerCase()
  const list = data.filter((p) => (topic === 'All' || p.topic === topic) && (!q || `${p.title} ${p.excerpt}`.toLowerCase().includes(q)))
  const feature = topic === 'All' && !q ? list[0] : null
  const rest = feature ? list.slice(1) : list

  return (
    <>
      <PageHero compact photo="blog" crumbs={[{ label: 'Insights' }]} eyebrow="The knowledge hub" title="Insights for employers" accent="and job seekers." lede="Stay up to date with industry insights and expert tips on our blog." />
      <section className="sec sec--mist">
        <div className="wrap">
          <div className="blog-tools">
            <div className="chips" role="group" aria-label="Filter by topic">
              {topics.map((t) => (
                <button key={t} type="button" aria-pressed={topic === t} onClick={() => { setTopic(t); setCount(STEP) }}>{t}</button>
              ))}
            </div>
            <label className="search">
              <Search size={17} aria-hidden="true" />
              <input type="search" placeholder="Search articles" aria-label="Search articles" value={query} onChange={(e) => { setQuery(e.target.value); setCount(STEP) }} />
            </label>
          </div>
          <p className="sr-only" role="status">{list.length} articles</p>
          {feature && <PostCard post={feature} feature headingLevel={2} />}
          <div className="post-grid">{rest.map((p, i) => <PostCard key={p.slug} post={p} hidden={i >= count} headingLevel={2} />)}</div>
          {!list.length && <p className="empty">No articles match that search.</p>}
          {rest.length > count && (
            <div className="center">
              <button type="button" className="btn btn--blue" onClick={() => setCount(count + STEP)}>Load more articles</button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
