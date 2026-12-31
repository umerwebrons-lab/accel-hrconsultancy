// Contact page illustration: Accel's three offices linked as one team, and what happens after an enquiry.
const OFFICES = [
  { x: 150, y: 150, name: 'Madinah', note: 'KSA office', side: 'left' },
  { x: 330, y: 198, name: 'Dubai', note: 'UAE office', side: 'top' },
  { x: 500, y: 128, name: 'Pune', note: 'Head quarters', side: 'right', hq: true },
]
const STEPS = ['Share your brief', 'Talk to a consultant', 'Receive your shortlist']

const ROUTES = ['M150 150 Q 240 120 330 198', 'M330 198 Q 420 100 500 128', 'M150 150 Q 330 40 500 128']

function Label({ o }) {
  const w = o.hq ? 132 : 112
  const x = o.side === 'left' ? o.x - w / 2 + 6 : o.side === 'right' ? o.x - w + 28 : o.x - w / 2
  const y = o.side === 'top' ? o.y + 20 : o.y - 62
  return (
    <g>
      <rect x={x} y={y} width={w} height="42" rx="10" className="ca-tag" />
      <text x={x + 14} y={y + 18} className="ca-name">{o.name}</text>
      <text x={x + 14} y={y + 33} className={o.hq ? 'ca-note ca-note--hq' : 'ca-note'}>{o.note}</text>
    </g>
  )
}

export default function ContactArt() {
  return (
    <svg className="contact-art-svg" viewBox="0 0 640 400" role="img" aria-labelledby="ca-title">
      <title id="ca-title">Accel offices in Pune, Dubai and Madinah working as one team: share your brief, talk to a consultant, receive your shortlist.</title>
      <defs>
        <linearGradient id="ca-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0d2a47" />
          <stop offset="1" stopColor="#061220" />
        </linearGradient>
        <radialGradient id="ca-glow" cx="0.55" cy="0.35" r="0.6">
          <stop offset="0" stopColor="#1b6fb0" stopOpacity=".45" />
          <stop offset="1" stopColor="#1b6fb0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ca-route" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6fcbff" stopOpacity=".2" />
          <stop offset=".5" stopColor="#6fcbff" />
          <stop offset="1" stopColor="#6fcbff" stopOpacity=".2" />
        </linearGradient>
        <pattern id="ca-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="#6fcbff" opacity=".16" />
        </pattern>
      </defs>

      <rect width="640" height="400" fill="url(#ca-bg)" />
      <rect width="640" height="400" fill="url(#ca-glow)" />
      <rect width="640" height="290" fill="url(#ca-dots)" className="ca-grid" />

      <text x="32" y="44" className="ca-kicker">One team across India, UAE and KSA</text>

      {ROUTES.map((d, i) => (
        <g key={d}>
          <path d={d} className="ca-route-base" />
          <path d={d} className="ca-route" stroke="url(#ca-route)" style={{ animationDelay: `${i * -1.3}s` }} />
        </g>
      ))}

      {OFFICES.map((o) => (
        <g key={o.name}>
          <circle cx={o.x} cy={o.y} r="18" className="ca-pulse" />
          <circle cx={o.x} cy={o.y} r={o.hq ? 9 : 7} className={o.hq ? 'ca-node ca-node--hq' : 'ca-node'} />
          <Label o={o} />
        </g>
      ))}

      <line x1="32" y1="292" x2="608" y2="292" className="ca-rule" />
      <line x1="76" y1="340" x2="564" y2="340" className="ca-track" />
      {STEPS.map((s, i) => {
        const cx = 76 + i * 244
        return (
          <g key={s}>
            <circle cx={cx} cy="340" r="17" className="ca-step" />
            <text x={cx} y="345" className="ca-step-no">{i + 1}</text>
            <text x={cx} y="380" className="ca-step-label" textAnchor={i === 0 ? 'start' : i === 2 ? 'end' : 'middle'} dx={i === 0 ? -17 : i === 2 ? 17 : 0}>{s}</text>
          </g>
        )
      })}
    </svg>
  )
}
