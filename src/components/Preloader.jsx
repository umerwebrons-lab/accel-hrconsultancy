import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { asset } from '../data/content'
import { prefersReducedMotion, stopScroll } from '../hooks/smooth'

const WORD = 'ACCEL'

// Brand intro: the mark settles in, a counter runs, then the curtain lifts.
export default function Preloader({ onDone }) {
  const ref = useRef(null)
  const num = useRef(null)
  const [gone, setGone] = useState(false)

  useGSAP(() => {
    if (prefersReducedMotion() || document.documentElement.classList.contains('no-intro')) { setGone(true); onDone(); return }
    try { sessionStorage.setItem('accel-intro', '1') } catch { /* private mode */ }
    stopScroll(true)
    window.scrollTo(0, 0)
    const counter = { v: 0 }
    const loaded = new Promise((res) => {
      if (document.readyState === 'complete') res()
      else window.addEventListener('load', res, { once: true })
      setTimeout(res, 3500)
    })
    let introDone
    const introFinished = new Promise((r) => { introDone = r })
    gsap.timeline({ onComplete: () => introDone() })
      .fromTo('.pl-mark', { scale: 0.55, rotate: -25, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 1.2, ease: 'expo.out' })
      .from('.pl-word span', { yPercent: 120, duration: 0.9, stagger: 0.06, ease: 'expo.out' }, 0.25)
      .from('.pl-tag', { autoAlpha: 0, y: 10, duration: 0.7 }, 0.6)
      .to(counter, {
        v: 100, duration: 1.7, ease: 'power2.inOut',
        onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(counter.v)).padStart(3, '0') },
      }, 0)
      .to('.pl-bar i', { scaleX: 1, duration: 1.7, ease: 'power2.inOut' }, 0)

    let exited = false
    const exit = () => {
      if (exited) return
      exited = true
      gsap.timeline()
        .to('.pl-inner', { autoAlpha: 0, y: -40, duration: 0.6, ease: 'power3.in' })
        .add(() => onDone(), '-=0.1')
        .to(ref.current, { clipPath: 'ellipse(150% 0% at 50% 0%)', duration: 1.25, ease: 'expo.inOut' }, '-=0.15')
        .add(() => { stopScroll(false); setGone(true) })
    }
    // Lift once the intro has played and the page's assets are ready; never hold longer than 6s.
    Promise.all([loaded, introFinished]).then(exit)
    const failsafe = setTimeout(exit, 6000)
    return () => clearTimeout(failsafe)
  }, { scope: ref })

  if (gone) return null
  return (
    <div className="preloader" ref={ref} aria-hidden="true">
      <div className="pl-inner">
        <img className="pl-mark" src={asset('brand/accel-mark.png')} alt="" />
        <div className="pl-word">{WORD.split('').map((c, i) => <span key={i}>{c}</span>)}</div>
        <p className="pl-tag">People. Potential. Accelerated.</p>
      </div>
      <div className="pl-foot">
        <span>HR CONSULTANTS · DUBAI · SINCE 2013</span>
        <span className="pl-bar"><i /></span>
        <b ref={num}>000</b>
      </div>
    </div>
  )
}
