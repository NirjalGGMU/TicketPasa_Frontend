import { useState } from 'react'
import toast from 'react-hot-toast'
import { Download, Share2, ShieldCheck, Loader2 } from 'lucide-react'
import { getMovieById, formatRuntime } from '../data/movies'
import { CINEMAS } from '../data/cinemas'
import { useTicket } from '../context/TicketContext'
import TicketQRCode from '../components/ticket/TicketQRCode'
import Logo from '../components/icons/Logo'
import Button from '../components/ui/Button'
import AddToCalendarButtons from '../components/booking/AddToCalendarButtons'
import { downloadTicketAsPDF } from '../utils/downloadTicket'
import NotFound from './NotFound'

export default function ETicket() {
  const { booking } = useTicket()
  const movie = getMovieById(booking.movieId)
  const cinema = CINEMAS.find((c) => c.id === booking.cinemaId)
  const [downloading, setDownloading] = useState(false)

  if (!movie || !booking.bookingId) return <NotFound />

  const dateStr = new Date(booking.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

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
    <div className="max-w-4xl mx-auto px-4 md:px-8 pt-28 pb-20">
      <h1 className="font-display font-bold text-2xl md:text-3xl mb-8 text-center">Your E-Ticket</h1>

      <div id="ticket-to-download" className="rounded-2xl border-2 border-gold bg-card overflow-hidden shadow-[0_0_40px_rgba(245,197,24,0.15)]">
        <div className="flex flex-col md:flex-row">
          <div className="flex-1 p-6 md:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <Logo />
              <span className="text-[11px] font-bold bg-gold text-black px-2 py-0.5 rounded-md">{movie.rating}</span>
            </div>

            <div>
              <p className="font-display font-bold text-2xl md:text-3xl leading-tight mb-1">{movie.title}</p>
              <p className="text-sm text-muted">{movie.genres.join(' / ')} · {formatRuntime(movie.duration)}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 text-sm">
              <div>
                <p className="text-[11px] uppercase text-muted mb-1">Date</p>
                <p className="font-semibold">{dateStr}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase text-muted mb-1">Time</p>
                <p className="font-semibold">{booking.showtime?.time}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase text-muted mb-1">Seats</p>
                <p className="font-semibold">{booking.seats.map((s) => s.id).join(', ')}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase text-muted mb-1">Cinema Hall</p>
                <p className="font-semibold">{cinema?.name}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-dashed border-border">
              <div>
                <p className="text-[11px] uppercase text-muted">Booking ID</p>
                <p className="font-bold text-gold">{booking.bookingId}</p>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-confirmed">
                <ShieldCheck size={14} /> Verified Purchase
              </div>
            </div>
          </div>

          <div className="hidden md:block w-px bg-linear-to-b from-transparent via-border to-transparent" />
          <div className="border-t md:border-t-0 border-dashed border-border" />

          <div className="w-full md:w-64 p-6 md:p-8 flex flex-col items-center justify-center gap-4 bg-black/20">
            <TicketQRCode value={`TICKETPASA|${booking.bookingId}|${movie.id}`} size={180} />
            <p className="text-[11px] text-muted tracking-widest uppercase text-center">Scan at cinema entrance for entry</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 mt-8 mb-6">
        <Button variant="outline" onClick={handleDownload} disabled={downloading}>
          {downloading ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />}
          {downloading ? 'Generating PDF...' : 'Download PDF'}
        </Button>
        <Button variant="outline" onClick={() => toast.success('Share link copied!')}>
          <Share2 size={15} /> Share
        </Button>
      </div>

      <AddToCalendarButtons movie={movie} cinema={cinema} />
    </div>
  )
}
