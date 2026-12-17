import { useState } from 'react'
import { ArrowUpRight, Check, MapPin, Minus } from 'lucide-react'
import { offices } from '../data/content'
import { url, withBase } from '../lib/url'
import PageHero from '../components/PageHero'
import Eyebrow from '../components/Eyebrow'
import Faq from '../components/Faq'
import Stats from '../components/Stats'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import PostCard from '../components/PostCard'
import Reading from '../components/Reading'
import { IndustryExplorer, PhotoSplit } from '../components/Photos'
import { SHOW_PAGE_PHOTOS } from '../config'

const PAGES = {
  '/services/outsourcing/': { name: 'HR Outsourcing', area: 'Dubai & UAE', photo: 'outsourcing' },
  '/recruitment-agency-abu-dhabi/': { name: 'Abu Dhabi', area: 'Abu Dhabi', photo: 'abu-dhabi' },
  '/recruitment-agency-riyadh/': { name: 'Riyadh', area: 'Riyadh', photo: 'riyadh' },
  '/recruitment-agency-dammam/': { name: 'Dammam', area: 'Dammam', photo: 'dammam' },
  '/recruitment-agency-india/': { name: 'India', area: 'India', photo: 'india' },
}

const Head = ({ s, light }) => (
  <header className="block-head">
    {s.eyebrow && <Eyebrow light={light}>{s.eyebrow}</Eyebrow>}
    {s.title && <h2 className="h-sec">{s.title}</h2>}
    {s.intro && <div className="block-intro" dangerouslySetInnerHTML={{ __html: withBase(s.intro) }} />}
  </header>
)

function Cards({ items }) {
  const cols = items.length === 4 || items.length === 8 ? 4 : 3
  return (
    <ul className={`cards cards--${cols}`}>
      {items.map((c, i) => {
        const inner = (
          <>
            <span className="info-no">{String(i + 1).padStart(2, '0')}</span>
            <h3>{c.title}</h3>
            {c.text && <p>{c.text}</p>}
            {c.href && <span className="info-link">Learn more <ArrowUpRight size={15} /></span>}
          </>
        )
        return <li key={c.title + i}>{c.href ? <a className="info" href={url(c.href)} data-spot>{inner}</a> : <div className="info">{inner}</div>}</li>
      })}
    </ul>
  )
}

function Tabs({ tabs }) {
  const [tab, setTab] = useState(0)
  return (
    <>
      <div className="chips chips--tabs" role="tablist">
        {tabs.map((t, i) => <button key={t.name} type="button" role="tab" aria-selected={tab === i} aria-pressed={tab === i} onClick={() => setTab(i)}>{t.name}</button>)}
      </div>
      {tabs.map((t, i) => <div key={t.name} role="tabpanel" hidden={tab !== i}><Cards items={t.items} /></div>)}
    </>
  )
}

const cell = (v) => {
  if (v === '✅') return <><Check size={18} className="yes" aria-hidden="true" /><span className="sr-only">Included</span></>
  if (v === '❌') return <><Minus size={18} className="no" aria-hidden="true" /><span className="sr-only">Not included</span></>
  return v
}

function Section({ s, index, posts, photo }) {
  // The page's opening section carries its photos.
  const lead = SHOW_PAGE_PHOTOS && index === 0 && (s.type === 'prose' || s.type === 'checks')
  if (s.type === 'testimonials') return <Testimonials />
  if (s.type === 'stats') return <Stats items={s.items} />
  if (s.type === 'faq') return <Faq items={s.items} />
  if (s.type === 'contact') return <Contact title={s.title} lede={s.lede} />
  if (s.type === 'compliance') {
    return (
      <section className="sec sec--ink">
        <div className="wrap">
          <Head s={s} light />
          <ul className="facts" data-anim="stagger">{s.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          <ul className="tags tags--dark">{s.tools.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>
    )
  }
  if (lead) {
    return (
      <section className="sec sec--white">
        <div className="wrap">
          <PhotoSplit names={[photo, `${photo}-2`]}>
            <Head s={s} />
            {s.type === 'prose'
              ? <div className="prose" dangerouslySetInnerHTML={{ __html: withBase(s.html) }} />
              : <ul className="checks" data-anim="stagger">{s.items.map((t) => <li key={t}><Check size={16} />{t}</li>)}</ul>}
          </PhotoSplit>
        </div>
      </section>
    )
  }
  return (
    <section className={`sec ${index % 2 ? 'sec--mist' : 'sec--white'}`}>
      <div className="wrap">
        {s.type === 'prose' ? (
          <div className="split">
            <Head s={s} />
            <div className="prose" dangerouslySetInnerHTML={{ __html: withBase(s.html) }} />
          </div>
        ) : <Head s={s} />}
        {s.type === 'cards' && <Cards items={s.items} />}
        {s.type === 'tabs' && <Tabs tabs={s.tabs} />}
        {s.type === 'chips' && (SHOW_PAGE_PHOTOS
          ? <IndustryExplorer items={s.items} />
          : <ul className="tags" data-anim="stagger">{s.items.map((t) => <li key={t}>{t}</li>)}</ul>)}
        {s.type === 'checks' && <ul className="checks" data-anim="stagger">{s.items.map((t) => <li key={t}><Check size={16} />{t}</li>)}</ul>}
        {s.type === 'steps' && (
          <ol className={`flow ${s.items[0].text ? 'flow--detailed' : ''}`} data-anim="stagger">
            {s.items.map((p, i) => <li key={p.title}><b>{String(i + 1).padStart(2, '0')}</b><h3>{p.title}</h3>{p.text && <p>{p.text}</p>}</li>)}
          </ol>
        )}
        {s.type === 'table' && (
          <div className="prose">
            <div className="table-scroll" tabIndex={0}>
              <table>
                <thead><tr>{s.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>{s.rows.map((r) => <tr key={r[0]}>{r.map((v, i) => (i ? <td key={i}>{cell(v)}</td> : <th key={i} scope="row">{v}</th>))}</tr>)}</tbody>
              </table>
            </div>
          </div>
        )}
        {s.type === 'gulf' && (
          <>
            <ul className="tags">{s.countries.map((c) => <li key={c}>{c}</li>)}</ul>
            <ul className="cards cards--3 roles">
              {s.roles.map((r) => (
                <li key={r.title}>
                  <a className="info" href={`${url('/apply-for-jobs/')}?role=${encodeURIComponent(r.title)}`} data-spot>
                    <span className="info-no">{r.field}</span>
                    <h3>{r.title}</h3>
                    <p><MapPin size={14} /> {r.org}</p>
                    <p className="pay">{r.pay}</p>
                    <span className="info-link">Apply <ArrowUpRight size={15} /></span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
        {s.type === 'posts' && <div className="post-grid">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>}
      </div>
    </section>
  )
}

export default function Landing({ data, path }) {
  const page = PAGES[path]
  const outsourcing = path === '/services/outsourcing/'
  const crumbs = outsourcing ? [{ label: 'Services', href: '/services/' }, { label: page.name }] : [{ label: page.name }]
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={data.hero.eyebrow || `Accel in ${page.area}`}
        title={data.hero.title}
        lede={data.hero.lede}
        photo={page.photo}
        actions={[{ label: 'Get free consultation', href: '#contact' }, { label: 'Our services', href: '/services/' }]}
      >
        {data.hero.stats.length > 0 && <ul className="hero-stats">{data.hero.stats.map((s) => <li key={s.label}><b>{s.value}</b>{s.label}</li>)}</ul>}
      </PageHero>
      {data.sections.map((s, i) => <Section key={i} s={s} index={i} posts={data.posts} photo={page.photo} />)}
      {path === '/recruitment-agency-india/' && (
        <section className="sec sec--mist">
          <div className="wrap office-row">
            {[offices[1], offices[0]].map((o) => (
              <article className="office-light" key={o.title}><h3>{o.title}</h3><p>{o.address}</p><a href={o.phoneHref}>{o.phone}</a></article>
            ))}
          </div>
        </section>
      )}
      {!data.sections.some((s) => s.type === 'posts') && <Reading posts={data.posts} />}
      {!data.sections.some((s) => s.type === 'contact') && <Contact />}
    </>
  )
}
