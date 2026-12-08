import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { asset, contact, locations, nav, services } from '../data/content'
import { url } from '../lib/url'
import { scrollToTarget } from '../hooks/smooth'
import Magnetic from './Magnetic'

const SOCIAL_PATHS = {
  LinkedIn: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11.5H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.86h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4V9.75Z',
  Instagram: 'M12 2.2c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16Zm0 4.66a5.14 5.14 0 1 0 0 10.28 5.14 5.14 0 0 0 0-10.28Zm0 8.48a3.34 3.34 0 1 1 0-6.68 3.34 3.34 0 0 1 0 6.68Zm5.34-9.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z',
  Facebook: 'M13.5 21.5v-8.2h2.75l.41-3.2H13.5V8.06c0-.93.26-1.56 1.59-1.56h1.7V3.64a22.6 22.6 0 0 0-2.47-.13c-2.45 0-4.12 1.5-4.12 4.24v2.36H7.43v3.2h2.77v8.2h3.3Z',
  X: 'M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.73H5.58l11.09 14.44Z',
}

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-cta">
          <h2 className="lines" data-anim="lines">
            <span className="ln"><span className="ln-i">Ready to meet your</span></span>
            <span className="ln"><span className="ln-i accent">next great hire?</span></span>
          </h2>
          <Magnetic><a className="footer-orb" href={url('/contact-us/')} aria-label="Start a conversation"><ArrowUpRight size={34} /><span>Start a conversation</span></a></Magnetic>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <img src={asset('brand/accel-mark.png')} alt="" width="56" height="54" />
            <p className="brand-name">ACCEL<small>HR CONSULTANTS</small></p>
            <p className="footer-about">HR consultancy and recruitment across the UAE, GCC and beyond. Building meaningful partnerships since 2013.</p>
            <ul className="socials">
              {contact.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Accel on ${s.label}`}>
                    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path fill="currentColor" d={SOCIAL_PATHS[s.label]} /></svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href={url('/')}>Home</a></li>
              {nav.filter((n) => n.menu !== 'locations').map((n) => <li key={n.href}><a href={url(n.href)}>{n.label}</a></li>)}
              <li><a href={url('/contact-us/')}>Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul className="footer-services">
              {services.map((s) => <li key={s.title}><a href={url(s.href)}>{s.title}</a></li>)}
              <li><a href={url('/services/outsourcing/')}>HR Outsourcing</a></li>
              <li><a href={url('/services/resume/')}>Resume Services</a></li>
            </ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <ul>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><a href={contact.phoneUAEHref}>UAE: {contact.phoneUAE}</a></li>
              <li><a href={contact.phoneINHref}>India: {contact.phoneIN}</a></li>
              <li className="muted">Recruitment agency in</li>
              <li className="footer-locations">{locations.map((l) => <a key={l.href} href={url(l.href)}>{l.title}</a>)}</li>
            </ul>
          </div>
        </div>

        <div className="footer-base">
          <span>© {YEAR} Accel HR Consultants. All rights reserved.</span>
          <button className="to-top" onClick={() => scrollToTarget(0)} aria-label="Back to top">Back to top <ArrowUp size={14} /></button>
        </div>
      </div>
      <div className="footer-giant" aria-hidden="true">{'ACCEL'.split('').map((c, i) => <span key={i}>{c}</span>)}</div>
    </footer>
  )
}
