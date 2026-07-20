import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { MOVIES } from '../../data/movies'
import { RatingBadge } from '../ui/Badge'

export default function SearchBox() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const ref = useRef(null)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  const results = query.trim()
    ? MOVIES.filter((m) => m.title.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
    : []

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  function submitSearch(e) {
    e?.preventDefault()
    if (!query.trim()) return
    navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    setOpen(false)
    setQuery('')
  }

  return (
    <div ref={ref} className="relative flex items-center">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/10 text-white transition-colors cursor-pointer"
        aria-label="Search"
      >
        <Search size={18} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.form
            onSubmit={submitSearch}
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 280, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="absolute right-9 top-1/2 -translate-y-1/2 overflow-visible"
          >
            <div className="relative">
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search movies, cinemas..."
                className="w-full bg-card border border-border rounded-lg pl-3 pr-8 py-2 text-sm text-white placeholder:text-muted focus:border-gold outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted hover:text-white cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}

              {results.length > 0 && (
                <div className="absolute top-full mt-2 left-0 w-full bg-card border border-border rounded-xl shadow-2xl overflow-hidden z-50">
                  {results.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => {
                        navigate(`/movies/${m.id}`)
                        setOpen(false)
                        setQuery('')
                      }}
                      className="w-full flex items-center gap-3 p-2.5 hover:bg-white/5 transition-colors text-left cursor-pointer"
                    >
                      <div className="relative w-9 h-12 rounded overflow-hidden shrink-0 bg-black/40">
                        <img src={m.poster} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">{m.title}</p>
                        <p className="text-xs text-muted truncate">{m.genres.join(', ')}</p>
                      </div>
                      <RatingBadge rating={m.rating} className="static ml-auto shrink-0" />
                    </button>
                  ))}
                  <button
                    onClick={submitSearch}
                    className="w-full text-center py-2.5 text-xs font-semibold text-gold hover:bg-white/5 transition-colors border-t border-border cursor-pointer"
                  >
                    See all results for “{query}”
                  </button>
                </div>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
