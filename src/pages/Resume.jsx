import { ArrowUpRight, Check } from 'lucide-react'
import { url } from '../lib/url'
import PageHero from '../components/PageHero'
import Eyebrow from '../components/Eyebrow'
import Contact from '../components/Contact'
import { PhotoSplit } from '../components/Photos'
import { SHOW_PAGE_PHOTOS } from '../config'

const PLANS = [
  { name: 'National', items: ['Industry-specific writers', 'Unlimited modifications', 'Custom-crafted ATS formats', 'Personalised attention', 'Delivery in Word & PDF format', 'Free cover letter writing'] },
  { name: 'International', items: ['Meticulously detailed ATS resume', 'Globally certified CV writers', '24x7 global sales support', 'International cards accepted', 'Delivery in Word & PDF format', 'Free cover letter writing'] },
  { name: 'Combo', items: ['Economically suitable', '2 copy resumes', 'Custom-crafted ATS formats', 'Tailored to land your target job', 'Enhanced ATS features', 'Free cover letter writing'] },
]

export default function Resume() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Services', href: '/services/' }, { label: 'Resume services' }]}
        eyebrow="Resume writing"
        title="Get a competitive edge"
        accent="with a resume that highlights your strengths."
        lede="Get our experts to write your resume using the right keywords to highlight your career goals and achievements in an effective structure and crisp formatting to make your resume stand out."
        photo="resume"
        actions={[{ label: 'Choose your category', href: '#plans' }]}
      />
      <section className="sec sec--mist" id="plans">
        <div className="wrap">
          {SHOW_PAGE_PHOTOS ? (
            <div className="plans-head">
              <PhotoSplit names={['resume', 'recruitment-3']} flip>
                <header className="block-head">
                  <Eyebrow>Packages</Eyebrow>
                  <h2 className="h-sec">Choose your category and start today</h2>
                </header>
              </PhotoSplit>
            </div>
          ) : (
            <header className="block-head">
              <Eyebrow>Packages</Eyebrow>
              <h2 className="h-sec">Choose your category and start today</h2>
            </header>
          )}
          <ul className="cards cards--3" data-anim="stagger">
            {PLANS.map((p) => (
              <li key={p.name}>
                <div className="info plan">
                  <h3>{p.name}</h3>
                  <ul>{p.items.map((i) => <li key={i}><Check size={16} />{i}</li>)}</ul>
                  <a className="btn btn--blue" href={url('/contact-us/')}>Sign up now <ArrowUpRight size={16} /></a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Contact />
    </>
  )
}
