import PageHero from '../components/PageHero'
import EnquiryForm from '../components/EnquiryForm'
import FormWithPhoto from '../components/FormWithPhoto'

export default function Apply() {
  return (
    <>
      <PageHero compact photo="apply" crumbs={[{ label: 'Careers', href: '/current-openings/' }, { label: 'Apply for jobs' }]} eyebrow="For candidates" title="Apply for jobs" accent="in the UAE & GCC." lede="With an ATS-friendly CV, from the leading resume writers in the region. We know how to build Applicant Tracking System CVs from the ground up, having helped over 27K+ people get jobs in the region, with leading companies." />
      <section className="contact" id="apply">
        <FormWithPhoto name="apply"><EnquiryForm kind="apply" headingLevel={2} /></FormWithPhoto>
      </section>
    </>
  )
}
