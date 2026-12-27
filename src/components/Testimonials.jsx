import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { testimonials } from '../data/content'
import Eyebrow from './Eyebrow'
import Lines from './Lines'

const DURATION = 8

const initials = (name) => name.replace(/^(Mr\.|Ms\.)\s*/, '').split(' ').map((x) => x[0]).join('').slice(0, 2)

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
    gsap.fromTo('.tm-quote.is-on .w', { autoAlpha: 0, y: 14, filter: 'blur(6px)' }, {
      autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out', stagger: 0.012,
    })
  }, { scope: ref, dependencies: [i] })

  return (
    <section className="testimonials" id="testimonials" ref={ref}>
      <div className="wrap">
        <div
          className="tm-panel" data-anim="fade" data-spot
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => setHold(false)}
          onFocus={(e) => e.target.matches(':focus-visible') && setHold(true)} onBlur={() => setHold(false)}
        >
          <div className="tm-side">
            <Eyebrow>Testimonials</Eyebrow>
            <Lines as="h2" className="h-lg" lines={['Read what clients say', <span key="a" className="accent">about our work.</span>]} />
            <div className="tm-people" role="group" aria-label="Choose testimonial">
              {testimonials.map((x, k) => (
                <button
                  key={x.name} type="button" aria-pressed={k === i} aria-label={`Testimonial from ${x.name}, ${x.org}`}
                  className={`tm-pick ${k === i ? 'is-active' : ''}`} onClick={() => setI(k)}
                >
                  <span className="tm-avatar" aria-hidden="true">{initials(x.name)}</span>
                  <span className="tm-pick-text"><b>{x.name}</b><small>{x.org}</small></span>
                  <i className="tm-progress" aria-hidden="true" style={{ animationDuration: `${DURATION}s`, animationPlayState: hold || !inView ? 'paused' : 'running' }} key={k === i ? `a${i}` : k} />
                </button>
              ))}
            </div>
          </div>

          <div className="tm-card">
            <div className="tm-top">
              <span className="tm-mark" aria-hidden="true"><Quote size={26} fill="currentColor" strokeWidth={0} /></span>
              <div className="tm-nav">
                <span className="tm-count"><b>{String(i + 1).padStart(2, '0')}</b> / {String(n).padStart(2, '0')}</span>
                <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial"><ArrowLeft size={18} /></button>
                <button type="button" onClick={() => go(1)} aria-label="Next testimonial"><ArrowRight size={18} /></button>
              </div>
            </div>
            {/* All quotes share one grid cell, so the card keeps the height of the longest and never jumps. */}
            <div className="tm-quotes" aria-live="polite">
              {testimonials.map((x, q) => (
                <figure className={`tm-item ${q === i ? 'is-on' : ''}`} key={x.name}>
                  <blockquote className={`tm-quote ${q === i ? 'is-on' : ''}`}>
                    {q === i ? x.quote.split(' ').map((w, k) => <span className="w" key={`${i}-${k}`}>{w} </span>) : x.quote}
                  </blockquote>
                  <figcaption className="tm-person">
                    <span className="tm-avatar" aria-hidden="true">{initials(x.name)}</span>
                    <span><b>{x.name}</b><small>{[x.role, x.org].filter(Boolean).join(' · ')}</small></span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
