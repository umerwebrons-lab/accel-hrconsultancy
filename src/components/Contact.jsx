import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Loader2, Mail, MapPin, Phone } from 'lucide-react'
import { contact, offices } from '../data/content'
import Eyebrow from './Eyebrow'
import Lines from './Lines'
import Magnetic from './Magnetic'

const FIELDS = [
  { name: 'firstName', label: 'First name', required: true, autoComplete: 'given-name' },
  { name: 'lastName', label: 'Last name', required: true, autoComplete: 'family-name' },
  { name: 'email', label: 'Email address', type: 'email', required: true, autoComplete: 'email' },
  { name: 'phone', label: 'Telephone', type: 'tel', required: true, autoComplete: 'tel' },
  { name: 'company', label: 'Company name', autoComplete: 'organization' },
  { name: 'website', label: 'Website URL', type: 'url', required: true, autoComplete: 'url', placeholder: 'https://' },
]

// On Hostinger the form posts to contact.php (shipped in /public).
// Where PHP isn't available (e.g. GitHub Pages preview) it falls back to the visitor's email app.
export default function Contact() {
  const [status, setStatus] = useState('idle')

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) { form.reportValidity(); return }
    const data = new FormData(form)
    setStatus('sending')
    try {
      const res = await fetch('contact.php', { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      const json = await res.json()
      if (!res.ok || !json.ok) throw new Error('send failed')
      setStatus('sent')
      form.reset()
    } catch {
      const body = [...data.entries()].filter(([k]) => k !== 'company_fax').map(([k, v]) => `${k}: ${v}`).join('\n')
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Free consultation request')}&body=${encodeURIComponent(body)}`
      setStatus('idle')
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="grain" />
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <Eyebrow light>Contact us</Eyebrow>
          <Lines as="h2" className="h-lg" lines={['Get in touch', <span key="a" className="accent">with the Accel team.</span>]} />
          <p data-anim="fade">
            Whether you need expert HR consultancy or recruitment services in Dubai or beyond, our team is ready to deliver results that exceed your expectations.
          </p>
          <ul className="contact-list" data-anim="stagger">
            <li><Mail size={18} /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><Phone size={18} /><a href={contact.phoneUAEHref}>UAE {contact.phoneUAE}</a></li>
            <li><Phone size={18} /><a href={contact.phoneINHref}>India {contact.phoneIN}</a></li>
            <li><MapPin size={18} /><span>{offices[0].address}</span></li>
          </ul>
        </div>

        <form className="form" onSubmit={onSubmit} noValidate data-anim="fade">
          {status === 'sent' ? (
            <div className="form-done" role="status">
              <CheckCircle2 size={44} />
              <h3>Thank you, we&apos;ve got it.</h3>
              <p>A consultant from Accel will get back to you shortly.</p>
              <button type="button" className="link-line" onClick={() => setStatus('idle')}>Send another message</button>
            </div>
          ) : (
            <>
              <div className="form-head">
                <h3>Book a free consultation with us</h3>
                <p>Let us know how to get back to you.</p>
              </div>
              <div className="form-grid">
                {FIELDS.map((f) => (
                  <label className="field" key={f.name}>
                    <input
                      name={f.name} type={f.type || 'text'} required={f.required} autoComplete={f.autoComplete}
                      placeholder={f.placeholder || ' '}
                    />
                    <span>{f.label}{f.required && <i aria-hidden="true"> *</i>}</span>
                  </label>
                ))}
                <label className="field field--full">
                  <textarea name="message" rows="4" required placeholder=" " />
                  <span>Comments / questions<i aria-hidden="true"> *</i></span>
                </label>
                <input className="hp" type="text" name="company_fax" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              </div>
              <Magnetic strength={0.2}>
                <button className="btn btn--blue" type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? <>Sending <Loader2 className="spin" size={16} /></> : <>Send message <ArrowUpRight size={16} /></>}
                </button>
              </Magnetic>
            </>
          )}
        </form>
      </div>
    </section>
  )
}
