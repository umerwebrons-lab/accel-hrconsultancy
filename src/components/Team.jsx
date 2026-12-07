import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { leadership, team } from '../data/content'
import Eyebrow from './Eyebrow'
import Lines from './Lines'

export default function Team() {
  const rail = useRef(null)
  const drag = useRef({ down: false, x: 0, left: 0, moved: false })

  const scrollBy = (d) => {
    const el = rail.current
    const card = el.querySelector('.member')
    el.scrollBy({ left: d * (card ? card.offsetWidth + 20 : 300) * 2, behavior: 'smooth' })
  }
  const onDown = (e) => {
    if (e.pointerType !== 'mouse') return
    drag.current = { down: true, x: e.clientX, left: rail.current.scrollLeft, moved: false }
    rail.current.classList.add('is-drag')
  }
  const onMove = (e) => {
    const d = drag.current
    if (!d.down) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 4) d.moved = true
    rail.current.scrollLeft = d.left - dx
  }
  const onUp = () => {
    drag.current.down = false
    rail.current?.classList.remove('is-drag')
  }

  return (
    <section className="team" id="team">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Eyebrow>Our team</Eyebrow>
            <Lines as="h2" className="h-lg" lines={['Meet the leadership', <span key="a" className="accent-ink">of Accel.</span>]} />
          </div>
          <p className="sec-lede" data-anim="fade">
            Seasoned HR professionals, recruiters and industry experts dedicated to tailored human resource solutions. Their commitment to integrity, efficiency and personalized service makes them a trusted partner for people-first workplaces.
          </p>
        </div>

        <div className="leaders" data-anim="stagger">
          {leadership.map((m, i) => (
            <figure className="leader" key={m.name} data-tilt>
              <div className="leader-photo">
                <img src={m.img} alt={`${m.name}, ${m.role} at Accel HR Consultants`} loading="lazy" />
              </div>
              <figcaption>
                <span className="leader-no">0{i + 1}</span>
                <div><h3>{m.name}</h3><p>{m.role}</p></div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="team-bar" data-anim="fade">
          <h3>The people behind every placement</h3>
          <div className="tm-nav">
            <button onClick={() => scrollBy(-1)} aria-label="Scroll team left"><ArrowLeft size={18} /></button>
            <button onClick={() => scrollBy(1)} aria-label="Scroll team right"><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>

      <div
        className="team-rail" ref={rail} tabIndex={0} data-cursor="Drag" aria-label="Accel team members"
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={onUp}
      >
        <ul data-anim="stagger">
          {team.map((m) => (
            <li className="member" key={m.name}>
              <div className="member-photo">
                <img src={m.img} alt={`${m.name}, ${m.role}`} loading="lazy" draggable="false" />
              </div>
              <h4>{m.name}</h4>
              <p>{m.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
