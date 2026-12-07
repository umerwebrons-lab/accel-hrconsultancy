import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight } from 'lucide-react'
import { asset, contact, nav } from '../data/content'
import { stopScroll } from '../hooks/smooth'

export function Brand({ onClick }) {
  return (
    <a className="brand" href="#" aria-label="Accel HR Consultants, back to top" onClick={onClick}>
      <img src={asset('brand/accel-mark.png')} alt="" width="40" height="38" />
      <span className="brand-name">ACCEL<small>HR CONSULTANTS</small></span>
    </a>
  )
}

export default function Header() {
  const ref = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > 500 && y > last + 2)
      if (y < last - 2) setHidden(false)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    stopScroll(open)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useGSAP(() => {
    if (!open) return
    gsap.from('.menu-link', { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.06, delay: 0.15 })
    gsap.from('.menu-foot > *', { autoAlpha: 0, y: 20, duration: 0.8, stagger: 0.08, delay: 0.4 })
  }, { scope: ref, dependencies: [open] })

  const close = () => setOpen(false)

  return (
    <header ref={ref} className={`header ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
      <div className="header-bar">
        <Brand onClick={close} />
        <nav className="header-nav" aria-label="Main navigation">
          {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </nav>
        <div className="header-cta">
          <a className="pill" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
          <button className={`burger ${open ? 'is-x' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </div>

      <div className="menu" aria-hidden={!open} inert={!open}>
        <nav className="menu-nav" aria-label="Mobile navigation">
          {[...nav, { label: 'Contact', href: '#contact' }].map((n, i) => (
            <span className="ln" key={n.href}>
              <a className="menu-link" href={n.href} onClick={close}><small>0{i + 1}</small>{n.label}</a>
            </span>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.phoneUAEHref}>UAE {contact.phoneUAE}</a>
          <a href={contact.phoneINHref}>India {contact.phoneIN}</a>
        </div>
      </div>
    </header>
  )
}
