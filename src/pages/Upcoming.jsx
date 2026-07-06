import { upcomingMovies } from '../data/movies'
import MovieCard from '../components/movie/MovieCard'

export default function Upcoming() {
  const movies = upcomingMovies().sort((a, b) => new Date(a.releaseDate) - new Date(b.releaseDate))

  const groups = movies.reduce((acc, m) => {
    const key = new Date(m.releaseDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    acc[key] = acc[key] || []
    acc[key].push(m)
    return acc
  }, {})

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-20">
      <h1 className="font-display font-bold text-3xl md:text-4xl mb-2">Upcoming Releases</h1>
      <p className="text-muted mb-10">Mark your calendar — here’s what’s coming to TicketPasa cinemas next.</p>

      <div className="flex flex-col gap-12">
        {Object.entries(groups).map(([month, list]) => (
          <div key={month}>
            <h2 className="font-display font-bold text-xl mb-5 flex items-center gap-3">
              {month}
              <span className="flex-1 h-px bg-border" />
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
              {list.map((m) => (
                <MovieCard
                  key={m.id}
                  movie={m}
                  dateLabel={new Date(m.releaseDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
