import { useMemo, useState } from 'react'
import { MapPin, Search, Accessibility, Car, UtensilsCrossed } from 'lucide-react'
import { CINEMAS, CITIES } from '../data/cinemas'
import { Pill } from '../components/ui/Badge'
import Button from '../components/ui/Button'

const ACCESS_ICONS = { wheelchair: Accessibility, parking: Car, foodcourt: UtensilsCrossed }

export default function CinemaHalls() {
  const [city, setCity] = useState('All Cities')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return CINEMAS.filter((c) => {
      const cityMatch = city === 'All Cities' || c.city === city
      const queryMatch = !query || c.name.toLowerCase().includes(query.toLowerCase()) || c.city.toLowerCase().includes(query.toLowerCase())
      return cityMatch && queryMatch
    })
  }, [city, query])

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-20">
      <h1 className="font-display font-bold text-3xl md:text-4xl mb-2">Cinema Halls</h1>
      <p className="text-muted mb-8 max-w-2xl">
        Discover premium cinematic experiences across the country. From IMAX theaters to luxury boutiques, find your perfect seat.
      </p>

      <div className="flex flex-col md:flex-row gap-3 mb-10">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by city or name..."
            className="w-full bg-card border border-border rounded-xl pl-9 pr-3 py-2.5 text-sm outline-none focus:border-gold"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All Cities', ...CITIES].map((c) => (
            <button
              key={c}
              onClick={() => setCity(c)}
              className={`px-3.5 py-2 rounded-full text-sm font-medium border transition-colors cursor-pointer ${
                city === c ? 'bg-gold text-black border-gold' : 'border-border text-white/80 hover:border-gold/50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((cinema) => (
          <div key={cinema.id} className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col hover:border-gold/40 transition-colors">
            <div className="relative aspect-16/10">
              <img src={cinema.image} alt={cinema.name} className="w-full h-full object-cover" />
              <Pill tone="gold" className="absolute top-3 right-3">{cinema.tier}</Pill>
            </div>
            <div className="p-5 flex flex-col flex-1">
              <h3 className="font-bold mb-1">{cinema.name}</h3>
              <p className="text-xs text-muted flex items-center gap-1 mb-1">
                <MapPin size={11} /> {cinema.address}
              </p>
              <p className="text-xs text-muted mb-3">{cinema.screens} Screens Available</p>
              <div className="flex items-center gap-2 mb-4">
                {cinema.accessibility.map((a) => {
                  const Icon = ACCESS_ICONS[a]
                  return (
                    <span key={a} className="w-7 h-7 rounded-lg bg-white/5 border border-border flex items-center justify-center text-muted">
                      <Icon size={13} />
                    </span>
                  )
                })}
              </div>
              <Button to="/now-showing" className="w-full mt-auto">
                Book Now
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
