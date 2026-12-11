import PageHero from '../components/PageHero'
import EnquiryForm from '../components/EnquiryForm'

export default function PostJob() {
  return (
    <>
      <PageHero compact photo="post-job" crumbs={[{ label: 'Careers', href: '/current-openings/' }, { label: 'Post a job' }]} eyebrow="For employers" title="Post a job" accent="with Accel." lede="Share the role and our recruiters will source, screen and shortlist candidates who match your requirements." />
      <section className="contact" id="post">
        <div className="wrap narrow"><EnquiryForm kind="job" headingLevel={2} /></div>
      </section>
    </>
  )
}
