import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { asset } from '../data/content'

// Oversized kinetic type band: drifts on its own, speeds up and leans with scroll velocity.
export default function Band({ words, dark = false, reverse = false }) {
  const ref = useRef(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const track = ref.current.querySelector('.band-track')
    const loop = gsap.fromTo(track, { xPercent: reverse ? -50 : 0 }, { xPercent: reverse ? 0 : -50, duration: 38, ease: 'none', repeat: -1 })
    const skewTo = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3.out' })
    let boost = 0
    const st = ScrollTrigger.create({
      trigger: ref.current, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => {
        const v = self.getVelocity()
        boost = Math.min(Math.abs(v) / 300, 7)
        skewTo(gsap.utils.clamp(-12, 12, v / -180))
      },
    })
    const tick = () => {
      boost *= 0.92
      loop.timeScale(1 + boost)
      if (boost < 0.05) skewTo(0)
    }
    gsap.ticker.add(tick)
    return () => { st.kill(); gsap.ticker.remove(tick) }
  }, { scope: ref })

  const row = words.map((w, i) => (
    <span className="band-item" key={i}>
      <em className={i % 2 ? 'is-outline' : ''}>{w}</em>
      <img src={asset('brand/accel-mark.png')} alt="" />
    </span>
  ))

  return (
    <div className={`band ${dark ? 'band--dark' : ''}`} ref={ref} aria-hidden="true">
      <div className="band-track">
        <div className="band-row">{row}</div>
        <div className="band-row">{row}</div>
      </div>
    </div>
  )
}
