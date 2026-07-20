import { Fragment } from 'react'
import clsx from 'clsx'
import { Armchair } from 'lucide-react'

export const SEAT_TIERS = [
  { rows: ['A', 'B'], name: 'Recliner', color: '#a855f7', price: 800 },
  { rows: ['C', 'D', 'E'], name: 'Premium', color: '#3b82f6', price: 500 },
  { rows: ['F', 'G', 'H', 'I', 'J'], name: 'Standard', color: '#9ca3af', price: 350 },
]

export const ALL_ROWS = SEAT_TIERS.flatMap((t) => t.rows)
export const SEATS_PER_ROW = 12

export function tierForRow(row) {
  return SEAT_TIERS.find((t) => t.rows.includes(row)) || SEAT_TIERS[2]
}

function seededBooked(movieId, cinemaId) {
  let seed = 1
  for (const ch of `${movieId}-${cinemaId}`) seed = (seed * 31 + ch.charCodeAt(0)) % 9973
  const booked = new Set()
  ALL_ROWS.forEach((row, ri) => {
    for (let n = 1; n <= SEATS_PER_ROW; n++) {
      const v = (seed * (ri + 1) * n) % 100
      if (v < 22) booked.add(`${row}${n}`)
    }
  })
  return booked
}

export function generateBookedSeats(movieId, cinemaId) {
  return seededBooked(movieId, cinemaId)
}

export default function SeatMap({ bookedSeats, selectedSeats, onToggleSeat }) {
  return (
    <div className="w-full">
      <div className="mx-auto max-w-lg mb-8">
        <div className="h-2 rounded-full bg-linear-to-r from-transparent via-gold to-transparent opacity-70" />
        <p className="text-center text-[11px] tracking-[0.2em] text-muted mt-2 uppercase">Cinema Screen This Way</p>
      </div>

      <div className="overflow-x-auto no-scrollbar">
        <div className="flex flex-col gap-2 min-w-[560px] px-2">
          {ALL_ROWS.map((row) => {
            const tier = tierForRow(row)
            return (
              <div key={row} className="flex items-center gap-3">
                <span className="w-4 text-xs font-bold text-muted shrink-0">{row}</span>
                <div className="flex gap-1.5 flex-1 justify-center">
                  {Array.from({ length: SEATS_PER_ROW }).map((_, i) => {
                    const num = i + 1
                    const id = `${row}${num}`
                    const isBooked = bookedSeats.has(id)
                    const isSelected = selectedSeats.has(id)
                    return (
                      <Fragment key={id}>
                        <button
                          disabled={isBooked}
                          onClick={() => onToggleSeat(id)}
                          title={`${id} · ${tier.name} · NPR ${tier.price}`}
                          className={clsx(
                            'w-7 h-7 md:w-8 md:h-8 rounded-md flex items-center justify-center transition-all shrink-0',
                            isBooked && 'bg-white/5 text-white/15 cursor-not-allowed',
                            !isBooked && isSelected && 'bg-gold text-black scale-105 shadow-[0_0_12px_rgba(245,197,24,0.6)]',
                            !isBooked && !isSelected && 'border cursor-pointer hover:scale-105'
                          )}
                          style={
                            !isBooked && !isSelected
                              ? { borderColor: tier.color, color: tier.color, backgroundColor: `${tier.color}1a` }
                              : undefined
                          }
                        >
                          <Armchair size={14} />
                        </button>
                        {num === 4 || num === 8 ? <span className="w-2 md:w-4 shrink-0" /> : null}
                      </Fragment>
                    )
                  })}
                </div>
                <span className="w-4 shrink-0" />
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-10 pt-6 border-t border-border">
        {SEAT_TIERS.map((t) => (
          <div key={t.name} className="flex items-center gap-2 text-sm">
            <span className="w-5 h-5 rounded-md border-2" style={{ borderColor: t.color, backgroundColor: `${t.color}1a` }} />
            <span className="text-white font-medium">{t.name}</span>
            <span className="text-muted">NPR {t.price}</span>
          </div>
        ))}
        <div className="flex items-center gap-2 text-sm">
          <span className="w-5 h-5 rounded-md bg-gold" />
          <span className="text-white font-medium">Selected</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="w-5 h-5 rounded-md bg-white/5 border border-white/10" />
          <span className="text-white font-medium">Booked</span>
        </div>
      </div>
    </div>
  )
}
