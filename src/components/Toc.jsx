import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'

// "On this page" list that follows the reader. Collapsible on small screens.
export default function Toc({ items }) {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean)
    const onScroll = () => {
      const passed = els.filter((el) => el.getBoundingClientRect().top < 160)
      setActive((passed[passed.length - 1] || els[0])?.id || '')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [items])

  if (items.length < 2) return null
  return (
    <nav className={`toc ${open ? 'is-open' : ''}`} aria-label="On this page" data-lenis-prevent>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}>On this page <ChevronDown size={15} /></button>
      <ul>
        {items.map((i) => (
          <li key={i.id}><a href={`#${i.id}`} className={active === i.id ? 'is-active' : ''} onClick={() => setOpen(false)}>{i.text}</a></li>
        ))}
      </ul>
    </nav>
  )
}
