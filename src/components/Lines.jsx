import { Fragment } from 'react'

// Renders each item as a masked line, so GSAP can slide it up into view.
// Usage: <Lines as="h2" lines={['Great people.', <em className="accent">Greater possibilities.</em>]} />
export default function Lines({ as: Tag = 'h2', lines, className = '', anim = 'lines', ...rest }) {
  return (
    <Tag className={`lines ${className}`} data-anim={anim} {...rest}>
      {lines.map((line, i) => (
        // The space keeps words apart for search engines and screen readers.
        <Fragment key={i}>
          <span className="ln">
            <span className="ln-i">{line}</span>
          </span>{' '}
        </Fragment>
      ))}
    </Tag>
  )
}
