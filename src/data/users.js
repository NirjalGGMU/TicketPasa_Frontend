export const CURRENT_USER = {
  id: 'u-1001',
  name: 'Aaryan Sharma',
  email: 'aryansharma.cinema@mail.com',
  mobile: '+977-9800000000',
  homeCinema: 'QFX Civil Mall, Kathmandu',
  memberSince: '2022-12-01',
  tier: 'Gold',
  points: 2450,
  freePopcorn: 2,
  guestPasses: 1,
  pointsEarned: 12000,
}

export const MEMBERSHIP_TIERS = [
  {
    id: 'silver',
    name: 'Silver',
    range: '0 - 999 PTS',
    min: 0,
    max: 999,
    perks: ['Standard booking access', 'Birthday combo voucher'],
  },
  {
    id: 'gold',
    name: 'Gold',
    range: '1,000 - 4,999 PTS',
    min: 1000,
    max: 4999,
    perks: ['2x Point Multiplier', 'Birthday Treats', 'Priority Booking'],
  },
  {
    id: 'platinum',
    name: 'Platinum',
    range: '5,000+ PTS',
    min: 5000,
    max: Infinity,
    perks: ['Lounge access', 'Private screenings', 'Zero web fees'],
  },
]

export const REWARD_MILESTONES = [
  { points: 1500, label: 'Free Soda' },
  { points: 2050, label: 'Free Popcorn' },
  { points: 3500, label: 'BOGO Ticket' },
  { points: 5000, label: 'Private Hall' },
]

export const PRIVILEGES = [
  { icon: 'popcorn', title: 'Free Popcorn (M)', description: 'Valid on any Wednesday showtime.' },
  { icon: 'ticket', title: 'Priority Booking', description: 'Access tickets 24 hours before public release.' },
  { icon: 'cake', title: 'Birthday Surprise', description: 'Special combo for your special month.' },
  { icon: 'credit-card', title: 'Zero Web Fees', description: 'No convenience fee on any online transaction.' },
]

export const ADMIN_USERS = [
  { id: 1, name: 'Alex Thompson', email: 'alex.t@ticketpasa.com', role: 'Admin', tier: 'Gold', bookings: 124, status: 'Active' },
  { id: 2, name: 'Maya Rodriguez', email: 'maya.r@mail.com', role: 'User', tier: 'Silver', bookings: 42, status: 'Active' },
  { id: 3, name: 'Daniel Chen', email: 'daniel.chen@mail.com', role: 'User', tier: 'Gold', bookings: 89, status: 'Active' },
  { id: 4, name: 'Sarah Jenkins', email: 's.jenkins@mail.com', role: 'User', tier: 'Silver', bookings: 5, status: 'Suspended' },
  { id: 5, name: 'Bibek Thapa', email: 'bibek.thapa@mail.com', role: 'User', tier: 'Platinum', bookings: 210, status: 'Active' },
  { id: 6, name: 'Kripa Adhikari', email: 'kripa.a@mail.com', role: 'User', tier: 'Silver', bookings: 12, status: 'Active' },
  { id: 7, name: 'Rajesh Hamal', email: 'rajesh.hamal@ticketpasa.com', role: 'Admin', tier: 'Gold', bookings: 67, status: 'Active' },
  { id: 8, name: 'Sunita Lama', email: 'sunita.lama@mail.com', role: 'User', tier: 'Silver', bookings: 3, status: 'Suspended' },
]
