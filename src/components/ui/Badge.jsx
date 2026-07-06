import clsx from 'clsx'

export function Pill({ children, className, tone = 'default', ...props }) {
  const tones = {
    default: 'bg-card border border-border text-white',
    gold: 'bg-gold text-black',
    outline: 'bg-transparent border border-border text-muted',
    subtle: 'bg-white/5 text-muted border border-white/10',
  }
  return (
    <span className={clsx('inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold', tones[tone], className)} {...props}>
      {children}
    </span>
  )
}

const RATING_STYLES = {
  U: 'bg-confirmed text-black',
  PG: 'bg-blue-500 text-white',
  'PG-13': 'bg-gold text-black',
  'Adult 18+': 'bg-cancelled text-white',
  R: 'bg-cancelled text-white',
}

export function RatingBadge({ rating, className }) {
  const style = RATING_STYLES[rating] || 'bg-card text-white border border-border'
  return (
    <span className={clsx('absolute top-2 left-2 z-10 px-2 py-0.5 rounded-md text-[11px] font-bold shadow-lg whitespace-nowrap', style, className)}>
      {rating}
    </span>
  )
}

const STATUS_STYLES = {
  Confirmed: 'bg-confirmed/15 text-confirmed border border-confirmed/30',
  Active: 'bg-confirmed/15 text-confirmed border border-confirmed/30',
  Upcoming: 'bg-gold/15 text-gold border border-gold/30',
  Pending: 'bg-gold/15 text-gold border border-gold/30',
  Cancelled: 'bg-cancelled/15 text-cancelled border border-cancelled/30',
  Suspended: 'bg-cancelled/15 text-cancelled border border-cancelled/30',
  Draft: 'bg-white/10 text-muted border border-white/15',
}

export function StatusBadge({ status, className }) {
  return (
    <span className={clsx('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold', STATUS_STYLES[status] || STATUS_STYLES.Draft, className)}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}
