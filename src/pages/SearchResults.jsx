import { useMemo, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { SearchX, X } from 'lucide-react'
import { MOVIES, GENRES } from '../data/movies'
import MovieCard from '../components/movie/MovieCard'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'
import { Pill } from '../components/ui/Badge'

export default function SearchResults() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const q = params.get('q') || ''
  const [genreFilter, setGenreFilter] = useState(null)
  const [visible, setVisible] = useState(6)

  const results = useMemo(() => {
    let list = MOVIES.filter((m) => {
      const text = `${m.title} ${m.genres.join(' ')} ${m.language}`.toLowerCase()
      return !q || text.includes(q.toLowerCase())
    })
    if (genreFilter) list = list.filter((m) => m.genres.includes(genreFilter))
    return list
  }, [q, genreFilter])

  function resetFilters() {
    setGenreFilter(null)
    setVisible(6)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-20">
      <h1 className="font-display font-bold text-2xl md:text-3xl mb-1">
        Search Results for “{q || 'all movies'}”
      </h1>
      <p className="text-muted mb-6">Showing {results.length} results found in Kathmandu</p>

      <div className="flex items-center gap-2 flex-wrap mb-8">
        {genreFilter && (
          <Pill tone="gold" className="cursor-pointer" onClick={() => setGenreFilter(null)}>
            Genre: {genreFilter} <X size={12} />
          </Pill>
        )}
        {GENRES.slice(0, 8).map((g) => (
          <button
            key={g}
            onClick={() => setGenreFilter(g === genreFilter ? null : g)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
              genreFilter === g ? 'bg-gold text-black border-gold' : 'border-border text-white/70 hover:border-gold/50'
            }`}
          >
            {g}
          </button>
        ))}
        {genreFilter && (
          <button onClick={resetFilters} className="text-xs text-muted hover:text-white ml-2 cursor-pointer underline">
            Clear All Filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No more matches?"
          description={`We couldn't find any movies matching "${q}". Try broadening your filters or exploring another genre to find your next cinematic escape.`}
          actions={
            <>
              <Button onClick={resetFilters}>Reset Filters</Button>
              <Button variant="outline" onClick={() => navigate('/now-showing')}>Browse All</Button>
            </>
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-5">
            {results.slice(0, visible).map((m) => (
              <MovieCard key={m.id} movie={m} />
            ))}
          </div>
          {visible < results.length && (
            <div className="flex justify-center mt-10">
              <Button variant="outline" onClick={() => setVisible((v) => v + 6)}>
                Show More Results
              </Button>
            </div>
          )}
          {visible >= results.length && results.length > 6 && (
            <EmptyState
              icon={SearchX}
              title="No more matches?"
              description={`We couldn't find any other "${q}" movies today. Try broadening your filters or exploring another genre to find your next cinematic escape.`}
              actions={
                <>
                  <Button onClick={resetFilters}>Reset Filters</Button>
                  <Button variant="outline" onClick={() => navigate('/now-showing')}>Browse All</Button>
                </>
              }
            />
          )}
        </>
      )}
    </div>
  )
}
