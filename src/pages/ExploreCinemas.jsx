import { useState } from 'react'
import { MapPin, Star, List, Map as MapIcon } from 'lucide-react'
import { CINEMAS, CITIES } from '../data/cinemas'
import NepalMap from '../components/map/NepalMap'
import Button from '../components/ui/Button'
import { Pill } from '../components/ui/Badge'

const DISTANCES = { 'qfx-civil-mall': '1.2 km', 'qfx-labim-mall': '4.5 km', 'big-movies-baneshwor': '2.8 km', 'big-movies-city-centre': '3.1 km', 'midtown-galleria': '1.9 km', 'one-cinemas-pokhara': '195 km', 'fcube-biratnagar': '392 km' }

export default function ExploreCinemas() {
  const [city, setCity] = useState('All Cities')
  const [active, setActive] = useState(CINEMAS[0])
  const [view, setView] = useState('map')

  const filtered = city === 'All Cities' ? CINEMAS : CINEMAS.filter((c) => c.city === city)

  return (
    <div className="pt-16">
      <div className="flex flex-col lg:flex-row h-[calc(100vh-4rem)]">
        <aside className="w-full lg:w-96 border-r border-border flex flex-col overflow-hidden bg-bg">
          <div className="p-5 border-b border-border">
            <div className="flex items-center justify-between mb-4">
              <h1 className="font-display font-bold text-xl">Explore Cinemas</h1>
              <div className="flex bg-card border border-border rounded-lg overflow-hidden">
                <button onClick={() => setView('list')} className={`p-1.5 cursor-pointer ${view === 'list' ? 'bg-gold text-black' : 'text-muted'}`}>
                  <List size={14} />
                </button>
                <button onClick={() => setView('map')} className={`p-1.5 cursor-pointer ${view === 'map' ? 'bg-gold text-black' : 'text-muted'}`}>
                  <MapIcon size={14} />
                </button>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              {['All Cities', ...CITIES].map((c) => (
                <button
                  key={c}
                  onClick={() => setCity(c)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    city === c ? 'bg-gold text-black border-gold' : 'border-border text-white/80 hover:border-gold/50'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {filtered.map((cinema) => (
              <button
                key={cinema.id}
                onClick={() => setActive(cinema)}
                className={`text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                  active.id === cinema.id ? 'border-gold bg-gold/5' : 'border-border hover:border-gold/40'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="font-semibold text-sm">{cinema.name}</p>
                  <Pill tone="subtle" className="text-[10px]">{cinema.tier}</Pill>
                </div>
                <p className="text-xs text-muted">{cinema.address}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-muted">
                  <span className="flex items-center gap-1"><MapPin size={11} /> {DISTANCES[cinema.id] || '—'} away</span>
                  <span>{cinema.screens} Screens</span>
                </div>
              </button>
            ))}
          </div>
        </aside>

        <div className="flex-1 relative min-h-[400px]">
          <NepalMap
            pins={filtered}
            activeId={active.id}
            onPinClick={setActive}
            className="absolute inset-0 h-full w-full"
          />

          <div className="absolute bottom-6 right-6 left-6 sm:left-auto sm:w-80 bg-card border border-border rounded-2xl overflow-hidden shadow-2xl">
            <img src={active.image} alt="" className="w-full h-28 object-cover" />
            <div className="p-4">
              <div className="flex items-center gap-1 text-xs text-gold font-semibold mb-1">
                <Star size={12} className="fill-gold" /> {active.rating} ({active.reviews.toLocaleString()} reviews)
              </div>
              <p className="font-bold mb-1">{active.name}</p>
              <p className="text-xs text-muted mb-3">{active.blurb}</p>
              <Button to="/now-showing" size="sm" className="w-full">View Screenings</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
