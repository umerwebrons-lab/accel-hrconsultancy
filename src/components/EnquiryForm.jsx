import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CheckCircle2, Loader2, Paperclip } from 'lucide-react'
import { contact } from '../data/content'
import { url } from '../lib/url'

const BASE_FIELDS = [
  { name: 'firstName', label: 'First name', required: true, autoComplete: 'given-name' },
  { name: 'lastName', label: 'Last name', required: true, autoComplete: 'family-name' },
  { name: 'email', label: 'Email address', type: 'email', required: true, autoComplete: 'email' },
  { name: 'phone', label: 'Telephone', type: 'tel', required: true, autoComplete: 'tel' },
]

// type="url" rejects addresses without https://, so accept "example.com", "www.example.com" and full links.
const WEBSITE = {
  inputMode: 'url',
  pattern: String.raw`\s*([a-zA-Z]+:\/\/)?([\p{L}\p{N}\-]+\.)+[\p{L}\p{N}\-]{2,}(:\d+)?([\/?#]\S*)?\s*`,
  title: 'Enter a website address, such as www.example.com',
}

const FORMS = {
  contact: {
    title: 'Book a free consultation with us',
    intro: 'Let us know how to get back to you.',
    subject: 'Free consultation request',
    submit: 'Send message',
    fields: [
      ...BASE_FIELDS,
      { name: 'company', label: 'Company name', autoComplete: 'organization' },
      { name: 'website', label: 'Website URL', required: true, autoComplete: 'url', placeholder: 'www.example.com', ...WEBSITE },
    ],
    message: { label: 'Comments / questions', required: true },
  },
  apply: {
    title: 'Apply as a candidate',
    intro: 'Attach your CV and our recruiters will match you to open roles.',
    subject: 'Job application',
    submit: 'Send application',
    fields: [
      ...BASE_FIELDS,
      { name: 'role', label: 'Role you are looking for', required: true },
      { name: 'location', label: 'Current location', autoComplete: 'address-level2' },
    ],
    file: true,
    message: { label: 'Anything we should know?' },
  },
  job: {
    title: 'Tell us about the role',
    intro: 'We will confirm the brief with you before the vacancy goes out.',
    subject: 'New vacancy from an employer',
    submit: 'Submit vacancy',
    fields: [
      ...BASE_FIELDS,
      { name: 'company', label: 'Company name', required: true, autoComplete: 'organization' },
      { name: 'role', label: 'Job title', required: true },
      { name: 'location', label: 'Job location', required: true },
      { name: 'salary', label: 'Salary range' },
    ],
    message: { label: 'Job description and requirements', required: true },
  },
}

// On Hostinger the form posts to contact.php (shipped in /public).
// Where PHP isn't available (e.g. the GitHub Pages preview) it falls back to the visitor's email app.
export default function EnquiryForm({ kind = 'contact', headingLevel = 3 }) {
  const Heading = `h${headingLevel}`
  const form = FORMS[kind]
  const ref = useRef(null)
  const [status, setStatus] = useState('idle')
  const [file, setFile] = useState('')

  // "?role=..." pre-fills the application form from a job link.
  useEffect(() => {
    const role = new URLSearchParams(window.location.search).get('role')
    if (role && kind === 'apply' && ref.current?.role) ref.current.role.value = role
  }, [kind])

  const onSubmit = async (e) => {
    e.preventDefault()
    const el = e.currentTarget
    if (!el.checkValidity()) { el.reportValidity(); return }
    const data = new FormData(el)
    setStatus('sending')
    try {
      const res = await fetch(url('/contact.php'), { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      const json = await res.json()
      if (!res.ok || !json.ok) throw new Error('send failed')
      setStatus('sent')
      el.reset()
      setFile('')
    } catch {
      const body = [...data.entries()].filter(([k, v]) => !['company_fax', 'kind', 'cv'].includes(k) && v).map(([k, v]) => `${k}: ${v}`).join('\n')
      const note = form.file ? '\n\n(Please attach your CV to this email before sending.)' : ''
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body + note)}`
      setStatus('idle')
    }
  }

  return (
    <form className="form" ref={ref} onSubmit={onSubmit} noValidate encType="multipart/form-data">
      {status === 'sent' ? (
        <div className="form-done" role="status">
          <CheckCircle2 size={44} />
          <Heading>Thank you, we&apos;ve got it.</Heading>
          <p>A consultant from Accel will get back to you shortly.</p>
          <button type="button" className="link-line" onClick={() => setStatus('idle')}>Send another message</button>
        </div>
      ) : (
        <>
          <div className="form-head">
            <Heading>{form.title}</Heading>
            <p>{form.intro}</p>
          </div>
          <div className="form-grid">
            <input type="hidden" name="kind" value={kind} />
            {form.fields.map((f) => (
              <label className="field" key={f.name}>
                <input name={f.name} type={f.type || 'text'} required={f.required} autoComplete={f.autoComplete} placeholder={f.placeholder || ' '} inputMode={f.inputMode} pattern={f.pattern} title={f.title} />
                <span>{f.label}{f.required && <i aria-hidden="true"> *</i>}</span>
              </label>
            ))}
            {form.file && (
              <label className="file field--full">
                <input type="file" name="cv" accept=".pdf,.doc,.docx" required onChange={(e) => setFile(e.target.files[0]?.name || '')} />
                <Paperclip size={18} aria-hidden="true" />
                <span>{file || 'Attach your CV (PDF or Word, up to 5 MB) *'}</span>
              </label>
            )}
            <label className="field field--full">
              <textarea name="message" rows="4" required={form.message.required} placeholder=" " />
              <span>{form.message.label}{form.message.required && <i aria-hidden="true"> *</i>}</span>
            </label>
            <input className="hp" type="text" name="company_fax" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          </div>
          <button className="btn btn--blue" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? <>Sending <Loader2 className="spin" size={16} /></> : <>{form.submit} <ArrowUpRight size={16} /></>}
          </button>
        </>
      )}
    </form>
  )
}
