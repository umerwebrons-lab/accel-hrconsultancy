import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { clients } from '../data/content'
import Eyebrow from './Eyebrow'
import Lines from './Lines'

function Row({ items, reverse }) {
  return (
    <div className={`marquee ${reverse ? 'marquee--rev' : ''}`}>
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <ul className="marquee-list" key={k} aria-hidden={k === 1}>
            {items.map((c, i) => (
              <li className="logo-chip" key={i}>
                <img src={c.src} alt={k === 0 && c.name !== 'Client' ? c.name : ''} loading="lazy" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

export default function Clients() {
  const ref = useRef(null)
  const half = Math.ceil(clients.length / 2)

  // Scroll velocity nudges the marquees: faster scrolling, faster logos.
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tracks = gsap.utils.toArray('.marquee-track', ref.current)
    const tweens = tracks.map((t, i) =>
      gsap.fromTo(t, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 48, ease: 'none', repeat: -1 }),
    )
    let boost = 0
    let base = 1
    let speed = 1
    const st = ScrollTrigger.create({
      trigger: ref.current, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => { boost = Math.max(boost, Math.min(Math.abs(self.getVelocity()) / 350, 6)) },
    })
    const tick = () => {
      boost *= 0.93
      speed += (base + boost - speed) * 0.12
      tweens.forEach((tw) => tw.timeScale(speed))
    }
    gsap.ticker.add(tick)
    const el = ref.current
    const slow = () => { base = 0.15 }
    const play = () => { base = 1 }
    el.addEventListener('pointerenter', slow)
    el.addEventListener('pointerleave', play)
    return () => {
      st.kill()
      gsap.ticker.remove(tick)
      el.removeEventListener('pointerenter', slow)
      el.removeEventListener('pointerleave', play)
    }
  }, { scope: ref })

  return (
    <section className="clients" id="clients" ref={ref}>
      <div className="wrap clients-head">
        <Eyebrow>Some of our clients</Eyebrow>
        <Lines as="h2" className="h-md" lines={['Trusted by industry leaders', 'across UAE & GCC.']} />
      </div>
      <Row items={clients.slice(0, half)} />
      <Row items={clients.slice(half)} reverse />
    </section>
  )
}
