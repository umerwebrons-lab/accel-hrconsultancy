import { ArrowUpRight, Briefcase } from 'lucide-react'
import { url } from '../lib/url'
import PageHero from '../components/PageHero'
import Faq from '../components/Faq'
import Expertise from '../components/Expertise'
import Contact from '../components/Contact'
import { ALT, photo } from '../data/photos'
import { SHOW_PAGE_PHOTOS } from '../config'

const Wrap = ({ children }) => (SHOW_PAGE_PHOTOS ? <div>{children}</div> : children)

export default function Openings({ data }) {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Current openings' }]}
        eyebrow="Find jobs"
        title="Current openings."
        accent="One million success stories."
        lede="You can search for jobs and apply through the Apply for Jobs page. Accel HR Consultants only reviews applications submitted through this website."
        photo="openings"
        actions={[{ label: 'Apply as a candidate', href: '/apply-for-jobs/' }, { label: 'Post a job', href: '/post-a-job/' }]}
      />
      <section className="sec sec--mist">
        <div className="wrap">
          <div className={`empty-card ${SHOW_PAGE_PHOTOS ? 'has-photo' : ''}`}>
            {SHOW_PAGE_PHOTOS && <img src={photo('openings')} alt={ALT.openings} loading="lazy" />}
            <Wrap>
              <Briefcase size={34} />
              <h2 className="h-sec">No roles are listed right now</h2>
              <p>Our recruiters are always building shortlists. Send us your CV and we will contact you when a matching role opens.</p>
              <a className="btn btn--blue" href={url('/apply-for-jobs/')}>Send your CV <ArrowUpRight size={16} /></a>
            </Wrap>
          </div>
        </div>
      </section>
      <Expertise />
      <Faq items={data.faqs} />
      <Contact />
    </>
  )
}
