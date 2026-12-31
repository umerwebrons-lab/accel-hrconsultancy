import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { BookOpen, Brain, Briefcase, Circle, Compass, Cpu, Crosshair, FileCheck, FileSignature, Globe, Network, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { services } from '../data/content'
import ServiceTile from './ServiceTile'
import Eyebrow from './Eyebrow'
import Lines from './Lines'

const ICONS = { BookOpen, Brain, Briefcase, Compass, Cpu, Crosshair, FileCheck, FileSignature, Globe, Network, ShieldCheck, Sparkles, Users }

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
            <p>Thirteen specialist services, one accountable partner. From the first job brief to a fully restructured organisation.</p>
            <div className="svc-count" aria-hidden="true">
              <b>{String(idx).padStart(2, '0')}</b> / {String(services.length).padStart(2, '0')}
              <span className="svc-bar"><i /></span>
            </div>
          </div>
        </div>

        <div className="svc-viewport">
          <ul className="svc-track">
            {services.map((s, i) => <ServiceTile key={s.title} s={s} index={i} Icon={ICONS[s.icon] || Circle} />)}
          </ul>
        </div>
      </div>
    </section>
  )
}
