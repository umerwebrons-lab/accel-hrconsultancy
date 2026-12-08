import { Mail, MapPin, Phone } from 'lucide-react'
import { contact, offices } from '../data/content'
import EnquiryForm from './EnquiryForm'
import Eyebrow from './Eyebrow'
import Lines from './Lines'

const LEDE = 'Whether you need expert HR consultancy or recruitment services in Dubai or beyond, our team is ready to deliver results that exceed your expectations.'

export default function Contact({ title, lede = LEDE }) {
  return (
    <section className="contact" id="contact">
      <div className="grain" />
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <Eyebrow light>Contact us</Eyebrow>
          {title
            ? <h2 className="h-sec" data-anim="fade">{title}</h2>
            : <Lines as="h2" className="h-lg" lines={['Get in touch', <span key="a" className="accent">with the Accel team.</span>]} />}
          <p data-anim="fade">{lede}</p>
          <ul className="contact-list" data-anim="stagger">
            <li><Mail size={18} /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><Phone size={18} /><a href={contact.phoneUAEHref}>UAE {contact.phoneUAE}</a></li>
            <li><Phone size={18} /><a href={contact.phoneINHref}>India {contact.phoneIN}</a></li>
            <li><MapPin size={18} /><span>{offices[0].address}</span></li>
          </ul>
        </div>
        <div data-anim="fade"><EnquiryForm /></div>
      </div>
    </section>
  )
}
