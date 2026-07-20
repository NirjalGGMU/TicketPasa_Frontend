// Builds start/end Date objects from the booking's selectedDate + selectedShowtime
// and the movie's duration, then produces a Google Calendar link and a
// downloadable .ics file (used by both Apple Calendar and Outlook).

function parseShowtime(dateISO, timeStr) {
  const date = new Date(dateISO || Date.now())
  const match = /(\d+):(\d+)\s*(AM|PM)/i.exec(timeStr || '')
  if (!match) return date
  let hours = parseInt(match[1], 10)
  const minutes = parseInt(match[2], 10)
  const suffix = match[3].toUpperCase()
  if (suffix === 'PM' && hours !== 12) hours += 12
  if (suffix === 'AM' && hours === 12) hours = 0
  date.setHours(hours, minutes, 0, 0)
  return date
}

export function getShowDateTimeRange(booking, movie) {
  const start = parseShowtime(booking.date, booking.showtime?.time)
  const end = new Date(start.getTime() + (movie?.duration || 120) * 60000)
  return { start, end }
}

function toUtcStamp(date) {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
}

export function buildGoogleCalendarUrl({ title, start, end, details, location }) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${toUtcStamp(start)}/${toUtcStamp(end)}`,
    details: details || '',
    location: location || '',
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

function escapeICS(text = '') {
  return text.replace(/[\\,;]/g, (m) => `\\${m}`).replace(/\n/g, '\\n')
}

export function buildICSContent({ title, start, end, details, location, uid }) {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//TicketPasa//Booking//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${uid || `${Date.now()}@ticketpasa.com`}`,
    `DTSTAMP:${toUtcStamp(new Date())}`,
    `DTSTART:${toUtcStamp(start)}`,
    `DTEND:${toUtcStamp(end)}`,
    `SUMMARY:${escapeICS(title)}`,
    `DESCRIPTION:${escapeICS(details || '')}`,
    `LOCATION:${escapeICS(location || '')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}

export function downloadICS(filename, icsContent) {
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
