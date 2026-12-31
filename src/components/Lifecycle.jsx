import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight, Compass, ShieldCheck, Plane, Layers } from 'lucide-react'
import { url } from '../lib/url'
import { prefersReducedMotion, scrollToTarget } from '../hooks/smooth'
import Eyebrow from './Eyebrow'
import Lines from './Lines'

// Four chapters, each built from services Accel already offers.
const CHAPTERS = [
  {
    key: 'find', label: 'Find', Icon: Compass, title: 'Find people worth meeting.',
    text: 'Permanent, contract and mass hiring, plus headhunting for the senior roles that never reach a job board. We search wider than the people already looking.',
    outcome: 'A shortlist you can trust.',
    links: [['Recruitment', '/services/recruitment/'], ['Headhunting', '/services/headhunting/'], ['Manpower', '/services/manpower/'], ['EOR', '/services/employer-of-record/']],
  },
  {
    key: 'assess', label: 'Assess', Icon: ShieldCheck, title: 'Know before you make the offer.',
    text: 'Psychometric assessments show how someone works, and reference checks confirm where they have been. You decide with evidence, not a first impression.',
    outcome: 'Fewer surprises after day one.',
    links: [['Psychometric assessments', '/services/psychometric-assessments/'], ['Reference checks', '/services/employee-reference-check/']],
  },
  {
    key: 'bring', label: 'Bring in', Icon: Plane, title: 'Get them started the right way.',
    text: 'Hiring from abroad means sourcing, documents and a move to a new country. We run it end to end, then orient the new joiner so they arrive ready to work.',
    outcome: 'A new hire who settles in fast.',
    links: [['International recruitment', '/services/international-recruitment/'], ['Orientation program', '/services/orientation-program/']],
  },
  {
    key: 'keep', label: 'Retain', Icon: Layers, title: 'Build the framework that keeps them.',
    text: 'Clear policies, a handbook people actually read, the right HR system, and a structure that can grow. Good people stay where the basics are done well.',
    outcome: 'A team that stays and grows.',
    links: [['Policies & procedures', '/services/policies-procedures/'], ['Employee handbook', '/services/employee-handbook/'], ['HRMS consulting', '/services/hrms-consulting/'], ['Restructuring', '/services/organization-restructuring/']],
  },
]

// ---------- Dot field ----------
// One set of dots. Each chapter gives every dot a position, a size and a highlight,
// and the dots glide from one arrangement to the next as the visitor scrolls.
const N = 900
const rand = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646 })()
const delay = Array.from({ length: N }, () => rand())
const tau = Math.PI * 2

function shapes() {
  const find = [], assess = [], bring = [], keep = []
  for (let i = 0; i < N; i++) {
    // 1. A crowd, with one small group standing out.
    const a = rand() * tau, r = Math.sqrt(rand()) * 0.95
    const x = Math.cos(a) * r, y = Math.sin(a) * r
    const near = Math.hypot(x - 0.28, y + 0.22) < 0.2
    find.push([x, y, near ? 1.5 : 0.75 + rand() * 0.6, near ? 1 : 0])

    // 2. Concentric rings, like a lens, with one sector lit.
    const ring = i % 3, rr = 0.34 + ring * 0.28 + (rand() - 0.5) * 0.035
    const ta = (i / N) * tau * 3 + ring
    const lit = Math.cos(ta - 0.9) > 0.9
    assess.push([Math.cos(ta) * rr, Math.sin(ta) * rr, lit ? 1.45 : 0.8 + rand() * 0.45, lit ? 1 : 0])

    // 3. A route curving from one side of the map to the other.
    const p = rand(), cx = -0.9 + p * 1.8, cy = 0.55 - Math.sin(p * Math.PI) * 1.05 + (p - 0.5) * -0.15
    const spread = 0.07 + 0.05 * Math.sin(p * Math.PI)
    const head = p > 0.9
    bring.push([cx + (rand() - 0.5) * spread, cy + (rand() - 0.5) * spread, head ? 1.45 : 0.7 + p * 0.7, head ? 1 : 0])

    // 4. Columns that rise, left to right.
    const col = i % 7, h = 0.28 + col * 0.13
    const t = rand()
    const ky = 0.85 - t * h * 1.7
    keep.push([-0.84 + col * 0.28 + (rand() - 0.5) * 0.17, ky, t > 0.94 ? 1.4 : 0.8 + rand() * 0.4, t > 0.94 ? 1 : 0])
  }
  return [find, assess, bring, keep]
}

const ease = (t) => t * t * (3 - 2 * t)
const clamp = (v) => Math.min(1, Math.max(0, v))

export default function Lifecycle() {
  const root = useRef(null)
  const canvas = useRef(null)
  const draw = useRef(() => {})
  const set = useRef(null)
  const [active, setActive] = useState(0)

  // Canvas drawing: position is a function of how far through the chapters the visitor is (0 to 3).
  useEffect(() => {
    const c = canvas.current
    const ctx = c.getContext('2d')
    set.current = shapes()
    let w = 0, h = 0, pos = 0
    const paint = (f) => {
      pos = f
      const i = Math.min(2, Math.floor(f)), m = f - i
      const A = set.current[i], B = set.current[Math.min(3, i + 1)]
      ctx.clearRect(0, 0, w, h)
      const s = Math.min(w, h) * 0.5
      for (let k = 0; k < N; k++) {
        const e = ease(clamp((m - delay[k] * 0.45) / 0.55))
        const a = A[k], b = B[k]
        const x = w / 2 + (a[0] + (b[0] - a[0]) * e) * s
        const y = h / 2 + (a[1] + (b[1] - a[1]) * e) * s
        const size = (a[2] + (b[2] - a[2]) * e) * (w > 500 ? 1.5 : 1.15)
        const hot = a[3] + (b[3] - a[3]) * e
        ctx.fillStyle = hot > 0.5 ? `rgba(191,234,255,${0.7 + hot * 0.3})` : `rgba(111,203,255,${0.28 + size * 0.14})`
        ctx.beginPath(); ctx.arc(x, y, size, 0, tau); ctx.fill()
      }
    }
    const fit = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2)
      w = c.clientWidth; h = c.clientHeight
      c.width = w * d; c.height = h * d
      ctx.setTransform(d, 0, 0, d, 0, 0)
      paint(pos)
    }
    draw.current = paint
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(c)
    return () => ro.disconnect()
  }, [])

  useGSAP(() => {
    const reduce = prefersReducedMotion()
    const items = gsap.utils.toArray('.cyc-chapter')
    const fills = gsap.utils.toArray('.cyc-fill')
    // Overall position: 0 = middle of chapter one, 3 = middle of chapter four.
    ScrollTrigger.create({
      trigger: '.cyc-chapters', start: 'top 55%', end: 'bottom 55%',
      onUpdate: (self) => {
        let f = self.progress * 4 - 0.5
        f = Math.min(3, Math.max(0, f))
        draw.current(reduce ? Math.round(f) : f)
        setActive(Math.min(3, Math.floor(self.progress * 4)))
      },
    })
    // Each index underline fills while its chapter is on screen.
    items.forEach((el, i) => {
      ScrollTrigger.create({
        trigger: el, start: 'top 60%', end: 'bottom 60%',
        onUpdate: (self) => { fills[i].style.setProperty('--p', self.progress.toFixed(3)) },
        onLeaveBack: () => fills[i].style.setProperty('--p', 0),
        onLeave: () => fills[i].style.setProperty('--p', 1),
      })
    })
    if (!reduce) {
      items.forEach((el) => gsap.from(el.querySelectorAll('.cyc-reveal'), {
        y: 40, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08,
        scrollTrigger: { trigger: el, start: 'top 72%' },
      }))
    }
  }, { scope: root })

  const go = (i) => scrollToTarget(`#cyc-${CHAPTERS[i].key}`, { offset: -Math.round(window.innerHeight * 0.18) })

  return (
    <section className="cycle" id="lifecycle" ref={root}>
      <div className="wrap">
        <header className="cyc-head">
          <Eyebrow>One partner, start to finish</Eyebrow>
          <Lines as="h2" className="h-lg" lines={['The whole hire,', <span key="a" className="accent-ink">not just the first step.</span>]} />
        </header>
      </div>
      <div className="wrap cyc-grid">
        <div className="cyc-side">
          <div className="cyc-panel">
            <canvas ref={canvas} aria-hidden="true" />
            <div className="cyc-tag" aria-hidden="true">
              <b>{String(active + 1).padStart(2, '0')}</b>
              <span key={active}>{CHAPTERS[active].label}</span>
            </div>
          </div>
          <nav className="cyc-index" aria-label="The Accel hiring lifecycle">
            <ol>
              {CHAPTERS.map((c, i) => (
                <li key={c.key}>
                  <a href={`#cyc-${c.key}`} className={i === active ? 'is-active' : ''} aria-current={i === active ? 'step' : undefined}
                    onClick={(e) => { e.preventDefault(); go(i) }}>
                    <small>{String(i + 1).padStart(2, '0')}</small>
                    <span>{c.label}</span>
                    <i className="cyc-fill" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <div className="cyc-chapters">
          {CHAPTERS.map(({ key, Icon, title, text, outcome, links }, i) => (
            <article className="cyc-chapter" id={`cyc-${key}`} key={key}>
              <span className="cyc-icon cyc-reveal"><Icon size={26} strokeWidth={1.6} /></span>
              <p className="cyc-no cyc-reveal">Step {i + 1} of 4</p>
              <h3 className="cyc-reveal">{title}</h3>
              <p className="cyc-text cyc-reveal">{text}</p>
              <ul className="cyc-links cyc-reveal">
                {links.map(([label, href]) => (
                  <li key={href}><a href={url(href)}>{label} <ArrowUpRight size={14} /></a></li>
                ))}
              </ul>
              <p className="cyc-out cyc-reveal"><i aria-hidden="true" />{outcome}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
