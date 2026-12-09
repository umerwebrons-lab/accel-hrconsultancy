import { ArrowUpRight } from 'lucide-react'
import { url } from '../lib/url'
import { ALT, photo as src } from '../data/photos'

// Inner-page hero: breadcrumb, headline, optional lede, actions and photo.
export default function PageHero({ crumbs = [], eyebrow, title, accent, lede, actions = [], photo, children, compact }) {
  return (
    <section className={`page-hero ${photo ? 'has-image' : ''} ${compact ? 'is-compact' : ''}`}>
      {photo && (
        <div className="page-hero-bg">
          <img src={src(photo)} srcSet={`${src(photo, true)} 720w, ${src(photo)} 1920w`} sizes="(max-width: 900px) 100vw, 66vw" alt={ALT[photo]} fetchPriority="high" />
        </div>
      )}
      <div className="grain" />
      <div className="wrap page-hero-grid">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href={url('/')}>Home</a>
            {crumbs.map((c) => (c.href ? <a key={c.label} href={url(c.href)}>{c.label}</a> : <span key={c.label} aria-current="page">{c.label}</span>))}
          </nav>
          {eyebrow && <div className="eyebrow eyebrow--light"><i className="dot" />{eyebrow}</div>}
          <h1 className={`page-title ${(title + (accent || '')).length > 55 ? 'is-long' : ''}`}>
            {title}{accent && <> <span className="accent">{accent}</span></>}
          </h1>
          {lede && <p className="page-lede">{lede}</p>}
          {actions.length > 0 && (
            <div className="hero-actions">
              {actions.map((a, i) => (
                <a key={a.label} className={i ? 'link-line' : 'btn btn--ice'} href={url(a.href)}>{a.label} <ArrowUpRight size={15} /></a>
              ))}
            </div>
          )}
          {children}
        </div>
      </div>
    </section>
  )
}
