import { ArrowUpRight, Building2, UserSearch } from 'lucide-react'
import { expertise } from '../data/content'
import Eyebrow from './Eyebrow'
import Lines from './Lines'
import { url } from '../lib/url'

const ICONS = { Building2, UserSearch }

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

        <div className="exp-grid" data-anim="stagger">
          {expertise.map((e) => {
            const Icon = ICONS[e.icon]
            return (
              <div className="xc-wrap" key={e.title}>
                <a className="xc" href={url(e.href)} data-tilt data-spot data-cursor="Explore">
                  <span className="xc-art" aria-hidden="true">
                    <i /><i /><i />
                    <span className="xc-emblem"><Icon size={34} strokeWidth={1.5} /></span>
                  </span>
                  <span className="xc-no" aria-hidden="true">{e.no}</span>
                  <small className="xc-kicker">{e.kicker}</small>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                  <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <span className="xc-cta">Explore the service <i><ArrowUpRight size={17} /></i></span>
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
