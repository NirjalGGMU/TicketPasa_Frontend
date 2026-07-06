export const BOOKINGS = [
  { id: 'TP-20394', movie: 'The Cosmic Ascent', cinema: 'QFX Civil Mall', customer: 'Aaryan Sharma', date: '2026-07-10', time: '18:30', amount: 1250, status: 'Confirmed', seats: ['J12', 'J13'] },
  { id: 'TP-20395', movie: 'Shadow Protocol', cinema: 'QFX Civil Mall', customer: 'Sita Rai', date: '2026-07-10', time: '19:15', amount: 850, status: 'Pending', seats: ['E4'] },
  { id: 'TP-20396', movie: 'Moksham', cinema: 'Big Movies', customer: 'Rajesh Hamal', date: '2026-07-11', time: '20:00', amount: 1100, status: 'Confirmed', seats: ['F5', 'F6'] },
  { id: 'TP-20397', movie: 'Iron Dynasty', cinema: 'FCube Cinemas', customer: 'Maya Gurung', date: '2026-07-12', time: '10:30', amount: 2400, status: 'Cancelled', seats: ['C1', 'C2', 'C3'] },
  { id: 'TP-20398', movie: 'Nebula Rising', cinema: 'QFX Labim Mall', customer: 'Kripa Adhikari', date: '2026-07-12', time: '16:00', amount: 900, status: 'Confirmed', seats: ['D8'] },
  { id: 'TP-20399', movie: 'The Last Encore', cinema: 'Midtown Galleria', customer: 'Sunil Bahadur', date: '2026-07-13', time: '13:45', amount: 1500, status: 'Pending', seats: ['G2', 'G3'] },
  { id: 'TP-20400', movie: 'Crystal Realms', cinema: 'One Cinemas Pokhara', customer: 'Nisha Poudel', date: '2026-07-13', time: '11:00', amount: 700, status: 'Confirmed', seats: ['B6'] },
  { id: 'TP-20401', movie: 'The Midnight Fog', cinema: 'Big Movies', customer: 'Anup Shrestha', date: '2026-07-14', time: '21:30', amount: 950, status: 'Cancelled', seats: ['H10'] },
]

export const PROFILE_BOOKING_HISTORY = [
  { id: 'TP-20410', movie: 'The Cosmic Ascent', cinema: 'QFX Civil Mall', date: '2026-08-24', time: '18:30', status: 'Upcoming', poster: null },
  { id: 'TP-19871', movie: 'Iron Dynasty', cinema: 'Big Movies', date: '2026-06-12', time: '15:00', status: 'Confirmed', poster: null },
  { id: 'TP-19654', movie: 'Shadow Protocol', cinema: 'FCube Cinemas', date: '2026-05-05', time: '21:15', status: 'Cancelled', refund: true, poster: null },
]

export const ADMIN_LOGS = [
  { id: 1, text: 'Admin approved Transaction #TP-884918', time: '5 minutes ago', tone: 'success' },
  { id: 2, text: 'System auto-cancelled expired Transaction #TP-884919', time: '12 minutes ago', tone: 'danger' },
  { id: 3, text: 'New booking received from Sita Devi', time: '20 minutes ago', tone: 'success' },
  { id: 4, text: 'Admin updated showtime for Iron Dynasty at QFX Civil Mall', time: '41 minutes ago', tone: 'neutral' },
]

export const RECENT_REPORTS = [
  { id: 1, name: 'Q3 Festival Forecast', range: 'Sep 1 - Sep 30', status: 'READY' },
  { id: 2, name: 'Dashain Premium Share', range: 'Sep 15 - Oct 15', status: 'READY' },
  { id: 3, name: 'Weekly Partner Payouts', range: 'Current Week', status: 'PROCESSING' },
]
