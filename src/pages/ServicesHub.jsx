import { ArrowUpRight, BookOpen, Brain, Briefcase, Compass, Cpu, Crosshair, FileCheck, FileText, Globe, Handshake, Network, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { services } from '../data/content'
import { url } from '../lib/url'
import PageHero from '../components/PageHero'
import Eyebrow from '../components/Eyebrow'
import Stats from '../components/Stats'
import Process from '../components/Process'
import Testimonials from '../components/Testimonials'
import Clients from '../components/Clients'
import Contact from '../components/Contact'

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
      <PageHero crumbs={[{ label: 'Services' }]} eyebrow="Services we offer" title="Tailored HR solutions" accent="for every business need." lede="While recruitment is one of the driving forces at Accel, it is not the only one. We go beyond that and provide orientation, training and complete HRMS solutions to make each transition as smooth as possible." actions={[{ label: 'Request a consultation', href: '/contact-us/' }]} />
      <section className="sec sec--mist">
        <div className="wrap">
          <ul className="cards cards--3" data-anim="stagger">
            {ALL.map((s, i) => {
              const Icon = ICONS[s.icon]
              return (
                <li key={s.href}>
                  <a className="svc-card" href={url(s.href)} data-spot>
                    <div className="svc-top">
                      <span className="svc-icon"><Icon size={26} strokeWidth={1.6} /></span>
                      <span className="svc-no">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <span className="svc-tag">{s.tag}</span>
                    <h2>{s.title}</h2>
                    <p>{s.text}</p>
                    <span className="svc-link">Learn more <ArrowUpRight size={16} /></span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
      <Stats />
      <Process />
      <section className="sec sec--mist">
        <div className="wrap">
          <Eyebrow>Industries we serve</Eyebrow>
          <h2 className="h-sec">Outsourced industry categories</h2>
          <ul className="tags" data-anim="stagger">{INDUSTRIES.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
      </section>
      <Testimonials />
      <Clients />
      <Contact />
    </>
  )
}
