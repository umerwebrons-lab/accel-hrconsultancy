import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight, BookOpen, Brain, Briefcase, Circle, Compass, Cpu, Crosshair, FileCheck, Globe, Network, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { services } from '../data/content'
import { ALT, photo } from '../data/photos'
import Eyebrow from './Eyebrow'
import Lines from './Lines'
import { url } from '../lib/url'

// Fill and text colours per card: the text shade keeps small labels readable on a light tint.
const ACCENTS = [['#0079c1', '#04508a'], ['#168bdf', '#0c5f9e'], ['#0b9aa8', '#06707b'], ['#4a62e8', '#2f43b8']]
const ICONS = { BookOpen, Brain, Briefcase, Compass, Cpu, Crosshair, FileCheck, Globe, Network, ShieldCheck, Sparkles, Users }

export function ServiceCardBody({ s, no, Icon, heading: Heading }) {
  const name = s.href.split('/')[2]
  return (
    <>
      <div className="svc-photo">
        <img src={photo(name, true)} alt={ALT[name]} loading="lazy" width="720" height="480" />
        <span className="svc-no">{String(no).padStart(2, '0')}</span>
      </div>
      <div className="svc-body">
        <span className="svc-icon"><Icon size={22} strokeWidth={1.6} /></span>
        <span className="svc-tag">{s.tag}</span>
        <Heading>{s.title}</Heading>
        <p>{s.text}</p>
        <a className="svc-link" href={url(s.href)}>Learn more<span className="sr-only"> about {s.title}</span> <ArrowUpRight size={16} /></a>
      </div>
    </>
  )
}

export default function Services() {
  const ref = useRef(null)
  const [idx, setIdx] = useState(1)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    // Must match the .services media query in global.css.
    mm.add('(min-width: 1000px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)', () => {
      const track = ref.current.querySelector('.svc-track')
      const distance = () => track.scrollWidth - track.parentElement.clientWidth
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current.querySelector('.svc-pin'),
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => setIdx(Math.min(services.length, Math.max(1, Math.round(self.progress * (services.length - 1)) + 1))),
        },
      })
      tl.to(track, { x: () => -distance(), ease: 'none' })
        .to('.svc-bar i', { scaleX: 1, ease: 'none' }, 0)
      // Cards tilt in as they travel across the viewport.
      gsap.utils.toArray('.svt', ref.current).forEach((card) => {
        gsap.fromTo(card, { rotateY: -14, z: -60, autoAlpha: 0.35 }, {
          rotateY: 0, z: 0, autoAlpha: 1, ease: 'power2.out',
          scrollTrigger: { trigger: card, containerAnimation: tl, start: 'left 100%', end: 'left 62%', scrub: true },
        })
      })
    })
  }, { scope: ref })

  return (
    <section className="services" id="services" ref={ref}>
      <div className="svc-pin">
        <div className="wrap svc-head">
          <div>
            <Eyebrow>Services we offer</Eyebrow>
            <Lines as="h2" className="h-lg" lines={['Tailored HR solutions', <span key="a" className="accent-ink">for every business need.</span>]} />
          </div>
          <div className="svc-meta" data-anim="fade">
            <p>Twelve specialist services, one accountable partner. From the first job brief to a fully restructured organisation.</p>
            <div className="svc-count" aria-hidden="true">
              <b>{String(idx).padStart(2, '0')}</b> / {String(services.length).padStart(2, '0')}
              <span className="svc-bar"><i /></span>
            </div>
          </div>
        </div>

        <div className="svc-viewport">
          <ul className="svc-track">
            {services.map((s, i) => {
              const Icon = ICONS[s.icon] || Circle
              const [accent, ink] = ACCENTS[i % ACCENTS.length]
              return (
                <li className="svt" key={s.title} style={{ '--accent': accent, '--ink-accent': ink }} data-spot>
                  <div className="svt-top">
                    <span className="svt-icon"><Icon size={26} strokeWidth={1.6} /></span>
                    <span className="svt-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <span className="svt-tag">{s.tag}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <a className="svt-link" href={url(s.href)}>
                    <span>Learn more<span className="sr-only"> about {s.title}</span></span>
                    <i className="svt-arrow" aria-hidden="true"><ArrowUpRight size={17} /></i>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
