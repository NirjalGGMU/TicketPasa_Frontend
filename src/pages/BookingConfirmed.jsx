import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { CheckCircle2, Download, Ticket, Loader2 } from 'lucide-react'
import { getMovieById, formatRuntime } from '../data/movies'
import { CINEMAS } from '../data/cinemas'
import { useTicket } from '../context/TicketContext'
import { useLoyalty } from '../context/LoyaltyContext'
import TicketQRCode from '../components/ticket/TicketQRCode'
import Button from '../components/ui/Button'
import AddToCalendarButtons from '../components/booking/AddToCalendarButtons'
import { downloadTicketAsPDF } from '../utils/downloadTicket'
import NotFound from './NotFound'

const POINTS_PER_NPR = 0.1 // 1 point per NPR 10 spent

export default function BookingConfirmed() {
  const { booking, confirm, totals } = useTicket()
  const { addPoints } = useLoyalty()
  const navigate = useNavigate()
  const didConfirm = useRef(false)
  const [downloading, setDownloading] = useState(false)
  const [pointsEarned, setPointsEarned] = useState(0)

  useEffect(() => {
    if (!booking.bookingId && !didConfirm.current && booking.seats.length > 0) {
      didConfirm.current = true
      const earned = Math.round(totals.total * POINTS_PER_NPR)
      addPoints(earned)
      setPointsEarned(earned)
      confirm()
      toast.success(`+${earned} Club TicketPasa points earned!`)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [booking.bookingId, booking.seats.length, confirm])

  const movie = getMovieById(booking.movieId)
  const cinema = CINEMAS.find((c) => c.id === booking.cinemaId)

  if (!movie || booking.seats.length === 0) return <NotFound />

  async function handleDownload() {
    setDownloading(true)
    try {
      await downloadTicketAsPDF(booking.bookingId)
      toast.success('Ticket downloaded as PDF')
    } catch (err) {
      console.error('PDF generation failed:', err)
      toast.error('Could not generate PDF. Please try again.')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 pt-28 pb-20 text-center">
      <div className="w-16 h-16 rounded-full bg-confirmed/15 border border-confirmed/40 flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 className="text-confirmed" size={32} />
      </div>
      <h1 className="font-display font-extrabold text-3xl md:text-4xl mb-2">Booking Successful!</h1>
      <p className="text-muted mb-3">Your cinematic journey starts here. Enjoy the show!</p>
      {pointsEarned > 0 && (
        <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold bg-gold/10 border border-gold/30 rounded-full px-4 py-1.5 mb-10">
          ⭐ +{pointsEarned} Club TicketPasa points earned
        </p>
      )}
      {pointsEarned === 0 && <div className="mb-10" />}

      <div className="bg-card border border-gold/40 rounded-2xl overflow-hidden grid md:grid-cols-[1fr_1.4fr] text-left">
        <img src={movie.backdrop} alt="" className="w-full h-48 md:h-full object-cover" />
        <div id="ticket-to-download" className="p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted">TICKET CONFIRMATION #{booking.bookingId}</p>
            <span className="text-[11px] font-bold bg-gold text-black px-2 py-0.5 rounded-md">{movie.rating}</span>
          </div>
          <div>
            <p className="font-display font-bold text-xl">{movie.title}</p>
            <p className="text-sm text-muted">{movie.genres.join(', ')} · {formatRuntime(movie.duration)}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-muted uppercase">Date & Time</p>
              <p className="font-medium">{new Date(booking.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}, {booking.showtime?.time}</p>
            </div>
            <div>
              <p className="text-xs text-muted uppercase">Theater</p>
              <p className="font-medium">{cinema?.name}</p>
            </div>
            <div>
              <p className="text-xs text-muted uppercase">Seats</p>
              <p className="font-medium">{booking.seats.map((s) => s.id).join(', ')} · {booking.seats.length} Tickets</p>
            </div>
            <div>
              <p className="text-xs text-muted uppercase">Total Paid</p>
              <p className="font-medium">NPR {totals.total.toLocaleString()} via {booking.paymentMethod}</p>
            </div>
          </div>
          <div className="flex flex-col items-center pt-2">
            <TicketQRCode value={`TICKETPASA|${booking.bookingId}|${movie.id}|${booking.seats.map((s) => s.id).join('-')}`} size={140} />
            <p className="text-[11px] text-muted mt-2 tracking-widest uppercase">Scan at Entrance</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-3 mt-8 mb-8">
        <Button onClick={() => navigate('/e-ticket')} size="lg">
          <Ticket size={16} /> View E-Ticket
        </Button>
        <Button variant="outline" size="lg" onClick={handleDownload} disabled={downloading}>
          {downloading ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
          {downloading ? 'Generating PDF...' : 'Download Ticket'}
        </Button>
      </div>

      <AddToCalendarButtons movie={movie} cinema={cinema} />

      <p className="text-xs text-muted mt-8">A confirmation email and SMS have been sent to your registered contact.</p>
    </div>
  )
}
