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
const MENU_TITLES = { services: 'Services', locations: 'Locations', careers: 'Careers' }
// Location pages stay published and reachable by link, but are left out of the menu.
const ITEMS = [...nav.filter((n) => n.menu !== 'locations'), { label: 'Contact', href: '/contact-us/' }]

// The mark floats above a glass tile. Stacked copies behind it fake the depth, and the
// whole thing leans toward the pointer. Without a pointer it drifts slowly.
export function Brand({ onClick }) {
  const tilt = useRef(null)
  const move = (e) => {
    const el = tilt.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${x * 34}deg`)
    el.style.setProperty('--rx', `${-y * 30}deg`)
  }
  const rest = () => { tilt.current?.style.setProperty('--ry', '0deg'); tilt.current?.style.setProperty('--rx', '0deg') }
  const mark = asset('brand/accel-mark.png')
  return (
    <a className="brand" href={url('/')} aria-label="Accel HR Consultants, home" onClick={onClick} onPointerMove={move} onPointerLeave={rest}>
      <span className="logo3d" ref={tilt} aria-hidden="true">
        <span className="logo3d-tile" />
        <span className="logo3d-float">
          {[5, 4, 3, 2, 1].map((n) => <img key={n} className="logo3d-depth" src={mark} alt="" style={{ '--n': n }} />)}
          <img className="logo3d-face" src={mark} alt="" width="40" height="38" />
        </span>
      </span>
      <span className="brand-name">ACCEL<small>HR CONSULTANTS</small></span>
    </a>
  )
}

export default function Header({ path }) {
  const ref = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('services')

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
    gsap.from('.menu-link', { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.05, delay: 0.2 })
    gsap.from('.menu-panel, .menu-foot > *', { autoAlpha: 0, y: 24, duration: 0.8, ease: 'power3.out', stagger: 0.07, delay: 0.35 })
  }, { scope: ref, dependencies: [open] })

  const close = () => setOpen(false)
  // Wide screens open on the Services panel; phones open with every section collapsed.
  const toggle = () => {
    if (!open) setActive(window.matchMedia('(max-width: 999px)').matches ? 'contact' : 'services')
    setOpen(!open)
  }
  const isCurrent = (n) => path === n.href || (n.menu && MENUS[n.menu].some((m) => m.href === path))
  const panelKey = MENUS[active] ? active : 'contact'

  return (
    <header ref={ref} className={`header ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
      <div className="header-bar">
        <Brand onClick={close} />
        <div className="header-cta">
          <a className="hd-talk" href={url('/contact-us/')} onClick={close}>Let&apos;s talk <ArrowUpRight size={15} /></a>
          <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-menu" onClick={toggle}>
            <span className="menu-btn-label"><span>Menu</span><span>Close</span></span>
            <span className="menu-btn-icon" aria-hidden="true"><i /><i /><i /></span>
          </button>
        </div>
      </div>

      <div className="menu" id="site-menu" aria-hidden={!open} inert={!open} data-lenis-prevent>
        <div className="menu-glow" aria-hidden="true" />
        <div className="menu-grid">
          <nav className="menu-nav" aria-label="Site navigation">
            {ITEMS.map((n, i) => {
              const sub = n.menu
              const on = sub && active === sub
              return (
                <div className={`menu-item ${on ? 'is-on' : ''}`} key={n.href} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(sub || 'contact')} onFocus={(e) => e.target.matches(':focus-visible') && setActive(sub || 'contact')}>
                  <span className="ln">
                    <a className={`menu-link ${isCurrent(n) ? 'is-current' : ''}`} href={url(n.href)} onClick={close} aria-current={path === n.href ? 'page' : undefined}>
                      <small>{String(i + 1).padStart(2, '0')}</small>{n.label}
                    </a>
                  </span>
                  {sub && (
                    <button type="button" className="menu-toggle" aria-expanded={!!on} aria-label={`${on ? 'Hide' : 'Show'} ${n.label.toLowerCase()} pages`} onClick={() => setActive(on && window.matchMedia('(max-width: 999px)').matches ? 'contact' : sub)}>
                      <span>{MENUS[sub].length}</span><ChevronDown size={16} />
                    </button>
                  )}
                  {sub && (
                    <ul className="menu-sub">
                      {MENUS[sub].map((m) => <li key={m.href}><a href={url(m.href)} onClick={close}><b>{m.title}</b><small>{m.note}</small></a></li>)}
                    </ul>
                  )}
                </div>
              )
            })}
          </nav>

          <aside className="menu-panel" aria-label={panelKey === 'contact' ? 'Contact' : MENU_TITLES[panelKey]}>
            {panelKey === 'contact' ? (
              <div className="panel-contact">
                <span className="panel-kicker">Get in touch</span>
                <p>Tell us what you need, and a consultant will come back to you shortly.</p>
                <a className="panel-big" href={`mailto:${contact.email}`}>{contact.email}</a>
                <a href={contact.phoneUAEHref}>UAE {contact.phoneUAE}</a>
                <a href={contact.phoneINHref}>India {contact.phoneIN}</a>
              </div>
            ) : (
              <>
                <span className="panel-kicker">{MENU_TITLES[panelKey]}<em>{MENUS[panelKey].length} pages</em></span>
                <ul className={`panel-links ${panelKey === 'services' ? 'is-wide' : ''}`}>
                  {MENUS[panelKey].map((m) => (
                    <li key={m.href}>
                      <a href={url(m.href)} onClick={close} aria-current={path === m.href ? 'page' : undefined}>
                        <span><b>{m.title}</b><small>{m.note}</small></span><ArrowUpRight size={16} />
                      </a>
                    </li>
                  ))}
                </ul>
                {panelKey === 'services' && <a className="panel-all" href={url('/services/')} onClick={close}>View all services <ArrowUpRight size={14} /></a>}
              </>
            )}
          </aside>
        </div>

        <div className="menu-foot">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.phoneUAEHref}>UAE {contact.phoneUAE}</a>
          <a href={contact.phoneINHref}>India {contact.phoneIN}</a>
          <span className="menu-socials">{contact.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}</span>
        </div>
      </div>
    </header>
  )
}
