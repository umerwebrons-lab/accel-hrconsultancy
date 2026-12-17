import { Mail, MapPin, Phone } from 'lucide-react'
import { contact, offices } from '../data/content'
import PageHero from '../components/PageHero'
import EnquiryForm from '../components/EnquiryForm'
import { ALT, photo } from '../data/photos'
import { SHOW_PAGE_PHOTOS } from '../config'

const LOCATIONS = [
  { title: 'UAE Head Office', photo: 'dubai', address: offices[0].address, phone: offices[0].phone, href: offices[0].phoneHref, map: 'Al Nasr Plaza, Oud Metha, Dubai' },
  { title: 'India Office', photo: 'pune', address: `${offices[1].address.replace(', India', '')} 411001, India`, phone: offices[1].phone, href: offices[1].phoneHref, map: 'Boulevard Towers, Sadhu Vaswani Chowk, Camp, Pune' },
  { title: 'KSA Office', photo: 'madinah', address: 'Street Number 22, Industrial City (MODON), Madinah, Saudi Arabia', map: 'Industrial City MODON, Madinah' },
]
const maps = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export default function ContactUs() {
  return (
    <>
      <PageHero compact photo="contact" crumbs={[{ label: 'Contact' }]} eyebrow="Let’s get in touch" title="Reliable human resource consultants" accent="in the UAE and GCC." />
      <section className="contact" id="contact">
        <div className="grain" />
        <div className="wrap contact-grid">
          <div className="contact-copy">
            <h2 className="h-sec">Apply for jobs in the UAE &amp; GCC</h2>
            <p>With an ATS-friendly CV, from the leading resume writers in the region. We know how to build Applicant Tracking System CVs from the ground up, having helped over 27K+ people get jobs in the region, with leading companies.</p>
            <ul className="contact-list">
              <li><Mail size={18} /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><Phone size={18} /><a href={contact.phoneUAEHref}>UAE {contact.phoneUAE}</a></li>
              <li><Phone size={18} /><a href={contact.phoneINHref}>India {contact.phoneIN}</a></li>
            </ul>
            {SHOW_PAGE_PHOTOS && <figure className="contact-photo"><img src={photo('contact')} alt={ALT.contact} loading="lazy" /></figure>}
          </div>
          <EnquiryForm />
        </div>
      </section>
      <section className="sec sec--mist">
        <div className="wrap">
          <h2 className="h-sec">Accel HR Consultancy locations</h2>
          <div className="office-row">
            {LOCATIONS.map((o) => (
              <article className={`office-light ${SHOW_PAGE_PHOTOS ? 'has-photo' : ''}`} key={o.title}>
                {SHOW_PAGE_PHOTOS && <div className="office-photo"><img src={photo(o.photo, true)} alt={ALT[o.photo]} loading="lazy" /></div>}
                <h3>{o.title}</h3>
                <p>{o.address}</p>
                {o.phone && <a href={o.href}><Phone size={15} /> {o.phone}</a>}
                <a href={maps(o.map)} target="_blank" rel="noopener noreferrer"><MapPin size={15} /> Open in Google Maps</a>
              </article>
            ))}
          </div>
          <iframe className="map" title="Accel UAE head office on Google Maps" loading="lazy" src={`https://maps.google.com/maps?q=${encodeURIComponent(LOCATIONS[0].map)}&z=15&output=embed`} />
        </div>
      </section>
    </>
  )
}
