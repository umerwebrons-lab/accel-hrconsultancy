import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight } from 'lucide-react'
import { asset, pillars } from '../data/content'
import { url } from '../lib/url'
import Eyebrow from './Eyebrow'
import Lines from './Lines'

const STATEMENT =
  'Accel has been at the forefront of HR consultancy and recruitment services in Dubai since 2013. We connect talented professionals with leading companies across the UAE, building lasting partnerships that drive success for both employers and job seekers.'

export default function About({ more }) {
  const ref = useRef(null)
  const [active, setActive] = useState(0)

  // Words brighten one by one as the statement scrolls through the viewport.
  useGSAP(() => {
    const words = gsap.utils.toArray('.statement .w', ref.current)
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(words, { opacity: 0.16 }, {
        opacity: 1, ease: 'none', stagger: 0.05,
        scrollTrigger: { trigger: '.statement', start: 'top 80%', end: 'bottom 45%', scrub: true },
      })
      gsap.to('.about-badge', {
        y: -60, ease: 'none',
        scrollTrigger: { trigger: '.about-visual', start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.to('.about-mark', {
        rotate: 25, y: 40, ease: 'none',
        scrollTrigger: { trigger: '.about-visual', start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
  }, { scope: ref })

  return (
    <section className="about" id="about" ref={ref}>
      <div className="wrap about-grid">
        <div className="about-copy">
          <Eyebrow>About us</Eyebrow>
          <Lines as="h2" className="h-lg" lines={['12+ years of HR', 'excellence in India,', <span key="a" className="accent-ink">UAE and GCC.</span>]} />
          <p className="statement">
            {STATEMENT.split(' ').map((w, i) => <span className="w" key={i}>{w} </span>)}
          </p>

          {more && <p className="about-more"><a className="text-link" href={url('/about/')}>More about Accel <ArrowUpRight size={15} /></a></p>}

          <div className="pillars" data-anim="fade">
            <div className="pillar-tabs" role="tablist" aria-label="Vision, mission and values">
              {pillars.map((p, i) => (
                <button
                  key={p.key} role="tab" id={`pillar-tab-${i}`} aria-controls="pillar-panel"
                  aria-selected={active === i} className={active === i ? 'is-active' : ''}
                  onClick={() => setActive(i)}
                >
                  Our {p.key}
                </button>
              ))}
              <span className="pillar-ink" style={{ '--i': active }} aria-hidden="true" />
            </div>
            <div className="pillar-panel" role="tabpanel" id="pillar-panel" aria-labelledby={`pillar-tab-${active}`}>
              {pillars.map((p, i) => <p key={p.key} hidden={active !== i}>{p.text}</p>)}
            </div>
          </div>
        </div>

        <div className="about-visual">
          <div className="about-photo" data-anim="clip">
            <img src={asset('stock/team-collab.webp')} alt="Accel consultants collaborating with a client team" loading="lazy" data-parallax="7" />
          </div>
          <div className="about-photo about-photo--sm" data-anim="clip">
            <img src={asset('stock/advisory.webp')} alt="HR advisors in a relaxed client conversation" loading="lazy" data-parallax="8" />
          </div>
          <div className="about-badge">
            <strong>2013</strong>
            <span>Building meaningful partnerships since day one, in Dubai.</span>
          </div>
          <img className="about-mark" src={asset('brand/accel-mark.png')} alt="" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
