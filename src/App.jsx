import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

import { initSmoothScroll, scrollToTarget } from './hooks/smooth'
import Header from './components/Header'
import Hero from './components/Hero'
import Clients from './components/Clients'
import Expertise from './components/Expertise'
import About from './components/About'
import Stats from './components/Stats'
import Services from './components/Services'
import Process from './components/Process'
import WhyUs from './components/WhyUs'
import Global from './components/Global'
import Testimonials from './components/Testimonials'
import Team from './components/Team'
import Contact from './components/Contact'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger, useGSAP)
ScrollTrigger.config({ ignoreMobileResize: true })

export default function App() {
  const main = useRef(null)

  useEffect(() => initSmoothScroll(), [])

  // Route every in-page anchor through the smooth scroller.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href')
      if (id === '#') { e.preventDefault(); scrollToTarget(0); return }
      const el = document.querySelector(id)
      if (!el) return
      e.preventDefault()
      scrollToTarget(el)
      history.replaceState(null, '', id)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  // Shared scroll-reveal vocabulary, driven by data-anim attributes.
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('[data-anim="lines"]').forEach((el) => {
        if (el.closest('[data-anim-skip]')) return
        gsap.from(el.querySelectorAll('.ln-i'), {
          yPercent: 115, rotate: 2.5, duration: 1.15, ease: 'expo.out', stagger: 0.09,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })
      gsap.utils.toArray('[data-anim="fade"]').forEach((el) => {
        if (el.closest('[data-anim-skip]')) return
        gsap.from(el, {
          y: 34, autoAlpha: 0, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
        })
      })
      gsap.utils.toArray('[data-anim="stagger"]').forEach((group) => {
        gsap.from(group.children, {
          y: 50, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: 0.08,
          scrollTrigger: { trigger: group, start: 'top 86%' },
        })
      })
      gsap.utils.toArray('[data-anim="clip"]').forEach((el) => {
        const img = el.querySelector('img')
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%' } })
        tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: 1.4, ease: 'expo.inOut' })
        if (img) tl.from(img, { scale: 1.35, duration: 1.8, ease: 'expo.out' }, 0.15)
      })
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const amt = parseFloat(el.dataset.parallax) || 12
        gsap.fromTo(el, { yPercent: -amt }, {
          yPercent: amt, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    })
    // Fonts and images shift layout once loaded; re-measure triggers.
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    return () => window.removeEventListener('load', refresh)
  }, { scope: main })

  return (
    <div ref={main}>
      <a className="skip" href="#about">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Clients />
        <Expertise />
        <About />
        <Stats />
        <Services />
        <Process />
        <WhyUs />
        <Global />
        <Testimonials />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
