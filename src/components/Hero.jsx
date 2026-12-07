import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react'
import { asset } from '../data/content'
import { prefersReducedMotion, scrollToTarget } from '../hooks/smooth'
import Magnetic from './Magnetic'

const CHAPTERS = ['People', 'Connection', 'Potential']
const CHAPTER_AT = [0, 0.53, 0.97]

export default function Hero() {
  const root = useRef(null)
  const canvas = useRef(null)
  const st = useRef(null)
  const pausedRef = useRef(prefersReducedMotion())
  const [chapter, setChapter] = useState(0)
  const [paused, setPaused] = useState(() => prefersReducedMotion())

  // Ambient particle field (ported from the approved concept).
  useEffect(() => {
    const c = canvas.current
    const stage = c.parentElement
    const ctx = c.getContext('2d')
    let w = 0, h = 0, raf = 0, last = 0, visible = true
    const dots = Array.from({ length: 56 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.3 + 0.3, s: Math.random() * 0.000025 + 0.000009,
    }))
    const resize = () => {
      w = stage.clientWidth; h = stage.clientHeight
      const d = Math.min(window.devicePixelRatio || 1, 2)
      c.width = w * d; c.height = h * d
      c.style.width = `${w}px`; c.style.height = `${h}px`
      ctx.setTransform(d, 0, 0, d, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(stage)
    const tick = (t) => {
      raf = requestAnimationFrame(tick)
      if (!visible || document.hidden) { last = t; return }
      const dt = Math.min(t - last, 40); last = t
      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        if (!pausedRef.current) d.y -= d.s * dt
        if (d.y < 0) d.y = 1
        ctx.beginPath()
        ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(143,205,246,${0.15 + d.r * 0.14})`
        ctx.fill()
      }
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', resize) }
  }, [])

  useGSAP(() => {
    const q = gsap.utils.selector(root)
    const mm = gsap.matchMedia()

    // Intro: masked headline lines, art blooms in.
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const intro = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 })
      intro
        .from(q('.hero-content .eyebrow'), { autoAlpha: 0, y: 20, duration: 1 })
        .from(q('.hero h1 .ln-i'), { yPercent: 115, rotate: 3, duration: 1.4, stagger: 0.12 }, '<0.1')
        .from(q('.hero-desc, .hero-actions'), { autoAlpha: 0, y: 26, duration: 1.1, stagger: 0.1 }, '<0.5')
        .from(q('.hero-art'), { autoAlpha: 0, scale: 0.82, rotate: -6, duration: 2.2 }, 0.2)
        .from(q('.hero-tag, .hero-caption, .hero-coords, .hero-foot'), { autoAlpha: 0, duration: 1.2, stagger: 0.08 }, '-=1.4')

      // Scroll journey: three chapters while the stage is pinned.
      const tl = gsap.timeline({
        defaults: { ease: 'power1.inOut' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: '+=210%',
          pin: true,
          scrub: 0.9,
          onUpdate: (self) => {
            const p = self.progress
            setChapter(p < 0.36 ? 0 : p < 0.74 ? 1 : 2)
          },
        },
      })
      st.current = tl.scrollTrigger
      tl.to(q('.hero-content'), { autoAlpha: 0, x: -95, y: -30, duration: 0.32 }, 0.04)
        .to(q('.hero-art'), { xPercent: -12, yPercent: -5, scale: 1.45, duration: 0.32 }, 0.04)
        .to(q('.hero-art'), { autoAlpha: 0, duration: 0.25 }, 0.28)
        .to(q('.hero-coords'), { autoAlpha: 0, duration: 0.1 }, 0.2)
        .fromTo(q('.hero-reveal'), { clipPath: 'circle(0% at 73% 47%)' }, { clipPath: 'circle(115% at 73% 47%)', duration: 0.45, ease: 'power2.inOut' }, 0.19)
        .fromTo(q('.hero-reveal img'), { scale: 1.3 }, { scale: 1, duration: 0.8, ease: 'none' }, 0.19)
        .fromTo(q('.story-1'), { autoAlpha: 0, y: 45 }, { autoAlpha: 1, y: 0, duration: 0.16 }, 0.33)
        .from(q('.story-1 .ln-i'), { yPercent: 110, duration: 0.18, stagger: 0.03, ease: 'power3.out' }, 0.33)
        .to(q('.story-1'), { autoAlpha: 0, y: -30, duration: 0.12 }, 0.64)
        .fromTo(q('.story-2'), { autoAlpha: 0, y: 35 }, { autoAlpha: 1, y: 0, duration: 0.17 }, 0.73)
        .from(q('.story-2 .ln-i'), { yPercent: 110, duration: 0.18, stagger: 0.03, ease: 'power3.out' }, 0.73)
        .fromTo(q('.hero-progress'), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none' }, 0)

      // Pointer parallax on the logo universe.
      const uni = q('.hero-universe')[0]
      const rx = gsap.quickTo(uni, 'rotationX', { duration: 1.2, ease: 'power3.out' })
      const ry = gsap.quickTo(uni, 'rotationY', { duration: 1.2, ease: 'power3.out' })
      const tx = gsap.quickTo(uni, 'x', { duration: 1.2, ease: 'power3.out' })
      const ty = gsap.quickTo(uni, 'y', { duration: 1.2, ease: 'power3.out' })
      const move = (e) => {
        if (pausedRef.current) return
        const mx = (e.clientX / window.innerWidth - 0.5) * 2
        const my = (e.clientY / window.innerHeight - 0.5) * 2
        ry(mx * 10); rx(-my * 8); tx(mx * 12); ty(my * 9)
      }
      const reset = () => { rx(0); ry(0); tx(0); ty(0) }
      root.current.addEventListener('pointermove', move)
      root.current.addEventListener('pointerleave', reset)
      return () => {
        root.current?.removeEventListener('pointermove', move)
        root.current?.removeEventListener('pointerleave', reset)
        st.current = null
      }
    })
  }, { scope: root })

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
  // Refresh once the ribbon image has a size.
  const onArtLoad = () => ScrollTrigger.refresh()

  return (
    <section className={`hero ${paused ? 'is-paused' : ''}`} ref={root} aria-label="Accel introduction">
      <div className="hero-stage">
        <div className="hero-wash" />
        <div className="hero-grid" />
        <canvas ref={canvas} aria-hidden="true" />
        <div className="grain" />

        <div className="hero-content">
          <div className="eyebrow eyebrow--light"><i className="dot" />Human connections. Extraordinary possibilities.</div>
          <h1 className="lines">
            <span className="ln"><span className="ln-i">People.</span></span>
            <span className="ln"><span className="ln-i">Potential.</span></span>
            <span className="ln"><span className="ln-i accent">Accelerated.</span></span>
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
            <img className="hero-ribbon" src={asset('brand/accel-mark.png')} alt="" onLoad={onArtLoad} />
            <div className="orbit orbit--1" />
            <div className="hero-tag hero-tag--1">Exceptional talent</div>
            <div className="hero-tag hero-tag--2">Limitless potential</div>
            <span className="hero-caption">THE CATALYST FOR WHAT COMES NEXT</span>
          </div>
        </div>
        <div className="hero-coords">DUBAI, UAE &nbsp;/&nbsp; CONNECTED GLOBALLY</div>

        <div className="hero-reveal">
          <img src={asset('stock/dubai-night.webp')} alt="" aria-hidden="true" />
        </div>

        <div className="story story-1" aria-hidden={chapter !== 1}>
          <div className="eyebrow eyebrow--light"><i className="dot" />02 — The connection</div>
          <h2 className="lines">
            <span className="ln"><span className="ln-i">Great people.</span></span>
            <span className="ln"><span className="ln-i accent">Greater possibilities.</span></span>
          </h2>
          <p>Behind every growing business is a human connection. We help you make the right one.</p>
        </div>
        <div className="story story-2" aria-hidden={chapter !== 2} inert={chapter !== 2}>
          <div className="eyebrow eyebrow--light"><i className="dot" />03 — Your next chapter</div>
          <h2 className="lines">
            <span className="ln"><span className="ln-i">Your ambition.</span></span>
            <span className="ln"><span className="ln-i">Our expertise.</span></span>
            <span className="ln"><span className="ln-i accent">Let&apos;s accelerate.</span></span>
          </h2>
          <p>Recruitment and HR consulting across the UAE, GCC and beyond. Building meaningful partnerships since 2013.</p>
          <a className="btn btn--ice" href="#expertise">Explore our expertise <ArrowDown size={16} /></a>
        </div>

        <div className="hero-foot">
          <button className="hero-scroll" onClick={next} aria-label="Scroll to next chapter">
            <b><ArrowDown size={18} /></b> Scroll to accelerate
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
