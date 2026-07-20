import toast from 'react-hot-toast'
import { CalendarDays, Apple, Mail } from 'lucide-react'
import Button from '../ui/Button'
import { useTicket } from '../../context/TicketContext'
import { getShowDateTimeRange, buildGoogleCalendarUrl, buildICSContent, downloadICS } from '../../utils/calendar'

export default function AddToCalendarButtons({ movie, cinema }) {
  const { booking } = useTicket()
  const { start, end } = getShowDateTimeRange(booking, movie)

  const eventDetails = {
    title: `${movie.title} — TicketPasa`,
    start,
    end,
    details: `Booking ID: ${booking.bookingId}\nSeats: ${booking.seats.map((s) => s.id).join(', ')}\nBook again at TicketPasa.`,
    location: cinema?.name ? `${cinema.name}, ${cinema.address}` : 'TicketPasa Cinema',
  }

  function handleGoogle() {
    window.open(buildGoogleCalendarUrl(eventDetails), '_blank', 'noopener,noreferrer')
  }

  function handleICS(providerLabel) {
    const ics = buildICSContent({ ...eventDetails, uid: `${booking.bookingId}@ticketpasa.com` })
    downloadICS(`TicketPasa-${booking.bookingId}.ics`, ics)
    toast.success(`${providerLabel} event downloaded`)
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="outline" onClick={handleGoogle}>
        <CalendarDays size={15} /> Google Calendar
      </Button>
      <Button variant="outline" onClick={() => handleICS('Apple Calendar')}>
        <Apple size={15} /> Apple Calendar
      </Button>
      <Button variant="outline" onClick={() => handleICS('Outlook')}>
        <Mail size={15} /> Outlook
      </Button>
    </div>
  )
}
