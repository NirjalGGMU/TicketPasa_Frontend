import { useMemo, useState } from 'react'
import { SlidersHorizontal, Film } from 'lucide-react'
import { nowShowing, GENRES, LANGUAGES } from '../data/movies'
import MovieCard from '../components/movie/MovieCard'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'

const PAGE_SIZE = 10

export default function NowShowing() {
  const [language, setLanguage] = useState('All')
  const [genre, setGenre] = useState('All')
  const [sort, setSort] = useState('popularity')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    let list = nowShowing()
    if (language !== 'All') list = list.filter((m) => m.language === language)
    if (genre !== 'All') list = list.filter((m) => m.genres.includes(genre))
    list = [...list].sort((a, b) => {
      if (sort === 'rating') return (b.score || 0) - (a.score || 0)
      if (sort === 'newest') return new Date(b.releaseDate) - new Date(a.releaseDate)
      return (b.reviews || 0) - (a.reviews || 0)
    })
    return list
  }, [language, genre, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function updateFilter(setter, value) {
    setter(value)
    setPage(1)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-20">
      <h1 className="font-display font-bold text-3xl md:text-4xl mb-2">Now Showing</h1>
      <p className="text-muted mb-8">Experience the magic of cinema in the best theaters across Nepal.</p>

      <div className="bg-card border border-border rounded-2xl p-5 mb-8 flex flex-col gap-4">
        <div>
          <p className="text-xs font-bold uppercase text-muted mb-2">Language</p>
          <div className="flex flex-wrap gap-2">
            {['All', ...LANGUAGES].map((l) => (
              <button
                key={l}
                onClick={() => updateFilter(setLanguage, l)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors cursor-pointer ${
                  language === l ? 'bg-gold text-black border-gold' : 'border-border text-white/80 hover:border-gold/50'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-8">
          <div className="flex-1">
            <p className="text-xs font-bold uppercase text-muted mb-2">Genre</p>
            <div className="flex flex-wrap gap-2">
              {['All', ...GENRES.slice(0, 8)].map((g) => (
                <button
                  key={g}
                  onClick={() => updateFilter(setGenre, g)}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    genre === g ? 'bg-gold text-black border-gold' : 'border-border text-white/70 hover:border-gold/50'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <SlidersHorizontal size={14} className="text-muted" />
            <span className="text-sm text-muted">Sorted by</span>
            <select
              value={sort}
              onChange={(e) => updateFilter(setSort, e.target.value)}
              className="bg-bg border border-border rounded-lg px-3 py-1.5 text-sm outline-none focus:border-gold cursor-pointer"
            >
              <option value="popularity">Popularity</option>
              <option value="rating">Rating</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>
      </div>

      {pageItems.length === 0 ? (
        <EmptyState
          icon={Film}
          title="No movies match your filters"
          description="Try a different language, genre, or reset your filters to see everything now showing."
          actions={
            <Button
              variant="outline"
              onClick={() => {
                setLanguage('All')
                setGenre('All')
                setPage(1)
              }}
            >
              Reset Filters
            </Button>
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 mb-4">
            {pageItems.map((m) => (
              <MovieCard key={m.id} movie={m} showBook />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="w-9 h-9 rounded-lg border border-border flex items-center justify-center disabled:opacity-30 cursor-pointer hover:border-gold"
              >
                ‹
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`w-9 h-9 rounded-lg text-sm font-semibold cursor-pointer transition-colors ${
                    page === i + 1 ? 'bg-gold text-black' : 'border border-border hover:border-gold'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="w-9 h-9 rounded-lg border border-border flex items-center justify-center disabled:opacity-30 cursor-pointer hover:border-gold"
              >
                ›
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
