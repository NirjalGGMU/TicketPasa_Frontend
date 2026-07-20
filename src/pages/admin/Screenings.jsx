import { useOutletContext } from 'react-router-dom'
import { useState } from 'react'
import { Download, Save, AlertTriangle, Wrench, Plus } from 'lucide-react'
import AdminTopbar from '../../components/layout/AdminTopbar'
import Button from '../../components/ui/Button'
import { Pill } from '../../components/ui/Badge'
import { CINEMAS, getShowtimes } from '../../data/cinemas'
import { nowShowing, formatRuntime } from '../../data/movies'

function nextDays(n) {
  const days = []
  const today = new Date()
  for (let i = 0; i < n; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    days.push(d)
  }
  return days
}

const HALLS = [
  { id: 1, name: 'Hall 01 (Dolby Atmos)', risk: 'Sold Out Risk', surge: true },
  { id: 2, name: 'Hall 02 (VIP Gold)', risk: 'Maintenance Today', surge: false },
]

export default function AdminScreenings() {
  const { openMobileSidebar } = useOutletContext()
  const dates = nextDays(6)
  const [selectedDate, setSelectedDate] = useState(dates[0])
  const [cinemaId, setCinemaId] = useState(CINEMAS[0].id)
  const [surge, setSurge] = useState({ 1: true, 2: false })
  const movies = nowShowing().slice(0, 2)
  const cinema = CINEMAS.find((c) => c.id === cinemaId)

  return (
    <div>
      <AdminTopbar placeholder="Search screenings or cinema halls..." onMenuClick={openMobileSidebar} />
      <div className="p-4 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display font-bold text-2xl">Screenings & Showtimes</h1>
            <p className="text-sm text-muted">Manage scheduling, pricing tiers, and hall allocations for all locations.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><Download size={13} /> Export Schedule</Button>
            <Button size="sm"><Save size={13} /> Save Schedule</Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          <div className="flex flex-col gap-5">
            <div className="bg-card border border-border rounded-2xl p-5">
              <p className="text-xs uppercase text-muted font-semibold mb-3">Select Date</p>
              <div className="grid grid-cols-3 gap-2">
                {dates.map((d) => {
                  const active = d.toDateString() === selectedDate.toDateString()
                  return (
                    <button
                      key={d.toISOString()}
                      onClick={() => setSelectedDate(d)}
                      className={`flex flex-col items-center py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                        active ? 'bg-gold text-black border-gold' : 'border-border text-white/70 hover:border-gold/40'
                      }`}
                    >
                      <span>{d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()}</span>
                      <span className="text-sm">{d.getDate()}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-5">
              <p className="text-xs uppercase text-muted font-semibold mb-3">Cinema Location</p>
              <div className="flex flex-col gap-2">
                {CINEMAS.slice(0, 3).map((c) => (
                  <label key={c.id} className="flex items-center gap-2 text-sm cursor-pointer">
                    <input type="radio" checked={cinemaId === c.id} onChange={() => setCinemaId(c.id)} className="accent-[#F5C518]" />
                    {c.name}
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Active Shows', value: '24' },
                { label: 'Tickets Sold', value: '1,104' },
                { label: 'Surge Impact', value: '+14.2%' },
                { label: 'Capacity', value: '68%' },
              ].map((s) => (
                <div key={s.label} className="bg-card border border-border rounded-xl p-3 text-center">
                  <p className="font-display font-bold text-lg">{s.value}</p>
                  <p className="text-[10px] text-muted uppercase">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-5">
            {HALLS.map((hall, hi) => (
              <div key={hall.id} className="bg-card border border-border rounded-2xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <h3 className="font-bold flex items-center gap-2">
                    {hall.name}
                    <Pill className={hall.risk === 'Sold Out Risk' ? 'bg-cancelled text-white' : 'bg-orange-500 text-white'}>
                      {hall.risk === 'Sold Out Risk' ? <AlertTriangle size={11} /> : <Wrench size={11} />} {hall.risk}
                    </Pill>
                  </h3>
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 text-xs text-muted cursor-pointer">
                      Surge Pricing
                      <button
                        onClick={() => setSurge((s) => ({ ...s, [hall.id]: !s[hall.id] }))}
                        className={`w-9 h-5 rounded-full relative transition-colors cursor-pointer ${surge[hall.id] ? 'bg-gold' : 'bg-white/10'}`}
                      >
                        <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${surge[hall.id] ? 'translate-x-4' : ''}`} />
                      </button>
                    </label>
                    <button className="w-7 h-7 rounded-lg border border-border flex items-center justify-center text-muted hover:text-gold cursor-pointer"><Plus size={14} /></button>
                  </div>
                </div>

                {hi === 1 ? (
                  <p className="text-sm text-muted">Screenings paused while this hall is under maintenance.</p>
                ) : (
                  <div className="flex flex-col gap-3">
                    {movies.map((m) => {
                      const slots = getShowtimes(m.id, cinema.id).slice(0, 2)
                      return (
                        <div key={m.id} className="flex items-center gap-4 bg-white/5 rounded-xl p-3">
                          <img src={m.poster} alt="" className="w-10 h-14 object-cover rounded-md" />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm">{m.title}</p>
                            <p className="text-xs text-muted">{m.genres[0]} · {formatRuntime(m.duration)} · {m.rating}</p>
                            <p className="text-xs text-muted mt-1">▲ Occupancy: {40 + (m.duration % 50)}% &nbsp; ▲ Revenue Pot: NPR {(m.duration * 87).toLocaleString()}</p>
                          </div>
                          <div className="flex gap-2 shrink-0">
                            {slots.map((s, i) => (
                              <div key={s.time} className={`px-3 py-1.5 rounded-lg border text-xs font-semibold text-center ${i === 0 ? 'border-gold bg-gold/10 text-gold' : 'border-border text-white/80'}`}>
                                {s.time}
                                <p className="font-normal text-[10px] text-muted">NPR {350 + (surge[hall.id] ? 80 : 0)}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
