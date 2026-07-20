// TMDB image path -> full URL helpers (per-film, so posters/backdrops are
// exactly the real, verified TMDB assets for each title, not placeholders).
function poster(path) {
  return `https://image.tmdb.org/t/p/w500${path}`
}
function backdrop(path) {
  return `https://image.tmdb.org/t/p/original${path}`
}
function yt(id) {
  return `https://www.youtube.com/watch?v=${id}`
}

export const GENRES = [
  'Action', 'Adventure', 'Comedy', 'Animation', 'Family', 'Thriller', 'Romance',
  'Drama', 'Fantasy', 'Social', 'Horror', 'Musical', 'Superhero',
]

export const LANGUAGES = ['English', 'Hindi', 'Telugu', 'Nepali']

export const FORMAT_OPTIONS = [
  { id: 'standard', label: 'Standard', delta: 0 },
  { id: 'imax3d', label: 'IMAX 3D', delta: 300 },
  { id: 'dolby', label: 'Dolby Atmos', delta: 200 },
  { id: '4dx', label: '4DX', delta: 500 },
]

export const MOVIES = [
  // ---------- Now Showing ----------
  {
    id: 'welcome-to-the-jungle',
    title: 'Welcome to the Jungle',
    genres: ['Action', 'Adventure', 'Comedy'],
    language: 'English',
    rating: 'PG',
    duration: 119,
    score: 6.9,
    reviews: 8560,
    status: 'now-showing',
    trending: true,
    releaseDate: '2026-07-01',
    synopsis:
      'Four teenagers discover an old video game console and are drawn into the game’s jungle setting, literally becoming the adult avatars they chose. They soon discover that you don’t just play Jumanji, you must survive it.',
    director: 'Jake Kasdan',
    cast: ['Dwayne Johnson', 'Kevin Hart', 'Jack Black', 'Karen Gillan'],
    poster: poster('/pSgXKPU5h6U89ipF7HBYajvYt7j.jpg'),
    backdrop: backdrop('/rz3TAyd5kmiJmozp3GUbYeB5Kep.jpg'),
    youtubeTrailerUrl: yt('2QKg5SZ_35I'),
    formats: ['standard', 'imax3d', 'dolby'],
  },
  {
    id: 'minions-and-monsters',
    title: 'Minions & Monsters',
    genres: ['Animation', 'Family', 'Comedy'],
    language: 'English',
    rating: 'PG',
    duration: 90,
    score: 6.2,
    reviews: 3940,
    status: 'now-showing',
    releaseDate: '2026-07-01',
    synopsis:
      'Taking place in 1927, the Minions try to make a monster movie of their own in Old Hollywood — the true story of how they conquered Hollywood, became movie stars, lost everything, unleashed monsters onto the world, and then banded together to save the planet from the mayhem they had just created.',
    director: 'Pierre Coffin',
    cast: ['Pierre Coffin (voice)', 'Steve Carell (voice)', 'Allison Janney', 'Christoph Waltz', 'Jeff Bridges'],
    poster: poster('/nz7i42yhLIJ4ve9JKgM6NthoLHO.jpg'),
    backdrop: backdrop('/xMoXsOgF0hBP7iVj7ZPIrFtTeL3.jpg'),
    youtubeTrailerUrl: yt('QCknVknV2Tc'),
    formats: ['standard', 'imax3d'],
  },
  {
    id: 'alpha',
    title: 'Alpha',
    genres: ['Action', 'Thriller'],
    language: 'Hindi',
    rating: 'Adult 18+',
    duration: 141,
    score: 5.8,
    reviews: 2210,
    status: 'now-showing',
    releaseDate: '2026-07-03',
    synopsis:
      'When Sita, a highly trained assassin raised in isolation as a super-soldier by a rogue commander, discovers the dark truth about her family and her stolen childhood, she teams up with her long-lost sister to take down her creator and his illicit military program.',
    director: 'Shiv Rawail',
    cast: ['Alia Bhatt', 'Sharvari', 'Anil Kapoor', 'Bobby Deol'],
    poster: poster('/fQRbBCbqortBDx3PixdpU50oVDj.jpg'),
    backdrop: backdrop('/b4WXm5ahmtubYXy3wqHUG2nUKoM.jpg'),
    youtubeTrailerUrl: yt('0d4nirTymmg'),
    formats: ['standard', 'dolby', '4dx'],
  },
  {
    id: 'cocktail-2',
    title: 'Cocktail 2',
    genres: ['Romance', 'Drama', 'Comedy'],
    language: 'Hindi',
    rating: 'Adult 18+',
    duration: 149,
    score: 5.4,
    reviews: 1870,
    status: 'now-showing',
    releaseDate: '2026-06-19',
    synopsis:
      'After a decade together, Diya and Kunal’s relationship is shaken when Ally, an old friend, re-enters their lives. What begins as a plan between two women spirals into chaos, triggering a hilarious, emotional rollercoaster.',
    director: 'Homi Adajania',
    cast: ['Shahid Kapoor', 'Rashmika Mandanna', 'Kriti Sanon'],
    poster: poster('/oIQmtByV1LtEQSwM4EpdLTyoSlM.jpg'),
    backdrop: backdrop('/6tROOVmV5vRymO2g52aR8kWlfoT.jpg'),
    youtubeTrailerUrl: yt('7Hd-xT-bGi4'),
    formats: ['standard', 'dolby'],
  },
  {
    id: 'nagabandham-secret-treasure',
    title: 'Nagabandham – The Secret Treasure',
    genres: ['Action', 'Fantasy', 'Adventure'],
    language: 'Telugu',
    rating: 'PG',
    duration: 196,
    score: 6.6,
    reviews: 1340,
    status: 'now-showing',
    releaseDate: '2026-07-03',
    synopsis:
      'A chosen warrior protects a mystical, serpent-bound Himalayan temple from those seeking to steal the power of the Brahma Kamalam, a divine relic — an epic exploration of ancient rituals and sacred traditions.',
    director: 'Abhishek Nama',
    cast: ['Virat Karrna', 'Nabha Natesh'],
    poster: poster('/7r4QUxZ454CSIRLWa1vjNyBG5xk.jpg'),
    backdrop: poster('/7r4QUxZ454CSIRLWa1vjNyBG5xk.jpg'),
    youtubeTrailerUrl: yt('YodlcWzg-V0'),
    formats: ['standard', 'imax3d', '4dx'],
  },
  {
    id: 'gauthali',
    title: 'Gauthali',
    genres: ['Drama', 'Social', 'Family'],
    language: 'Nepali',
    rating: 'PG',
    duration: 120,
    score: 7.4,
    reviews: 640,
    status: 'now-showing',
    releaseDate: '2026-07-17',
    synopsis:
      'A girl forced into marriage as a child, denied schooling and stripped of her childhood by rigid tradition, endures betrayal, violence, and loss — yet turns to education as a form of resistance, rebuilding her life and challenging the customs that tried to erase her.',
    director: 'Kapil Rijal',
    cast: ['Arun Chhetri', 'Simran Khadka', 'Madan Krishna Shrestha', 'Prakash Ghimire'],
    poster: poster('/2PMFjuu42AMnwqAcf30SViicAvx.jpg'),
    backdrop: backdrop('/7OPeyux2cEmY9fyxwSliGgavzvC.jpg'),
    youtubeTrailerUrl: yt('x95ujWkuYFU'),
    formats: ['standard'],
  },
  // ---------- Upcoming ----------
  {
    id: 'evil-dead-burn',
    title: 'Evil Dead Burn',
    genres: ['Horror', 'Thriller'],
    language: 'English',
    rating: 'Adult 18+',
    duration: 110,
    score: null,
    reviews: 0,
    status: 'upcoming',
    releaseDate: '2026-07-10',
    synopsis:
      'After the loss of her husband, a woman seeks solace with her in-laws in their secluded family home. As one by one they are transformed into Deadites — turning the gathering into a family reunion from hell — she discovers that the vows she took in life live on even in death.',
    director: 'Sébastien Vaniček',
    cast: ['Souheila Yacoub', 'Tandi Wright', 'Hunter Doohan', 'Luciane Buchanan'],
    poster: poster('/ztadKzIIR0ERYqpHteaPFtk7inP.jpg'),
    backdrop: backdrop('/A5Tz6ogGt4VV8NESG9oWVct5bo1.jpg'),
    youtubeTrailerUrl: yt('qVk-tcCqcjY'),
    formats: ['standard', 'dolby'],
  },
  {
    id: 'moana',
    title: 'Moana',
    genres: ['Adventure', 'Family', 'Musical'],
    language: 'English',
    rating: 'U',
    duration: 115,
    score: null,
    reviews: 0,
    status: 'upcoming',
    releaseDate: '2026-07-10',
    synopsis:
      'A bold wayfinder sets sail beyond the reef of her island home for the first time, teaming with the once-mighty demigod Maui on an unforgettable voyage to restore prosperity to her people, in this live-action reimagining of the beloved tale.',
    director: 'Thomas Kail',
    cast: ['Dwayne Johnson', "Catherine Laga'aia", 'Rena Owen', 'John Tui', 'Frankie Adams'],
    poster: poster('/zKVgiv5qHCvCLT4A2ymJi5QeXDH.jpg'),
    backdrop: backdrop('/c6BPbkO5Npt1OdwttAxCFo06wtH.jpg'),
    youtubeTrailerUrl: yt('GjRzrsc9fRI'),
    formats: ['standard', 'imax3d', 'dolby'],
  },
  {
    id: 'dhamaal-4',
    title: 'Dhamaal 4',
    genres: ['Comedy', 'Adventure'],
    language: 'Hindi',
    rating: 'PG',
    duration: 143,
    score: null,
    reviews: 0,
    status: 'upcoming',
    releaseDate: '2026-07-10',
    synopsis:
      'A treasure hunt reunites a chaotic crew of friends and rivals in the fourth installment of the beloved Dhamaal franchise, delivering non-stop slapstick mayhem across a race for hidden riches.',
    director: 'Indra Kumar',
    cast: ['Ajay Devgn', 'Arshad Warsi', 'Riteish Deshmukh', 'Jaaved Jaaferi'],
    poster: poster('/5d7hpbefNiuebl5eqP5cRrckVxs.jpg'),
    backdrop: backdrop('/95sjD0dRajtU6SKD6Gq6PtrGoGY.jpg'),
    youtubeTrailerUrl: yt('IG-eByZdz6Y'),
    formats: ['standard'],
  },
  {
    id: 'the-odyssey',
    title: 'The Odyssey',
    genres: ['Adventure', 'Action', 'Fantasy'],
    language: 'English',
    rating: 'Adult 18+',
    duration: 172,
    score: null,
    reviews: 0,
    status: 'upcoming',
    releaseDate: '2026-07-17',
    synopsis:
      'Odysseus, the legendary king of Ithaca, embarks on a long and perilous journey home following the Trojan War, confronting mythic monsters, vengeful gods, and trials that test both his cunning and his humanity as he strives to reunite with his wife, Penelope.',
    director: 'Christopher Nolan',
    cast: ['Matt Damon', 'Tom Holland', 'Anne Hathaway', 'Robert Pattinson', "Lupita Nyong'o", 'Zendaya', 'Charlize Theron'],
    poster: poster('/5rhTDKUhPYvpdQIijFIs5VoWsON.jpg'),
    backdrop: backdrop('/m3Pom6pbD51bBv3syz8NMHda3fz.jpg'),
    youtubeTrailerUrl: yt('Sk6LZrA2JSQ'),
    formats: ['standard', 'imax3d', '4dx'],
  },
  {
    id: 'spider-man-brand-new-day',
    title: 'Spider-Man: Brand New Day',
    genres: ['Action', 'Adventure', 'Superhero'],
    language: 'English',
    rating: 'PG',
    duration: 150,
    score: null,
    reviews: 0,
    status: 'upcoming',
    releaseDate: '2026-07-31',
    synopsis:
      'Four years after erasing himself from the memories of those he loves, Peter Parker fights crime full-time as Spider-Man in a city that no longer knows his name — until a surprising new threat forces him to confront who he’s become.',
    director: 'Destin Daniel Cretton',
    cast: ['Tom Holland', 'Zendaya', 'Sadie Sink', 'Jacob Batalon', 'Jon Bernthal', 'Mark Ruffalo'],
    poster: poster('/yyB2VJEW3an2xCdcYCPQhn9QERR.jpg'),
    backdrop: backdrop('/vjMvFSmGUxEtqVdaZgvFee9XkZl.jpg'),
    youtubeTrailerUrl: yt('8TZMtslA3UY'),
    formats: ['standard', 'imax3d', '4dx'],
  },
]

export function formatRuntime(minutes) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${h}h ${m}m`
}

export const getMovieById = (id) => MOVIES.find((m) => m.id === id)
export const nowShowing = () => MOVIES.filter((m) => m.status === 'now-showing')
export const upcomingMovies = () => MOVIES.filter((m) => m.status === 'upcoming')
export const draftMovies = () => MOVIES.filter((m) => m.status === 'draft')
