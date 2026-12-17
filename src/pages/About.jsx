import { Check } from 'lucide-react'
import { url } from '../lib/url'
import PageHero from '../components/PageHero'
import Eyebrow from '../components/Eyebrow'
import About from '../components/About'
import Stats from '../components/Stats'
import Global from '../components/Global'
import Testimonials from '../components/Testimonials'
import Team from '../components/Team'
import Contact from '../components/Contact'
import { PhotoSplit } from '../components/Photos'
import { SHOW_PAGE_PHOTOS } from '../config'

const REASONS = [
  'It’s a firm headed by passionate and successful business leaders',
  'We have highly skilled recruiters and consultants with strong domain experience',
  'We have more than a decade of experience in this industry',
  'We carefully research your recruitment requirements',
  'Our services go beyond recruitment and we provide end-to-end human resource solutions',
]

export default function AboutPage() {
  const who = (
    <>
          <header className="block-head">
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="h-sec">Commitment to exceptional recruitment and HR services</h2>
          </header>
          <div className="prose">
            <p>Accel Human Resource Consultants has been offering HR and recruitment solutions in <a href={url('/recruitment-agency-india/')}>India</a>, the <a href={url('/recruitment-agency-dubai/')}>UAE</a> and abroad for the past 12 years. We have successfully placed over 3,000 candidates in more than 15 countries worldwide including Philippines, India, Congo, Kenya, Nigeria, Spain, Egypt, Afghanistan, Singapore &amp; Malaysia.</p>
            <p>We provide HR solutions to over 400 global clients in various sectors such as travel and tourism, construction, pharma, hospital, retail, media, marketing, e-commerce, hospitality, logistics, consulting, engineering, and manufacturing.</p>
            <p>One of the leading UAE-based recruitment and human resources firms, Accel Human Resource Consultants works with both employers and candidates and that is why we understand both sides of the recruitment process. At Accel, we have a dedicated team of recruiters, headhunters, and consultants that pay attention to even the smallest of the details to create efficient employer-candidate connections.</p>
          </div>
    </>
  )
  return (
    <>
      <PageHero
        crumbs={[{ label: 'About us' }]}
        eyebrow="Our company"
        title="Leading human resource consultants"
        accent="in India, UAE and the GCC."
        photo="about"
        actions={[{ label: 'Talk to our team', href: '#contact' }, { label: 'Our services', href: '/services/' }]}
      />
      <section className="sec sec--white">
        {SHOW_PAGE_PHOTOS
          ? <div className="wrap"><PhotoSplit names={['about', 'about-2']}>{who}</PhotoSplit></div>
          : <div className="wrap split">{who}</div>}
      </section>
      <Stats />
      <section className="sec sec--mist">
        <div className="wrap">
          <header className="block-head">
            <Eyebrow>Why partner with us</Eyebrow>
            <h2 className="h-sec">Why partner with Accel Human Resource Consultants</h2>
            <div className="block-intro">
              <p>While recruitment is one of the driving forces at Accel, it is not the only one. We go beyond that and provide our clients with orientation, training, and complete HRMS solutions to make the transition of the selected candidates into your organization as smooth as possible. Our recruiters also help job seekers in finding the right job that matches their skillset by refining their resume and interview skills.</p>
            </div>
          </header>
          <ul className="checks" data-anim="stagger">{REASONS.map((r) => <li key={r}><Check size={16} />{r}</li>)}</ul>
        </div>
      </section>
      <About />
      <Global />
      <Testimonials />
      <Team />
      <Contact />
    </>
  )
}
