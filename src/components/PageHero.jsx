import {
  ArrowUpRight, BookOpen, Brain, Briefcase, Building2, Compass, Cpu, Crosshair, FileCheck, FileSignature, Globe, Handshake,
  MapPin, MessageCircle, Network, Newspaper, PenLine, Search, SearchX, Send, ShieldCheck, Sparkles, UserRound, Users,
} from 'lucide-react'
import { url } from '../lib/url'
import { ALT, photo as src } from '../data/photos'
import { SHOW_PAGE_BANNERS } from '../config'

// Icon for the emblem, looked up by the page's photo key.
const ICONS = {
  about: Building2, services: Briefcase, clients: Handshake, contact: MessageCircle, blog: Newspaper,
  apply: Send, 'post-job': PenLine, openings: Search, outsourcing: Handshake,
  dubai: MapPin, 'abu-dhabi': MapPin, riyadh: MapPin, dammam: MapPin, india: MapPin,
  'career-support': Compass, 'employee-handbook': BookOpen, 'employee-reference-check': ShieldCheck, 'employer-of-record': FileSignature, headhunting: Crosshair,
  'hrms-consulting': Cpu, 'international-recruitment': Globe, manpower: Users, 'orientation-program': Sparkles,
  'organization-restructuring': Network, 'policies-procedures': FileCheck, 'psychometric-assessments': Brain, recruitment: UserRound,
}

function Emblem({ Icon }) {
  return (
    <div className="ph-art" aria-hidden="true">
      <div className="ph-scene">
        <i className="ph-halo" />
        <i className="ph-orbit ph-orbit--1" />
        <i className="ph-orbit ph-orbit--2" />
        <i className="ph-orbit ph-orbit--3" />
        <span className="ph-tile"><Icon size={84} strokeWidth={1.2} /></span>
        <i className="ph-chip ph-chip--1" />
        <i className="ph-chip ph-chip--2" />
      </div>
    </div>
  )
}

// Inner-page hero: breadcrumb, headline, optional lede and actions. Shows either the
// animated emblem or the original photo banner, depending on SHOW_PAGE_BANNERS.
export default function PageHero({ crumbs = [], eyebrow, title, accent, lede, actions = [], photo, children, compact }) {
  const banner = SHOW_PAGE_BANNERS && photo
  const Icon = ICONS[photo] || (photo ? Briefcase : SearchX)
  const emblem = !banner && (photo || !compact)
  const layout = banner ? 'has-image' : `is-clean ${emblem ? 'has-emblem' : ''}`
  return (
    <section className={`page-hero ${layout} ${compact ? 'is-compact' : ''}`} data-share={photo ? src(photo) : undefined}>
      {banner ? (
        <div className="page-hero-bg">
          <img src={src(photo)} srcSet={`${src(photo, true)} 720w, ${src(photo)} 1920w`} sizes="(max-width: 900px) 100vw, 66vw" alt={ALT[photo]} fetchPriority="high" />
        </div>
      ) : (
        <div className="ph-bg" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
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
        {emblem && <Emblem Icon={Icon} />}
      </div>
    </section>
  )
}
