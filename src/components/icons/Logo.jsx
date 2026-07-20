import { Link } from 'react-router-dom'

export function LogoMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect width="32" height="32" rx="8" fill="#1a1a1a" />
      <path
        d="M6 12.5c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2v1.2a2.3 2.3 0 0 0 0 4.6v1.2c0 1.1-.9 2-2 2H8c-1.1 0-2-.9-2-2v-1.2a2.3 2.3 0 0 0 0-4.6V12.5Z"
        fill="#F5C518"
      />
      <path d="M14 11v10" stroke="#1a1a1a" strokeWidth="1.4" strokeDasharray="1.8 1.8" strokeLinecap="round" />
    </svg>
  )
}

export default function Logo({ withText = true, className = '', to = '/' }) {
  const content = (
    <span className={`inline-flex items-center gap-2 font-display font-bold text-xl select-none ${className}`}>
      <LogoMark />
      {withText && (
        <span>
          <span className="text-white">Ticket</span>
          <span className="text-gold">Pasa</span>
        </span>
      )}
    </span>
  )
  return to ? <Link to={to}>{content}</Link> : content
}
