import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

// Custom cursor for fine pointers: a dot, a trailing ring, and contextual labels
// from data-cursor="..." (e.g. "View", "Drag").
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    document.documentElement.classList.add('has-cursor')
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3.out' })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3.out' })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.55, ease: 'power3.out' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.55, ease: 'power3.out' })
    const r = ring.current
    const move = (e) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY) }
    const over = (e) => {
      const t = e.target.closest?.('[data-cursor], a, button, input, textarea, label, summary')
      const text = t?.dataset?.cursor || ''
      r.classList.toggle('is-link', !!t && !text)
      r.classList.toggle('is-label', !!text)
      r.classList.toggle('is-field', !!t && /INPUT|TEXTAREA|LABEL/.test(t.tagName))
      label.current.textContent = text
      const dark = e.target.closest?.('.hero, .stats, .why, .global, .contact, .footer, .menu, .band--dark, .page-hero, .sec--ink, .side-cta, .header, .xc, .cyc-panel')
      document.documentElement.classList.toggle('cursor-on-dark', !!dark)
    }
    const down = () => r.classList.add('is-down')
    const up = () => r.classList.remove('is-down')
    const hide = () => r.parentElement.classList.add('is-hidden')
    const show = () => r.parentElement.classList.remove('is-hidden')
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.addEventListener('pointerleave', hide)
    document.addEventListener('pointerenter', show)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.removeEventListener('pointerleave', hide)
      document.removeEventListener('pointerenter', show)
    }
  }, [])

  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor-ring" ref={ring}><span ref={label} /></div>
      <div className="cursor-dot" ref={dot} />
    </div>
  )
}
