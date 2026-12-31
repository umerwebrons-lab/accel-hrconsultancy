import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react'
import { asset, leadership, team } from '../data/content'
import { prefersReducedMotion, scrollToTarget } from '../hooks/smooth'
import Magnetic from './Magnetic'

const CHAPTERS = ['People', 'Connection', 'Potential']
const CHAPTER_AT = [0, 0.5, 0.97]

// Real Accel people orbit chapter two: "Great people."
const byName = Object.fromEntries([...leadership, ...team].map((p) => [p.name, p]))
const FACES = ['Yash Sainani', 'Ankur', 'Muskaan Jethmalani', 'Evita', 'Kiran', 'Isha Pandey', 'Rupesh Udamle', 'Amandeep Kaur'].map((n) => byName[n])
const FACE_POS = [
  [10, 20, 1.1], [24, 78, 0.8], [6, 54, 0.7], [33, 14, 0.6],
  [88, 22, 1], [76, 82, 0.9], [93, 58, 0.7], [66, 12, 0.6],
]

const split = (text) => text.split('').map((c, i) => <span className="ch" key={i}>{c}</span>)

export default function Hero({ ready = true }) {
  const root = useRef(null)
  const canvas = useRef(null)
  const st = useRef(null)
  const intro = useRef(null)
  const pausedRef = useRef(prefersReducedMotion())
  const mouse = useRef({ x: -9999, y: -9999 })
  const [chapter, setChapter] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => { if (prefersReducedMotion()) setPaused(true) }, [])

  // Talent network: drifting nodes that link up, and lean toward the visitor's cursor.
  useEffect(() => {
    const c = canvas.current
    const stage = c.parentElement
    const ctx = c.getContext('2d')
    let w = 0, h = 0, raf = 0, last = 0, visible = true, nodes = []
    const seed = () => {
      const count = w < 700 ? 34 : w < 1100 ? 56 : 78
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.4 + 0.6, accent: Math.random() < 0.12,
      }))
    }
    const resize = () => {
      w = stage.clientWidth; h = stage.clientHeight
      const d = Math.min(window.devicePixelRatio || 1, 2)
      c.width = w * d; c.height = h * d
      c.style.width = `${w}px`; c.style.height = `${h}px`
      ctx.setTransform(d, 0, 0, d, 0, 0)
      seed()
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(stage)
    const LINK = 128
    const tick = (t) => {
      raf = requestAnimationFrame(tick)
      if (!visible || document.hidden || document.documentElement.classList.contains('pl-active')) { last = t; return }
      const dt = Math.min(t - last, 40) / 16.7; last = t
      const { x: mx, y: my } = mouse.current
      ctx.clearRect(0, 0, w, h)
      for (const n of nodes) {
        if (!pausedRef.current) {
          const ddx = mx - n.x, ddy = my - n.y, d2 = ddx * ddx + ddy * ddy
          if (d2 < 200 * 200) { n.vx += ddx * 0.000035 * dt; n.vy += ddy * 0.000035 * dt }
          n.vx *= 0.995; n.vy *= 0.995
          n.x += n.vx * dt; n.y += n.vy * dt
          if (n.x < -20) n.x = w + 20; if (n.x > w + 20) n.x = -20
          if (n.y < -20) n.y = h + 20; if (n.y > h + 20) n.y = -20
          if (Math.abs(n.vx) < 0.04) n.vx += (Math.random() - 0.5) * 0.02
          if (Math.abs(n.vy) < 0.04) n.vy += (Math.random() - 0.5) * 0.02
        }
      }
      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x, dy = a.y - b.y
          if (Math.abs(dx) > LINK || Math.abs(dy) > LINK) continue
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < LINK) {
            ctx.strokeStyle = `rgba(111,203,255,${(1 - d / LINK) * 0.22})`
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
        const md = Math.hypot(a.x - mx, a.y - my)
        if (md < 190) {
          ctx.strokeStyle = `rgba(191,234,255,${(1 - md / 190) * 0.5})`
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mx, my); ctx.stroke()
        }
        const glow = md < 190 ? 1 - md / 190 : 0
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.r + (a.accent ? 1.2 : 0) + glow * 1.6, 0, Math.PI * 2)
        ctx.fillStyle = a.accent ? `rgba(111,203,255,${0.75 + glow * 0.25})` : `rgba(143,205,246,${0.28 + a.r * 0.12 + glow * 0.5})`
        ctx.fill()
        if (a.accent) {
          ctx.beginPath(); ctx.arc(a.x, a.y, a.r + 6, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(47,178,255,.08)'; ctx.fill()
        }
      }
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', resize) }
  }, [])

  // Start once fonts are in (so the headline doesn't reflow mid-animation) and a clean frame is available.
  const play = () => {
    const fonts = Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 700))])
    fonts.then(() => requestAnimationFrame(() => requestAnimationFrame(() => intro.current?.play())))
  }

  useGSAP(() => {
    // Runs before paint: lift the pre-hydration hold, then the tweens below set their own first frame.
    document.documentElement.classList.remove('hero-wait')
    const q = gsap.utils.selector(root)
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Intro (plays when the preloader lifts).
      intro.current = gsap.timeline({
        paused: true, defaults: { ease: 'expo.out' },
        // A slow frame should pause the intro briefly instead of making it skip ahead.
        onStart: () => gsap.ticker.lagSmoothing(500, 33),
        onComplete: () => gsap.ticker.lagSmoothing(0),
      })
        .from(q('.hero-content .eyebrow'), { autoAlpha: 0, y: 20, duration: 1 })
        .from(q('.hero h1 .ch'), { yPercent: 120, rotateX: -90, duration: 1.3, stagger: 0.028 }, 0.05)
        .fromTo(q('.hero h1 .accent'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.6, ease: 'expo.inOut' }, 0.45)
        .from(q('.hero-desc, .hero-actions'), { autoAlpha: 0, y: 26, duration: 1.1, stagger: 0.1 }, 0.7)
        .from(q('.hero-universe'), { autoAlpha: 0, scale: 0.84, duration: 1.9 }, 0.1)
        .from(q('.hero-card-in'), { autoAlpha: 0, scale: 0.88, duration: 1.2, stagger: 0.12 }, 0.9)
        .from(q('.hero-coords, .hero-foot, .hero-caption'), { autoAlpha: 0, duration: 1.2, stagger: 0.08 }, 1.1)
      if (ready) play()

      // Scroll journey through three chapters while the stage is pinned.
      const tl = gsap.timeline({
        defaults: { ease: 'power1.inOut' },
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: '+=230%', pin: true, scrub: 0.9,
          onUpdate: (self) => {
            const p = self.progress
            setChapter(p < 0.34 ? 0 : p < 0.72 ? 1 : 2)
          },
        },
      })
      st.current = tl.scrollTrigger
      tl.to(q('.hero-content'), { autoAlpha: 0, x: -95, y: -30, duration: 0.3 }, 0.04)
        .to(q('.hero-art'), { xPercent: -12, yPercent: -5, scale: 1.5, duration: 0.3 }, 0.04)
        .to(q('.hero-art'), { autoAlpha: 0, duration: 0.22 }, 0.26)
        .to(q('.hero-card--1'), { x: -160, y: -120, autoAlpha: 0, duration: 0.24 }, 0.06)
        .to(q('.hero-card--2'), { x: 160, y: 120, autoAlpha: 0, duration: 0.24 }, 0.06)
        .to(q('.hero-card--3'), { x: 120, y: -140, autoAlpha: 0, duration: 0.24 }, 0.06)
        .to(q('.hero-coords'), { autoAlpha: 0, duration: 0.1 }, 0.18)
        .fromTo(q('.hero-reveal'), { clipPath: 'circle(0% at 73% 47%)' }, { clipPath: 'circle(115% at 73% 47%)', duration: 0.42, ease: 'power2.inOut' }, 0.17)
        .fromTo(q('.hero-reveal img'), { scale: 1.35 }, { scale: 1, duration: 0.83, ease: 'none' }, 0.17)
        // Chapter 2: the people.
        .fromTo(q('.story-1'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 0.3)
        .from(q('.story-1 .ln-i'), { yPercent: 115, duration: 0.16, stagger: 0.03, ease: 'power3.out' }, 0.3)
        .from(q('.story-1 p, .story-1 .eyebrow'), { autoAlpha: 0, y: 20, duration: 0.12 }, 0.36)
        .fromTo(q('.face'), { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.14, stagger: 0.012, ease: 'back.out(1.6)' }, 0.32)
        .fromTo(q('.face-lines line'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.16, stagger: 0.01 }, 0.38)
        .to(q('.face'), {
          x: (i) => (FACE_POS[i][0] - 50) * 9, y: (i) => (FACE_POS[i][1] - 50) * 7,
          scale: 1.6, autoAlpha: 0, duration: 0.14, stagger: 0.006, ease: 'power2.in',
        }, 0.6)
        .to(q('.face-lines'), { autoAlpha: 0, duration: 0.08 }, 0.6)
        .to(q('.story-1'), { autoAlpha: 0, y: -40, duration: 0.1 }, 0.63)
        // Chapter 3: the invitation.
        .fromTo(q('.story-2'), { autoAlpha: 0, y: 35 }, { autoAlpha: 1, y: 0, duration: 0.15 }, 0.72)
        .from(q('.story-2 .ln-i'), { yPercent: 115, duration: 0.16, stagger: 0.03, ease: 'power3.out' }, 0.72)
        .fromTo(q('.hero-progress'), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none' }, 0)

      // Pointer parallax on the logo universe and the floating cards.
      const uni = q('.hero-universe')[0]
      const rx = gsap.quickTo(uni, 'rotationX', { duration: 1.2, ease: 'power3.out' })
      const ry = gsap.quickTo(uni, 'rotationY', { duration: 1.2, ease: 'power3.out' })
      const cards = q('.hero-card-in').map((el, i) => ({
        x: gsap.quickTo(el, 'x', { duration: 1.4, ease: 'power3.out' }),
        y: gsap.quickTo(el, 'y', { duration: 1.4, ease: 'power3.out' }),
        k: [26, -18, 14][i] ?? 10,
      }))
      const el = root.current
      const move = (e) => {
        const r = el.getBoundingClientRect()
        mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top }
        if (pausedRef.current) return
        const mx = (e.clientX / window.innerWidth - 0.5) * 2
        const my = (e.clientY / window.innerHeight - 0.5) * 2
        ry(mx * 12); rx(-my * 9)
        cards.forEach((c) => { c.x(mx * c.k); c.y(my * c.k * 0.7) })
      }
      const reset = () => { mouse.current = { x: -9999, y: -9999 }; rx(0); ry(0); cards.forEach((c) => { c.x(0); c.y(0) }) }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', reset)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', reset)
        st.current = null
        intro.current = null
      }
    })
  }, { scope: root })

  useEffect(() => { if (ready) play() }, [ready])

  const jump = (i) => {
    const s = st.current
    if (!s) { scrollToTarget('#expertise'); return }
    scrollToTarget(s.start + (s.end - s.start) * CHAPTER_AT[i], { offset: 0, duration: 1.8 })
  }
  const next = () => {
    const s = st.current
    if (!s || s.progress > 0.85) { scrollToTarget('#clients', { offset: 0 }); return }
    jump(s.progress < 0.4 ? 1 : 2)
  }
  const togglePause = () => {
    pausedRef.current = !pausedRef.current
    setPaused(pausedRef.current)
  }
  const markUrl = `url(${asset('brand/accel-mark.png')})`

  return (
    <section className={`hero ${paused ? 'is-paused' : ''}`} ref={root} aria-label="Accel introduction">
      <div className="hero-stage">
        <div className="hero-wash" />
        <div className="hero-aurora" />
        <div className="hero-grid" />
        <canvas ref={canvas} aria-hidden="true" />
        <div className="grain" />

        <div className="hero-content">
          <h1 className="lines">
            <span className="eyebrow eyebrow--light"><i className="dot" />Executive search &amp; HR consulting in India and UAE</span>{' '}
            <span className="sr-only">People. Potential. Accelerated.</span>
            <span className="ln" aria-hidden="true"><span className="ln-i">{split('People.')}</span></span>
            <span className="ln" aria-hidden="true"><span className="ln-i">{split('Potential.')}</span></span>
            <span className="ln" aria-hidden="true"><span className="ln-i accent">Accelerated.</span></span>
          </h1>
          <p className="hero-desc">
            The right people change everything. Since 2013, Accel has connected ambition with opportunity, helping businesses across the UAE, GCC and beyond move forward.
          </p>
          <div className="hero-actions">
            <Magnetic><a className="btn btn--ice" href="#contact">Find your next hire <ArrowUpRight size={16} /></a></Magnetic>
            <a className="link-line" href="#services">Explore our services <ArrowUpRight size={14} /></a>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="hero-universe">
            <div className="hero-halo" />
            <div className="orbit orbit--3" />
            <div className="orbit orbit--2" />
            <div className="hero-ribbon">
              <img src={asset('brand/accel-mark.png')} alt="" onLoad={() => ScrollTrigger.refresh()} />
              <span className="hero-shine" style={{ WebkitMaskImage: markUrl, maskImage: markUrl }} />
            </div>
            <div className="orbit orbit--1" />
            <span className="hero-caption">THE CATALYST FOR WHAT COMES NEXT</span>
          </div>
        </div>

        <div className="hero-card hero-card--1" aria-hidden="true">
          <div className="hero-card-in"><b>3,000+</b><span>Successful placements</span></div>
        </div>
        <div className="hero-card hero-card--2" aria-hidden="true">
          <div className="hero-card-in"><b>20+</b><span>Countries delivered</span></div>
        </div>
        <div className="hero-card hero-card--3" aria-hidden="true">
          <div className="hero-card-in hero-card-pill"><i className="live" />98% success rate</div>
        </div>

        <div className="hero-coords">DUBAI, UAE &nbsp;/&nbsp; CONNECTED GLOBALLY</div>

        <div className="hero-reveal">
          <img src={asset('stock/dubai-night.webp')} alt="" aria-hidden="true" />
        </div>

        <div className="story story-1" aria-hidden={chapter !== 1}>
          <svg className="face-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {FACE_POS.map(([x, y], i) => (
              <line key={i} x1="50" y1="50" x2={x} y2={y} pathLength="1" strokeDasharray="1" />
            ))}
          </svg>
          {FACES.map((f, i) => (
            <figure className="face" key={f.name} style={{ left: `${FACE_POS[i][0]}%`, top: `${FACE_POS[i][1]}%`, '--s': FACE_POS[i][2] }}>
              <img src={f.img} alt="" loading="lazy" />
            </figure>
          ))}
          <div className="story-core">
            <div className="eyebrow eyebrow--light"><i className="dot" />02 — The connection</div>
            <h2 className="lines">
              <span className="ln"><span className="ln-i">Great people.</span></span>
              <span className="ln"><span className="ln-i accent">Greater possibilities.</span></span>
            </h2>
            <p>Behind every growing business is a human connection. We help you make the right one.</p>
          </div>
        </div>

        <div className="story story-2" aria-hidden={chapter !== 2} inert={chapter !== 2}>
          <div className="eyebrow eyebrow--light"><i className="dot" />03 — Your next chapter</div>
          <h2 className="lines">
            <span className="ln"><span className="ln-i">Your ambition.</span></span>
            <span className="ln"><span className="ln-i">Our expertise.</span></span>
            <span className="ln"><span className="ln-i accent">Let&apos;s accelerate.</span></span>
          </h2>
          <p>Executive search and HR consulting across the UAE, GCC and beyond. Building meaningful partnerships since 2013.</p>
          <a className="btn btn--ice" href="#expertise">Explore our expertise <ArrowDown size={16} /></a>
        </div>

        <div className="hero-foot">
          <button className="hero-scroll" onClick={next} aria-label="Scroll to next chapter">
            <b><ArrowDown size={18} /></b> <span>Scroll to accelerate</span>
          </button>
          <div className="chapters" role="list">
            {CHAPTERS.map((c, i) => (
              <button key={c} role="listitem" className={`chapter ${chapter === i ? 'is-active' : ''}`} aria-current={chapter === i ? 'step' : undefined} onClick={() => jump(i)}>
                <span>0{i + 1}&nbsp;&nbsp;{c.toUpperCase()}</span>
              </button>
            ))}
          </div>
          <button className="hero-motion" onClick={togglePause} aria-label={paused ? 'Resume ambient animation' : 'Pause ambient animation'} title={paused ? 'Resume ambient animation' : 'Pause ambient animation'}>
            {paused ? <Play size={12} /> : <Pause size={12} />}
          </button>
        </div>
        <div className="hero-progress" />
      </div>
    </section>
  )
}
