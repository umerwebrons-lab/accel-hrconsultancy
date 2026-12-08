import { ArrowUpRight } from 'lucide-react'
import { url } from '../lib/url'
import { asset } from '../data/content'

// Inner-page hero: breadcrumb, headline, optional lede, actions and photo.
export default function PageHero({ crumbs = [], eyebrow, title, accent, lede, actions = [], image, children, compact }) {
  return (
    <section className={`page-hero ${image ? 'has-image' : ''} ${compact ? 'is-compact' : ''}`}>
      <div className="hero-aurora" />
      <div className="hero-grid" />
      <div className="grain" />
      <img className="page-hero-mark" src={asset('brand/accel-mark.png')} alt="" aria-hidden="true" />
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
        {image && <div className="page-hero-photo"><img src={image} alt="" fetchPriority="high" /></div>}
      </div>
    </section>
  )
}
