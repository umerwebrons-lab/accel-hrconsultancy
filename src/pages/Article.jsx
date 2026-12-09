import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { url, withBase } from '../lib/url'
import PageHero from '../components/PageHero'
import PostCard, { Cover, date } from '../components/PostCard'
import Contact from '../components/Contact'
import Toc from '../components/Toc'
import { serviceLinks } from '../data/related'
import { calculate } from '../lib/calc'

export default function Article({ data }) {
  const bar = useRef(null)
  const body = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const r = body.current.getBoundingClientRect()
      const done = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)))
      bar.current.style.transform = `scaleX(${done})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <i className="read-bar" ref={bar} aria-hidden="true" />
      <PageHero compact crumbs={[{ label: 'Insights', href: '/blog/' }, { label: data.topic }]} title={data.title}>
        <p className="article-meta">
          Accel HR Consultants · <time dateTime={data.date}>{date(data.date)}</time>
          {data.modified > data.date && <> · Updated <time dateTime={data.modified}>{date(data.modified)}</time></>}
          {' '}· {data.read} min read
        </p>
      </PageHero>

      <article className="sec sec--white article">
        <div className="wrap">
          {data.image && <figure className="article-cover"><Cover post={data} eager /></figure>}
          <div className="reading">
            <aside className="reading-side">
              <Toc items={data.toc} />
              <div className="side-cta">
                <b>Hiring in the UAE or GCC?</b>
                <p>Speak to our recruitment team.</p>
                <a href="#contact">Send an enquiry <ArrowUpRight size={15} /></a>
              </div>
            </aside>
            <div className="reading-main">
              <div className="prose" ref={body} onInput={(e) => e.target.form?.dataset.calc && calculate(e.target.form)} onSubmit={(e) => e.preventDefault()} dangerouslySetInnerHTML={{ __html: withBase(data.html) }} />
              <nav className="article-links" aria-label="Related services">
                <b>How Accel can help</b>
                <ul className="tags">{serviceLinks(data.slug, data.topic).map(([href, label]) => <li key={href}><a href={url(href)}>{label}</a></li>)}</ul>
              </nav>
            </div>
          </div>
        </div>
      </article>

      {data.related.length > 0 && (
        <section className="sec sec--mist">
          <div className="wrap">
            <div className="sec-row">
              <h2 className="h-sec">Keep reading</h2>
              <a className="text-link" href={url('/blog/')}>All articles <ArrowUpRight size={15} /></a>
            </div>
            <div className="post-grid">{data.related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
          </div>
        </section>
      )}

      <Contact />
    </>
  )
}
