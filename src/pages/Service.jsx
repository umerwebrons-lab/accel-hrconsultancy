import { ArrowUpRight, Phone } from 'lucide-react'
import { asset, contact, services } from '../data/content'
import { url, withBase } from '../lib/url'
import PageHero from '../components/PageHero'
import Contact from '../components/Contact'
import Toc from '../components/Toc'
import Reading from '../components/Reading'

const PHOTOS = {
  'career-support': 'candidate', 'employee-handbook': 'agreement', 'employee-reference-check': 'interview', headhunting: 'partnership',
  'hrms-consulting': 'team-collab', 'international-recruitment': 'dubai-skyline', manpower: 'gcc-professional', 'orientation-program': 'team-collab',
  'organization-restructuring': 'advisory', 'policies-procedures': 'hr-consulting', 'psychometric-assessments': 'interview', recruitment: 'recruitment',
}

export default function Service({ data, path }) {
  const info = services.find((s) => s.href === path)
  const others = services.filter((s) => s.href !== path)

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Services', href: '/services/' }, { label: data.title }]}
        eyebrow={info.tag}
        title={data.title}
        lede={info.text}
        image={asset(`stock/${PHOTOS[path.split('/')[2]]}.webp`)}
        actions={[{ label: 'Request a consultation', href: '#contact' }]}
      />

      <section className="sec sec--white">
        <div className="wrap reading">
          <aside className="reading-side">
            <Toc items={data.toc} />
            <div className="side-cta">
              <b>Talk to a consultant</b>
              <p>Confidential, no obligation.</p>
              <a href={contact.phoneUAEHref}><Phone size={15} /> {contact.phoneUAE}</a>
              <a href="#contact">Send an enquiry <ArrowUpRight size={15} /></a>
            </div>
          </aside>
          <div className="prose" dangerouslySetInnerHTML={{ __html: withBase(data.html) }} />
        </div>
      </section>

      <Reading posts={data.posts} />

      <section className="sec sec--mist">
        <div className="wrap">
          <div className="sec-row">
            <h2 className="h-sec">Explore more services</h2>
            <a className="text-link" href={url('/services/')}>All services <ArrowUpRight size={15} /></a>
          </div>
          <ul className="link-grid">
            {others.map((s) => (
              <li key={s.href}><a href={url(s.href)}><small>{s.tag}</small><b>{s.title}</b><ArrowUpRight size={16} /></a></li>
            ))}
          </ul>
        </div>
      </section>

      <Contact />
    </>
  )
}
