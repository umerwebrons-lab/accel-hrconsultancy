import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { stats } from '../data/content'

export default function Stats({ items = stats }) {
  const ref = useRef(null)

  useGSAP(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    gsap.utils.toArray('.stat-num b', ref.current).forEach((el) => {
      const end = Number(el.dataset.value)
      if (reduced) { el.textContent = end.toLocaleString('en-US'); return }
      const o = { v: 0 }
      gsap.to(o, {
        v: end, duration: 2.4, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' },
        onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('en-US') },
      })
    })
    if (!reduced) {
      gsap.from('.stat-line', {
        scaleX: 0, transformOrigin: 'left', duration: 1.6, ease: 'expo.inOut', stagger: 0.1,
        scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      })
    }
  }, { scope: ref })

  return (
    <section className="stats" ref={ref} aria-label="Accel in numbers">
      <div className="grain" />
      <div className="wrap stats-grid" data-anim="stagger">
        {items.map((s) => (
          <div className="stat" key={s.label}>
            <span className="stat-line" />
            <div className="stat-num"><b data-value={s.value}>0</b><i>{s.suffix}</i></div>
            <p>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
