import clsx from 'clsx'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function StatTile({ icon: Icon, label, value, trend, trendLabel, badge, highlight, progress }) {
  const positive = trend != null && trend >= 0
  return (
    <div
      className={clsx(
        'rounded-2xl border p-5 flex flex-col gap-3',
        highlight ? 'bg-gold border-gold text-black' : 'bg-card border-border'
      )}
    >
      <div className="flex items-center justify-between">
        <div className={clsx('w-9 h-9 rounded-lg flex items-center justify-center', highlight ? 'bg-black/10' : 'bg-gold/10')}>
          {Icon && <Icon size={18} className={highlight ? 'text-black' : 'text-gold'} />}
        </div>
        {badge && (
          <span className={clsx('text-[11px] font-bold px-2 py-0.5 rounded-full', highlight ? 'bg-black/15 text-black' : 'bg-white/10 text-white')}>
            {badge}
          </span>
        )}
      </div>
      <div>
        <p className={clsx('text-xs uppercase tracking-wide font-semibold', highlight ? 'text-black/60' : 'text-muted')}>{label}</p>
        <p className={clsx('text-2xl md:text-3xl font-bold font-display mt-1', highlight ? 'text-black' : 'text-white')}>{value}</p>
      </div>
      {trend != null && (
        <div className={clsx('flex items-center gap-1 text-xs font-semibold', positive ? 'text-confirmed' : 'text-cancelled')}>
          {positive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {positive ? '+' : ''}{trend}% {trendLabel}
        </div>
      )}
      {progress != null && (
        <div className="w-full h-1.5 bg-black/20 rounded-full overflow-hidden">
          <div className="h-full bg-black/60 rounded-full" style={{ width: `${progress}%` }} />
        </div>
      )}
    </div>
  )
}
