import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Timer, ArrowRight } from 'lucide-react'
import { getMovieById } from '../data/movies'
import { CINEMAS } from '../data/cinemas'
import { useTicket } from '../context/TicketContext'
import SeatMap, { generateBookedSeats, tierForRow } from '../components/seat/SeatMap'
import Button from '../components/ui/Button'
import NotFound from './NotFound'

const SESSION_SECONDS = 10 * 60

export default function SeatSelection() {
  const { booking, toggleSeat, totals } = useTicket()
  const navigate = useNavigate()
  const movie = getMovieById(booking.movieId)
  const cinema = CINEMAS.find((c) => c.id === booking.cinemaId) || CINEMAS[0]

  const bookedSeats = useMemo(() => (movie ? generateBookedSeats(movie.id, cinema.id) : new Set()), [movie, cinema])
  const selectedSet = useMemo(() => new Set(booking.seats.map((s) => s.id)), [booking.seats])

  const [secondsLeft, setSecondsLeft] = useState(SESSION_SECONDS)
  const hadSeatsRef = useRef(false)
  const clearedRef = useRef(false)
  const seatCount = booking.seats.length

  useEffect(() => {
    const hasSeats = seatCount > 0
    if (hasSeats && !hadSeatsRef.current) {
      setSecondsLeft(SESSION_SECONDS)
      clearedRef.current = false
    }
    hadSeatsRef.current = hasSeats
  }, [seatCount])

  useEffect(() => {
    if (seatCount === 0) return
    const interval = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(interval)
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [seatCount > 0])

  useEffect(() => {
    if (secondsLeft === 0 && seatCount > 0 && !clearedRef.current) {
      clearedRef.current = true
      booking.seats.forEach((s) => toggleSeat(s))
      toast.error('Session expired — your seats have been released.')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, seatCount])

  if (!movie) return <NotFound />

  function handleToggle(seatId) {
    const row = seatId.replace(/[0-9]/g, '')
    const tier = tierForRow(row)
    toggleSeat({ id: seatId, tier: tier.name, price: tier.price })
  }

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const secs = String(secondsLeft % 60).padStart(2, '0')
  const urgent = secondsLeft <= 120 && booking.seats.length > 0

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 pt-28 pb-20">
      <div className="text-center mb-8">
        <p className="text-xs uppercase tracking-widest text-muted mb-2">Now Selecting Seats For</p>
        <h1 className="font-display font-bold text-2xl md:text-3xl mb-1">{movie.title}</h1>
        <p className="text-muted text-sm">
          {cinema.name}, {cinema.address} · {booking.showtime?.time || 'Select a time'}
        </p>
      </div>

      {booking.seats.length > 0 && (
        <div className={`flex items-center justify-center gap-2 mb-8 font-mono font-bold text-lg ${urgent ? 'text-cancelled' : 'text-gold'}`}>
          <Timer size={18} />
          {mins}:{secs}
          <span className="text-xs font-sans font-normal text-muted ml-1">remaining to complete booking</span>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6 md:p-8">
          <SeatMap bookedSeats={bookedSeats} selectedSeats={selectedSet} onToggleSeat={handleToggle} />
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-4 lg:sticky lg:top-24 self-start">
          <h3 className="font-display font-bold">Your Selection</h3>
          {booking.seats.length === 0 ? (
            <p className="text-sm text-muted italic">No seats selected yet. Tap a seat to begin.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {booking.seats.map((s) => (
                <div key={s.id} className="flex justify-between text-sm bg-white/5 rounded-lg px-3 py-2">
                  <span className="font-semibold">{s.id} <span className="text-muted">· {s.tier}</span></span>
                  <span className="text-gold font-semibold">NPR {s.price}</span>
                </div>
              ))}
            </div>
          )}
          <div className="border-t border-border pt-4 flex justify-between items-baseline">
            <span className="text-sm text-muted">Total Amount</span>
            <span className="font-display font-bold text-2xl text-gold">NPR {totals.seatTotal}</span>
          </div>
          <Button size="lg" disabled={booking.seats.length === 0} onClick={() => navigate('/checkout')} className="w-full">
            Proceed to Checkout <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  )
}
