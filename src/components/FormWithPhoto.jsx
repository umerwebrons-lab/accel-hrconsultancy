import { Mail, Phone } from 'lucide-react'
import { contact } from '../data/content'
import { ALT, photo } from '../data/photos'
import { SHOW_PAGE_PHOTOS } from '../config'

// Puts a photo with direct contact details beside a full-page form.
export default function FormWithPhoto({ name, children }) {
  if (!SHOW_PAGE_PHOTOS) return <div className="wrap narrow">{children}</div>
  return (
    <div className="wrap form-photo-grid">
      <figure className="form-photo">
        <img src={photo(name)} srcSet={`${photo(name, true)} 720w, ${photo(name)} 1920w`} sizes="(max-width: 980px) 100vw, 480px" alt={ALT[name]} />
        <figcaption>
          <b>Prefer to talk first?</b>
          <a href={contact.phoneUAEHref}><Phone size={17} /> UAE {contact.phoneUAE}</a>
          <a href={contact.phoneINHref}><Phone size={17} /> India {contact.phoneIN}</a>
          <a href={`mailto:${contact.email}`}><Mail size={17} /> {contact.email}</a>
        </figcaption>
      </figure>
      {children}
    </div>
  )
}
