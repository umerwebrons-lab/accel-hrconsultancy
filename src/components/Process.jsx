import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { asset, process } from '../data/content'
import Eyebrow from './Eyebrow'
import Lines from './Lines'

const PHOTOS = [
  { src: 'stock/hr-consulting.webp', alt: 'Consultants analysing hiring goals with a client' },
  { src: 'stock/team-collab.webp', alt: 'Recruiters screening a shortlist together' },
  { src: 'stock/interview.webp', alt: 'Candidate interview and assessment' },
  { src: 'stock/agreement.webp', alt: 'Handshake as a placement is confirmed' },
]

export default function Process() {
  const ref = useRef(null)
  const [step, setStep] = useState(0)

  useGSAP(() => {
    const steps = gsap.utils.toArray('.step', ref.current)
    steps.forEach((el, i) => {
      ScrollTrigger.create({
        trigger: el, start: 'top 60%', end: 'bottom 60%',
        onToggle: (self) => self.isActive && setStep(i),
      })
    })
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.process-rail i', { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '.steps', start: 'top 60%', end: 'bottom 60%', scrub: true },
      })
    })
  }, { scope: ref })

  return (
    <section className="process" id="process" ref={ref}>
      <div className="wrap process-grid">
        <div className="process-sticky">
          <Eyebrow>Our process</Eyebrow>
          <Lines as="h2" className="h-lg" lines={['How our recruitment', <span key="a" className="accent-ink">process works.</span>]} />
          <div className="process-frame" data-anim="fade">
            {PHOTOS.map((p, i) => (
              <img key={p.src} src={asset(p.src)} alt={p.alt} loading="lazy" className={i === step ? 'is-on' : ''} />
            ))}
            <div className="process-frame-tag">
              <b>{process[step].no}</b>
              <span>{process[step].title}</span>
            </div>
          </div>
        </div>

        <div className="steps-wrap">
          <span className="process-rail" aria-hidden="true"><i /></span>
          <ol className="steps">
            {process.map((p, i) => (
              <li className={`step ${i === step ? 'is-active' : ''} ${i < step ? 'is-done' : ''}`} key={p.no}>
                <span className="step-no">{p.no}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
