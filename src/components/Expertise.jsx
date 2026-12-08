import { ArrowUpRight } from 'lucide-react'
import { expertise } from '../data/content'
import Eyebrow from './Eyebrow'
import Lines from './Lines'
import { url } from '../lib/url'

export default function Expertise() {
  return (
    <section className="expertise" id="expertise">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Eyebrow>What we do</Eyebrow>
            <Lines as="h2" className="h-lg" lines={['HR & recruitment experts', <span key="a" className="accent-ink">empowering your growth.</span>]} />
          </div>
          <p className="sec-lede" data-anim="fade">
            Specialist recruitment. Thoughtful HR strategy. One partner to help your business move forward, from a single critical hire to a complete people framework.
          </p>
        </div>

        <div className="exp-grid">
          {expertise.map((e) => (
            <a className="exp-card" href={url(e.href)} key={e.title} data-tilt data-spot data-cursor="Explore">
              <div className="exp-media" data-anim="clip">
                <img src={e.img} alt={e.alt} loading="lazy" data-parallax="6" />
              </div>
              <div className="exp-shade" />
              <div className="exp-body">
                <small>{e.no} / {e.kicker.toUpperCase()}</small>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
                <span className="exp-cta">Explore the service <i><ArrowUpRight size={18} /></i></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
