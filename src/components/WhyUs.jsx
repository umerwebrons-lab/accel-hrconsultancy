import { Check } from 'lucide-react'
import { asset, reasons } from '../data/content'
import Eyebrow from './Eyebrow'
import Lines from './Lines'

export default function WhyUs() {
  return (
    <section className="why" id="why">
      <div className="grain" />
      <div className="wrap why-grid">
        <div className="why-visual">
          <div className="why-photo" data-anim="clip">
            <img src={asset('stock/gcc-professional.webp')} alt="Professional in traditional Emirati dress walking through Dubai" loading="lazy" data-parallax="8" />
          </div>
          <div className="why-float" data-anim="fade">
            <span>Cost effective</span>
            <strong>75%</strong>
            <small>Save 75% with premium, fully legal and transparent hiring.</small>
          </div>
        </div>

        <div className="why-copy">
          <Eyebrow light>Why Accel</Eyebrow>
          <Lines as="h2" className="h-lg" lines={['Why we’re the UAE’s', <span key="a" className="accent">preferred HR partner.</span>]} />
          <p className="why-lede" data-anim="fade">
            Companies trust Accel because we deliver results with speed, accuracy, and professionalism. Our in-depth industry expertise and personalized service make us a go-to recruitment service in Dubai and the UAE.
          </p>
          <ul className="why-list" data-anim="stagger">
            {reasons.map((r) => (
              <li key={r.title} data-spot>
                <span className="why-check"><Check size={16} strokeWidth={2.4} /></span>
                <div><b>{r.title}</b><small>{r.note}</small></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
