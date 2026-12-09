import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { testimonials } from '../data/content'
import Eyebrow from './Eyebrow'
import Lines from './Lines'

const DURATION = 8

export default function Testimonials() {
  const ref = useRef(null)
  const [i, setI] = useState(0)
  const [hold, setHold] = useState(false)
  const [inView, setInView] = useState(false)
  const n = testimonials.length
  const go = useCallback((d) => setI((v) => (v + d + n) % n), [n])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (hold || !inView) return
    const id = setTimeout(() => go(1), DURATION * 1000)
    return () => clearTimeout(id)
  }, [i, hold, inView, go])

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo('.tm-quote:not([hidden]) .w', { autoAlpha: 0, y: 14, filter: 'blur(6px)' }, {
      autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out', stagger: 0.012,
    })
    gsap.fromTo('.tm-person', { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.8, delay: 0.3, ease: 'power3.out' })
  }, { scope: ref, dependencies: [i] })

  const t = testimonials[i]

  return (
    <section className="testimonials" id="testimonials" ref={ref}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Eyebrow>Testimonials</Eyebrow>
            <Lines as="h2" className="h-lg" lines={['Read what clients say', <span key="a" className="accent-ink">about our work.</span>]} />
          </div>
          <div className="tm-nav" data-anim="fade">
            <button onClick={() => go(-1)} aria-label="Previous testimonial"><ArrowLeft size={18} /></button>
            <span className="tm-count"><b>{String(i + 1).padStart(2, '0')}</b> / {String(n).padStart(2, '0')}</span>
            <button onClick={() => go(1)} aria-label="Next testimonial"><ArrowRight size={18} /></button>
          </div>
        </div>

        <div
          className="tm-card" data-anim="fade" data-spot
          onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}
          onFocus={() => setHold(true)} onBlur={() => setHold(false)}
        >
          <span className="tm-mark" aria-hidden="true">“</span>
          <div className="tm-quotes" aria-live="polite">
            {testimonials.map((x, q) => (
              <blockquote className="tm-quote" key={x.name} hidden={q !== i}>
                {q === i ? x.quote.split(' ').map((w, k) => <span className="w" key={`${i}-${k}`}>{w} </span>) : <>{x.quote} <cite>{x.name}, {x.role}, {x.org}</cite></>}
              </blockquote>
            ))}
          </div>
          <div className="tm-foot">
            <div className="tm-person">
              <span className="tm-avatar" aria-hidden="true">{t.name.replace(/^(Mr\.|Ms\.)\s*/, '').split(' ').map((x) => x[0]).join('').slice(0, 2)}</span>
              <div><b>{t.name}</b><small>{t.role} · {t.org}</small></div>
            </div>
            <div className="tm-bars" role="tablist" aria-label="Choose testimonial">
              {testimonials.map((x, k) => (
                <button
                  key={x.name} role="tab" aria-selected={k === i} aria-label={`Testimonial from ${x.name}`}
                  className={`${k === i ? 'is-active' : ''} ${k < i ? 'is-past' : ''}`} onClick={() => setI(k)}
                >
                  <i style={{ animationDuration: `${DURATION}s`, animationPlayState: hold || !inView ? 'paused' : 'running' }} key={k === i ? `a${i}` : k} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
