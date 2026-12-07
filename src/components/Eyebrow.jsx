export default function Eyebrow({ children, light = false, className = '' }) {
  return (
    <div className={`eyebrow ${light ? 'eyebrow--light' : ''} ${className}`} data-anim="fade">
      <i className="dot" aria-hidden="true" />
      {children}
    </div>
  )
}
