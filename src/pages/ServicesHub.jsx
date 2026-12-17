import { BookOpen, Brain, Briefcase, Compass, Cpu, Crosshair, FileCheck, FileText, Globe, Handshake, Network, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { services } from '../data/content'
import PageHero from '../components/PageHero'
import Eyebrow from '../components/Eyebrow'
import Stats from '../components/Stats'
import Process from '../components/Process'
import Testimonials from '../components/Testimonials'
import Clients from '../components/Clients'
import Contact from '../components/Contact'
import ServiceTile from '../components/ServiceTile'
import { IndustryExplorer } from '../components/Photos'
import { SHOW_PAGE_PHOTOS } from '../config'

const ICONS = { BookOpen, Brain, Briefcase, Compass, Cpu, Crosshair, FileCheck, FileText, Globe, Handshake, Network, ShieldCheck, Sparkles, Users }
const ALL = [
  ...services,
  { icon: 'Handshake', title: 'HR Outsourcing', href: '/services/outsourcing/', tag: 'Outsourcing', text: 'End-to-end HR outsourcing services for startups, SMEs and enterprises in Dubai and across the UAE.' },
  { icon: 'FileText', title: 'Resume Services', href: '/services/resume/', tag: 'Candidates', text: 'Expert-written, ATS-friendly resumes with the right keywords, structure and formatting.' },
]
const INDUSTRIES = ['IT Outsourcing', 'Financial Services', 'Engineering', 'Estate Assistant', 'e-Commerce Assistant', 'Healthcare', 'Creative', 'Education & Training', 'Legal Services', 'Warehousing Services', 'Hospitality & Tourism', 'Administrative Support']

export default function ServicesHub() {
  return (
    <>
      <PageHero photo="services" crumbs={[{ label: 'Services' }]} eyebrow="Services we offer" title="Tailored HR solutions" accent="for every business need." lede="While recruitment is one of the driving forces at Accel, it is not the only one. We go beyond that and provide orientation, training and complete HRMS solutions to make each transition as smooth as possible." actions={[{ label: 'Request a consultation', href: '/contact-us/' }]} />
      <section className="sec sec--mist">
        <div className="wrap">
          <ul className="cards cards--3 cards--center" data-anim="stagger">
            {ALL.map((s, i) => <ServiceTile key={s.href} s={s} index={i} Icon={ICONS[s.icon]} heading="h2" />)}
          </ul>
        </div>
      </section>
      <Stats />
      <Process />
      <section className="sec sec--mist">
        <div className="wrap">
          <Eyebrow>Industries we serve</Eyebrow>
          <h2 className="h-sec">Outsourced industry categories</h2>
          {SHOW_PAGE_PHOTOS
            ? <div style={{ marginTop: 32 }}><IndustryExplorer items={INDUSTRIES} /></div>
            : <ul className="tags" data-anim="stagger">{INDUSTRIES.map((i) => <li key={i}>{i}</li>)}</ul>}
        </div>
      </section>
      <Testimonials />
      <Clients />
      <Contact />
    </>
  )
}
