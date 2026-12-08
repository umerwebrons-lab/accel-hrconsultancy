import { Plus } from 'lucide-react'
import { withBase } from '../lib/url'
import Eyebrow from './Eyebrow'

// Native <details> accordion: keyboard accessible and readable without JavaScript.
export default function Faq({ items, eyebrow = 'FAQs', title = 'Frequently asked questions' }) {
  return (
    <section className="sec sec--white" id="faq">
      <div className="wrap faq-grid">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="h-sec">{title}</h2>
        </div>
        <div className="faq-list">
          {items.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0}>
              <summary>{f.q}<Plus size={18} aria-hidden="true" /></summary>
              <div className="faq-a" dangerouslySetInnerHTML={{ __html: withBase(f.a) }} />
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
