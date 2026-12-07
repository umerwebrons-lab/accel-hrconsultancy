import { MapPin, Phone } from 'lucide-react'
import { asset, countries, offices } from '../data/content'
import Eyebrow from './Eyebrow'
import Lines from './Lines'

export default function Global() {
  return (
    <section className="global" id="global">
      <div className="global-bg" aria-hidden="true">
        <img src={asset('stock/dubai-skyline.webp')} alt="" loading="lazy" data-parallax="10" />
      </div>
      <div className="global-shade" />

      <div className="global-marquee" aria-hidden="true">
        <div className="gm-track">
          {[0, 1].map((k) => (
            <span key={k}>{countries.map((c) => <em key={c}>{c}<i>✦</i></em>)}</span>
          ))}
        </div>
      </div>

      <div className="wrap global-grid">
        <div className="global-copy">
          <Eyebrow light>Our global footprint</Eyebrow>
          <Lines as="h2" className="h-lg" lines={['Rooted in Dubai.', <span key="a" className="accent">Delivering across 17 countries.</span>]} />
          <p data-anim="fade">
            We have successfully delivered HR projects and recruitment services across the GCC, Asia, Africa, Europe and the Americas, helping companies scale globally.
          </p>
          <ul className="country-chips" data-anim="stagger" aria-label="Countries we have delivered in">
            {countries.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>

        <div className="offices" data-anim="stagger">
          {offices.map((o) => (
            <article className="office" key={o.title} data-spot>
              <header>
                <img src={o.flag} alt="" width="34" height="34" loading="lazy" />
                <div><small>{o.city}</small><h3>{o.title}</h3></div>
              </header>
              <p><MapPin size={16} /> {o.address}</p>
              <a href={o.phoneHref}><Phone size={16} /> {o.phone}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
