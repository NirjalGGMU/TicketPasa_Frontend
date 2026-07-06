import { p } from './images'

// x/y are percentage positions on the stylized Nepal map (NepalMap component)
export const CINEMAS = [
  {
    id: 'qfx-civil-mall',
    name: 'QFX Civil Mall',
    city: 'Kathmandu',
    address: 'Sundhara, Kathmandu',
    tier: 'IMAX',
    screens: 6,
    capacity: 940,
    accessibility: ['wheelchair', 'parking', 'foodcourt'],
    image: p('crowdedTheaterRed', 800, 500),
    rating: 4.8,
    reviews: 10240,
    blurb: 'The premier IMAX experience in Nepal, with Dolby Atmos on every screen.',
    x: 52, y: 46,
  },
  {
    id: 'qfx-labim-mall',
    name: 'QFX Labim Mall',
    city: 'Lalitpur',
    address: 'Pulchowk, Lalitpur',
    tier: 'Premium',
    screens: 5,
    capacity: 720,
    accessibility: ['wheelchair', 'parking'],
    image: p('emptyCinemaScreen', 800, 500),
    rating: 4.6,
    reviews: 6110,
    blurb: 'Boutique-style premium screens in the heart of Pulchowk.',
    x: 55, y: 49,
  },
  {
    id: 'big-movies-baneshwor',
    name: 'Big Movies',
    city: 'Kathmandu',
    address: 'New Baneshwor, Kathmandu',
    tier: 'Standard',
    screens: 4,
    capacity: 680,
    accessibility: ['parking'],
    image: p('emptyRedAuditorium', 800, 500),
    rating: 4.3,
    reviews: 4870,
    blurb: 'Reliable everyday screenings with the widest showtime spread in the valley.',
    x: 54, y: 44,
  },
  {
    id: 'big-movies-city-centre',
    name: 'Big Movies',
    city: 'Kathmandu',
    address: 'City Centre, Kamalpokhari',
    tier: '4K',
    screens: 3,
    capacity: 420,
    accessibility: ['parking'],
    image: p('neonCinemaFacade', 800, 500),
    rating: 4.2,
    reviews: 3010,
    blurb: 'Compact 4K screens right above City Centre mall.',
    x: 53, y: 45,
  },
  {
    id: 'midtown-galleria',
    name: 'Midtown Galleria',
    city: 'Kathmandu',
    address: 'New Road, Kathmandu',
    tier: 'Gold Class',
    screens: 3,
    capacity: 380,
    accessibility: ['wheelchair'],
    image: p('ornateGoldTheater', 800, 500),
    rating: 4.7,
    reviews: 2870,
    blurb: 'Recliner Gold Class seating with in-seat service.',
    x: 52, y: 47,
  },
  {
    id: 'one-cinemas-pokhara',
    name: 'One Cinemas Pokhara',
    city: 'Pokhara',
    address: 'Lakeside, Ward 6, Pokhara',
    tier: 'Luxury',
    screens: 3,
    capacity: 420,
    accessibility: ['wheelchair', 'parking'],
    image: p('emptyRedAuditorium', 800, 500),
    rating: 4.5,
    reviews: 2210,
    blurb: 'Lakeside views meet luxury recliners and a full Dolby Atmos lineup.',
    x: 30, y: 52,
  },
  {
    id: 'fcube-biratnagar',
    name: 'FCube Cinemas',
    city: 'Biratnagar',
    address: 'Traffic Chowk, Biratnagar',
    tier: 'Family Friendly',
    screens: 2,
    capacity: 300,
    accessibility: ['parking'],
    image: p('emptyCinemaScreen', 800, 500),
    rating: 4.1,
    reviews: 1540,
    blurb: 'Biratnagar’s go-to family cinema, now with two renovated screens.',
    x: 78, y: 58,
  },
]

export const CITIES = ['Kathmandu', 'Lalitpur', 'Pokhara', 'Biratnagar']

export function getCinemasByCity(city) {
  if (!city || city === 'All Cities') return CINEMAS
  return CINEMAS.filter((c) => c.city === city)
}

// Deterministic showtime generator so every movie/cinema pair has consistent times
export function getShowtimes(movieId, cinemaId) {
  let seed = 0
  for (const ch of movieId + cinemaId) seed += ch.charCodeAt(0)
  const base = [10, 13, 16, 19, 22]
  const count = 3 + (seed % 2)
  return base.slice(0, count).map((h) => {
    const min = seed % 2 === 0 ? '00' : '30'
    const hour12 = h > 12 ? h - 12 : h
    const suffix = h >= 12 ? 'PM' : 'AM'
    return {
      time: `${hour12}:${min} ${suffix}`,
      hall: `Hall ${1 + ((seed + h) % 4)}`,
      soldPercent: (seed * h) % 100,
    }
  })
}
