import { useMemo, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Star, Clock, Calendar, MapPin, PlayCircle, Zap, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { getMovieById, nowShowing, FORMAT_OPTIONS, formatRuntime } from '../data/movies'
import { CINEMAS, getShowtimes } from '../data/cinemas'
import { OFFERS } from '../data/offers'
import { Pill } from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Avatar from '../components/ui/Avatar'
import MovieCard from '../components/movie/MovieCard'
import { useTicket } from '../context/TicketContext'
import { useAuth } from '../context/AuthContext'
import { openTrailer } from '../utils/trailer'
import NotFound from './NotFound'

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

const flashOffer = OFFERS.find((o) => o.id === 'cinema20')

export default function MovieDetails() {
  const { id } = useParams()
  const movie = getMovieById(id)
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const { update } = useTicket()

  const dates = useMemo(() => nextDays(5), [])
  const [selectedDate, setSelectedDate] = useState(dates[0])
  const [formatId, setFormatId] = useState(movie?.formats?.[0] || 'standard')
  const [cinemaId, setCinemaId] = useState(CINEMAS[0].id)
  const [showtime, setShowtime] = useState(null)

  if (!movie) return <NotFound />

  const availableFormats = FORMAT_OPTIONS.filter((f) => movie.formats.includes(f.id))
  const basePrice = 350 + (availableFormats.find((f) => f.id === formatId)?.delta || 0)
  const cinemaOptions = CINEMAS.slice(0, 2)
  const related = nowShowing().filter((m) => m.id !== movie.id).slice(0, 4)

  function handleSelectShowtime(cinema, slot) {
    setCinemaId(cinema.id)
    setShowtime(slot)
  }

  function handleBookTickets() {
    if (!showtime) {
      toast.error('Please select a showtime first')
      return
    }
    update({
      movieId: movie.id,
      cinemaId,
      date: selectedDate.toISOString(),
      formatId,
      showtime,
      seats: [],
    })
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/movies/${movie.id}/seats` } })
      return
    }
    navigate(`/movies/${movie.id}/seats`)
  }

  return (
    <div>
      <section className="relative h-[70vh] min-h-120 flex items-end">
        <img src={movie.backdrop} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/70 to-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 pb-12 w-full">
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <Pill>{movie.genres.join(' / ')}</Pill>
            <Pill tone="gold">{movie.rating}</Pill>
            <Pill tone="outline">{movie.language}</Pill>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl mb-3 max-w-3xl">{movie.title}</h1>
          <p className="text-white/75 max-w-xl text-sm md:text-base mb-4">{movie.synopsis}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm mb-5">
            {movie.score && (
              <span className="flex items-center gap-1 font-semibold">
                <Star size={15} className="text-gold fill-gold" /> {movie.score} ({movie.reviews.toLocaleString()} reviews)
              </span>
            )}
            <span className="flex items-center gap-1 text-muted">
              <Clock size={14} /> {formatRuntime(movie.duration)}
            </span>
            <span className="text-muted">Director: {movie.director}</span>
          </div>
          <Button variant="outline" onClick={() => openTrailer(movie.youtubeTrailerUrl)}>
            <PlayCircle size={16} /> Watch Trailer
          </Button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Select Date */}
          <div>
            <h3 className="flex items-center gap-2 font-semibold mb-3">
              <Calendar size={16} className="text-gold" /> Select Date
            </h3>
            <div className="flex gap-2 flex-wrap">
              {dates.map((d) => {
                const active = d.toDateString() === selectedDate.toDateString()
                return (
                  <button
                    key={d.toISOString()}
                    onClick={() => setSelectedDate(d)}
                    className={`flex flex-col items-center px-4 py-2.5 rounded-xl border min-w-16 transition-colors cursor-pointer ${
                      active ? 'bg-gold text-black border-gold' : 'border-border hover:border-gold/50'
                    }`}
                  >
                    <span className="text-[10px] uppercase font-bold opacity-70">{d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}</span>
                    <span className="text-lg font-bold leading-tight">{d.getDate()}</span>
                    <span className="text-[10px] opacity-70">{d.toDateString() === new Date().toDateString() ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Choose Experience */}
          <div>
            <h3 className="flex items-center gap-2 font-semibold mb-3">
              <PlayCircle size={16} className="text-gold" /> Choose Experience
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {availableFormats.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFormatId(f.id)}
                  className={`rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                    formatId === f.id ? 'bg-gold/10 border-gold' : 'border-border hover:border-gold/40'
                  }`}
                >
                  <p className={`font-semibold text-sm ${formatId === f.id ? 'text-gold' : 'text-white'}`}>{f.label}</p>
                  <p className="text-xs text-muted mt-0.5">{f.delta === 0 ? 'Base Price' : `+NPR ${f.delta}`}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Available Cinemas */}
          <div>
            <h3 className="flex items-center gap-2 font-semibold mb-3">
              <MapPin size={16} className="text-gold" /> Available Cinemas
            </h3>
            <div className="flex flex-col gap-4">
              {cinemaOptions.map((cinema) => {
                const slots = getShowtimes(movie.id, cinema.id)
                return (
                  <div key={cinema.id} className="bg-card border border-border rounded-2xl p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <div>
                        <p className="font-semibold">{cinema.name}</p>
                        <p className="text-xs text-muted flex items-center gap-1">
                          <MapPin size={11} /> {cinema.address}
                        </p>
                      </div>
                      <Pill tone="subtle">{cinema.tier}</Pill>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {slots.map((slot) => {
                        const active = cinemaId === cinema.id && showtime?.time === slot.time
                        return (
                          <button
                            key={slot.time}
                            onClick={() => handleSelectShowtime(cinema, slot)}
                            className={`px-3.5 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                              active ? 'bg-gold text-black border-gold' : 'border-border hover:border-gold/50'
                            }`}
                          >
                            {slot.time}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Cast */}
          <div>
            <h3 className="font-semibold mb-3">Cast</h3>
            <div className="flex flex-wrap gap-4">
              {movie.cast.map((c) => (
                <div key={c} className="flex items-center gap-2.5">
                  <Avatar name={c.replace('Voice: ', '')} size={40} />
                  <span className="text-sm text-white/85">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-2xl p-6 sticky top-24 flex flex-col gap-4">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Booking Summary</p>
            <div className="flex gap-3 pb-4 border-b border-border">
              <img src={movie.poster} alt="" className="w-16 h-24 object-cover rounded-lg" />
              <div>
                <p className="font-semibold leading-tight">{movie.title}</p>
                <p className="text-xs text-muted mt-1">{availableFormats.find((f) => f.id === formatId)?.label} · {cinemaOptions.find((c) => c.id === cinemaId)?.name}</p>
              </div>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted">Date & Time</span>
              <span className="font-medium text-right">
                {selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}, {showtime?.time || '—'}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted">From</span>
              <span className="font-bold text-lg text-gold">NPR {basePrice}</span>
            </div>
            <Button onClick={handleBookTickets} size="lg" className="w-full">
              Book Tickets <ArrowRight size={16} />
            </Button>
            <p className="text-xs text-muted text-center">No convenience fees for Club members</p>

            <div className="bg-gold/10 border border-gold/30 rounded-xl p-4 flex gap-3 items-start">
              <Zap size={18} className="text-gold shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-gold">{flashOffer.title}</p>
                <p className="text-xs text-white/70 mt-0.5">{flashOffer.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* You May Also Like */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="font-display font-bold text-2xl">You May Also Like</h2>
            <p className="text-muted text-sm">Curated based on your cinematic preferences</p>
          </div>
          <Link to="/now-showing" className="text-sm font-semibold text-gold hover:underline flex items-center gap-1">
            View All <ArrowRight size={13} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
          {related.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      </div>
    </div>
  )
}
