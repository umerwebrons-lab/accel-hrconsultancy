import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { asset, careers, contact, locations, nav, services } from '../data/content'
import { stopScroll } from '../hooks/smooth'
import { url } from '../lib/url'

const MENUS = {
  services: [
    ...services.map((s) => ({ title: s.title, href: s.href, note: s.tag })),
    { title: 'HR Outsourcing', href: '/services/outsourcing/', note: 'Outsourcing' },
    { title: 'Resume Services', href: '/services/resume/', note: 'Candidates' },
  ],
  locations,
  careers,
}

export function Brand({ onClick }) {
  return (
    <a className="brand" href={url('/')} aria-label="Accel HR Consultants, home" onClick={onClick}>
      <img src={asset('brand/accel-mark.png')} alt="" width="40" height="38" />
      <span className="brand-name">ACCEL<small>HR CONSULTANTS</small></span>
    </a>
  )
}

export default function Header({ path }) {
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
  const isActive = (n) => path === n.href || (n.menu && MENUS[n.menu].some((m) => m.href === path))

  return (
    <header ref={ref} className={`header ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
      <div className="header-bar">
        <Brand onClick={close} />
        <nav className="header-nav" aria-label="Main navigation">
          {nav.map((n) => (
            <div className={`nav-item ${n.menu ? `nav-item--${n.menu}` : ''}`} key={n.href}>
              <a href={url(n.href)} className={isActive(n) ? 'is-current' : ''} aria-current={path === n.href ? 'page' : undefined}>
                {n.label}{n.menu && <ChevronDown size={13} aria-hidden="true" />}
              </a>
              {n.menu && (
                <div className="drop">
                  <ul>
                    {MENUS[n.menu].map((m) => (
                      <li key={m.href}><a href={url(m.href)}><b>{m.title}</b><small>{m.note}</small></a></li>
                    ))}
                  </ul>
                  {n.menu === 'services' && <a className="drop-all" href={url('/services/')}>View all services <ArrowUpRight size={14} /></a>}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="header-cta">
          <a className="pill" href={url('/contact-us/')}>Let&apos;s talk <ArrowUpRight size={15} /></a>
          <button className={`burger ${open ? 'is-x' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </div>

      <div className="menu" aria-hidden={!open} inert={!open} data-lenis-prevent>
        <nav className="menu-nav" aria-label="Mobile navigation">
          {[...nav, { label: 'Contact', href: '/contact-us/' }].map((n, i) => (
            <div key={n.href}>
              <span className="ln"><a className="menu-link" href={url(n.href)} onClick={close}><small>0{i + 1}</small>{n.label}</a></span>
              {n.menu && (
                <details className="menu-sub">
                  <summary>Show {n.label.toLowerCase()} pages <ChevronDown size={14} /></summary>
                  <ul>{MENUS[n.menu].map((m) => <li key={m.href}><a href={url(m.href)}>{m.title}</a></li>)}</ul>
                </details>
              )}
            </div>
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
