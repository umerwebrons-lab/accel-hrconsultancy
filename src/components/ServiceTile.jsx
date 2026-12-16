import { ArrowUpRight } from 'lucide-react'
import { url } from '../lib/url'

// Fill and text colours per card: the text shade keeps small labels readable on a light tint.
const ACCENTS = [['#0079c1', '#04508a'], ['#168bdf', '#0c5f9e'], ['#0b9aa8', '#06707b'], ['#4a62e8', '#2f43b8']]

// Icon-led service card, shared by the homepage rail and the services page.
export default function ServiceTile({ s, index, Icon, heading: Heading = 'h3' }) {
  const [accent, ink] = ACCENTS[index % ACCENTS.length]
  return (
    <li className="svt" style={{ '--accent': accent, '--ink-accent': ink }} data-spot>
      <div className="svt-top">
        <span className="svt-icon"><Icon size={26} strokeWidth={1.6} /></span>
        <span className="svt-no" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <span className="svt-tag">{s.tag}</span>
      <Heading>{s.title}</Heading>
      <p>{s.text}</p>
      <a className="svt-link" href={url(s.href)}>
        <span>Learn more<span className="sr-only"> about {s.title}</span></span>
        <i className="svt-arrow" aria-hidden="true"><ArrowUpRight size={17} /></i>
      </a>
    </li>
  )
}
