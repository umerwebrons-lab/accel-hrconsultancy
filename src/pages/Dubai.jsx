import { ArrowUpRight, Check } from 'lucide-react'
import { offices } from '../data/content'
import { url } from '../lib/url'
import PageHero from '../components/PageHero'
import Eyebrow from '../components/Eyebrow'
import Clients from '../components/Clients'
import Expertise from '../components/Expertise'
import Stats from '../components/Stats'
import Process from '../components/Process'
import WhyUs from '../components/WhyUs'
import Testimonials from '../components/Testimonials'
import Team from '../components/Team'
import Contact from '../components/Contact'
import { IndustryExplorer, PhotoSplit } from '../components/Photos'
import { SHOW_PAGE_PHOTOS } from '../config'
import Reading from '../components/Reading'

const SERVICES = [
  ['Executive Search', 'Specialized headhunting for senior-level and leadership positions.', '/services/headhunting/'],
  ['Permanent Recruitment', 'End-to-end hiring for long-term roles across all industries.', '/services/recruitment/'],
  ['Contract Staffing', 'Short-term or project-based placements for flexible workforce needs.', '/services/manpower/'],
  ['Mass Hiring Solutions', 'Fast, large-scale hiring campaigns for urgent requirements.', '/services/manpower/'],
  ['Overseas Recruitment', 'Global talent sourcing through our international network.', '/services/international-recruitment/'],
  ['Psychometric Assessments', 'In-depth evaluations to match candidates’ skills and personalities.', '/services/psychometric-assessments/'],
]

const POINTS = [
  'Global HR projects and recruitment in UAE, KSA, Qatar, Kuwait, Oman, Bahrain, USA, Spain, Mauritius, Egypt, Turkey, India, Singapore, Malaysia, Jordan, Thailand, Azerbaijan, Georgia, and Armenia with tailored expertise.',
  'Over 12 years of HR expertise delivering innovative, client-focused solutions across diverse global industries with proven success.',
  'Serving 400+ clients in Aviation, Automotive, Banking, BPO, IT, Pharma, Retail, and more with customized HR solutions for diverse needs.',
]

export default function Dubai({ data }) {
  const about = (
    <>
          <header className="block-head">
            <Eyebrow>About us</Eyebrow>
            <h2 className="h-sec">12+ years of HR excellence in the UAE and GCC</h2>
          </header>
          <div className="prose">
            <p>At Accel HR Consulting, we connect organizations in Dubai and across the UAE with qualified talent from local and international markets. With 15+ years of experience, 3,000+ successful placements, and clients in 15+ countries, our recruitment specialists understand what makes hiring in Dubai unique: speed, compliance, and precision.</p>
            <p>We support companies in <strong>Oil &amp; Gas, Healthcare, Finance, Technology, Retail, Construction, and Hospitality</strong>, delivering customized hiring solutions for every level, from entry roles to C-suite executives.</p>
            <p><a href={url('/about/')}>More about Accel HR Consultants</a></p>
          </div>
    </>
  )
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Dubai' }]}
        eyebrow="Accel in Dubai"
        title="Leading recruitment agency"
        accent="in Dubai."
        lede="Hire top-tier talent with Accel HR Consulting, a trusted recruitment agency in Dubai helping companies find the right people, faster. From executive search to bulk hiring, we deliver skilled professionals that fit your goals, culture, and budget."
        photo="dubai"
        actions={[{ label: 'Book your consultation', href: '#contact' }, { label: 'Our services', href: '/services/' }]}
      />
      <Clients />
      <Expertise />
      <section className="sec sec--white">
        {SHOW_PAGE_PHOTOS
          ? <div className="wrap"><PhotoSplit names={['dubai', 'dubai-2']}>{about}</PhotoSplit></div>
          : <div className="wrap split">{about}</div>}
      </section>
      {SHOW_PAGE_PHOTOS && (
        <section className="sec sec--mist">
          <div className="wrap">
            <header className="block-head"><h2 className="h-sec">Industries we recruit for in Dubai</h2></header>
            <IndustryExplorer items={['Oil & Gas', 'Healthcare', 'Finance', 'Technology', 'Retail', 'Construction', 'Hospitality']} />
          </div>
        </section>
      )}
      <Stats />
      <section className="sec sec--mist">
        <div className="wrap">
          <header className="block-head">
            <Eyebrow>Services we offer</Eyebrow>
            <h2 className="h-sec">Our recruitment services in Dubai</h2>
          </header>
          <ul className="cards cards--3" data-anim="stagger">
            {SERVICES.map(([title, text, href], i) => (
              <li key={title}>
                <a className="info" href={url(href)} data-spot>
                  <span className="info-no">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="info-link">Learn more <ArrowUpRight size={15} /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Process />
      <WhyUs />
      <section className="sec sec--white">
        <div className="wrap">
          <header className="block-head">
            <h2 className="h-sec">The preferred HR consultancy in Dubai and the GCC</h2>
            <div className="block-intro"><p>We are one of the leading end-to-end HR solutions firms in UAE and India. We help companies find the right talent as well as manage their human resource needs.</p></div>
          </header>
          <ul className="checks checks--wide" data-anim="stagger">{POINTS.map((p) => <li key={p}><Check size={16} />{p}</li>)}</ul>
          <div className="office-row">
            <article className="office-light"><h3>{offices[0].title}</h3><p>{offices[0].address}</p><a href={offices[0].phoneHref}>{offices[0].phone}</a></article>
          </div>
        </div>
      </section>
      <Reading posts={data.posts} />
      <section className="sec sec--mist">
        <div className="wrap quote-pair">
          <figure><blockquote>Accel HR Consulting helped us fill critical positions in record time. Their understanding of Dubai’s market and candidate quality was exceptional.</blockquote><figcaption>Finance Manager, Lagardère Travel Retail Middle East</figcaption></figure>
          <figure><blockquote>Professional, transparent, and fast. They truly act as a partner rather than a vendor.</blockquote><figcaption>HR Manager, Independent Tobacco, Dubai</figcaption></figure>
        </div>
      </section>
      <Testimonials />
      <Team />
      <Contact title="Book your consultation now" />
    </>
  )
}
