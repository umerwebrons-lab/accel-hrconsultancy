import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { ALT, photo } from '../data/photos'
import { url } from '../lib/url'

const Img = ({ name, sizes = '(max-width: 980px) 100vw, 560px', alt = ALT[name] || '' }) => (
  <img src={photo(name)} srcSet={`${photo(name, true)} 720w, ${photo(name)} 1280w`} sizes={sizes} alt={alt} width="1280" height="853" loading="lazy" decoding="async" />
)

// Two overlapping photos on an offset brand frame. With one name it shows a single framed photo.
export function PhotoDuo({ names, className = '' }) {
  const [main, inset] = names
  return (
    <div className={`pduo ${inset ? '' : 'pduo--one'} ${className}`}>
      <i className="pduo-frame" aria-hidden="true" />
      <figure className="pduo-main" data-anim="clip"><Img name={main} /></figure>
      {inset && <figure className="pduo-inset" data-anim="fade"><Img name={inset} sizes="300px" /></figure>}
    </div>
  )
}

// Photos on one side, the section's existing content on the other.
export function PhotoSplit({ names, flip, children }) {
  return (
    <div className={`psplit ${flip ? 'psplit--flip' : ''}`}>
      <PhotoDuo names={names} />
      <div className="psplit-body">{children}</div>
    </div>
  )
}

// Inserts a wide photo into imported article HTML, ahead of its middle <h2>.
export function withPhotoBreak(html, name) {
  if (!ALT[name]) return html
  const heads = [...html.matchAll(/<h2[\s>]/g)]
  if (heads.length < 3) return html
  const at = heads[Math.ceil(heads.length / 2)].index
  const fig = `<figure class="pbreak"><img src="${photo(name)}" srcset="${photo(name, true)} 720w, ${photo(name)} 1280w" sizes="(max-width: 980px) 100vw, 780px" alt="${ALT[name]}" width="1280" height="853" loading="lazy" decoding="async"></figure>`
  return html.slice(0, at) + fig + html.slice(at)
}

// First match wins, so the more specific industries come first.
const INDUSTRY = [
  [/oil|petro/i, 'oil'], [/pharma/i, 'pharma'], [/health|medical/i, 'health'], [/government|public/i, 'government'],
  [/renewable|energy/i, 'energy'], [/educat/i, 'education'], [/bank|financ|bfsi/i, 'finance'], [/logistic|warehous|supply/i, 'logistics'],
  [/manufactur/i, 'manufacturing'], [/hospitality|touris|travel/i, 'hospitality'], [/retail|commerce/i, 'retail'],
  [/construct|engineer|estate/i, 'construction'], [/media|marketing|creative/i, 'media'], [/legal/i, 'legal'],
  [/admin/i, 'admin'], [/aviation|airline/i, 'aviation'], [/consult/i, 'consulting'], [/\bIT\b|[Tt]ech|[Ss]oftware|[Dd]igital/, 'tech'],
]
const industryPhoto = (name) => `ind-${INDUSTRY.find(([re]) => re.test(name))?.[1] || 'consulting'}`

// Pick an industry, see it. Opens on hover with a mouse, on tap or Enter otherwise.
export function IndustryExplorer({ items }) {
  const [on, setOn] = useState(0)
  return (
    <div className="indx" data-anim="fade">
      <ul className="indx-list">
        {items.map((name, i) => (
          <li key={name}>
            <button type="button" aria-pressed={i === on} onClick={() => setOn(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(i)}>
              <img src={photo(industryPhoto(name), true)} alt="" loading="lazy" width="720" height="480" />
              <span>{name}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="indx-stage">
        {items.map((name, i) => (
          <div className={`indx-slide ${i === on ? 'is-on' : ''}`} key={name} aria-hidden={i !== on}>
            <Img name={industryPhoto(name)} alt="" sizes="(max-width: 980px) 100vw, 680px" />
            <div className="indx-cap">
              <b>{name}</b>
              <a href={url('/contact-us/')} tabIndex={i === on ? 0 : -1}>Talk to us about hiring <ArrowUpRight size={15} /></a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
