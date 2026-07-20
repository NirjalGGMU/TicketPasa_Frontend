import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import AdminTopbar from '../../components/layout/AdminTopbar'
import AddMovieModal from '../../components/admin/AddMovieModal'
import Button from '../../components/ui/Button'
import { Pill, RatingBadge } from '../../components/ui/Badge'
import { MOVIES } from '../../data/movies'

const TABS = ['All Movies', 'Now Showing', 'Drafts']

export default function AdminMovies() {
  const { openMobileSidebar } = useOutletContext()
  const [movies, setMovies] = useState(MOVIES)
  const [tab, setTab] = useState('All Movies')
  const [modalOpen, setModalOpen] = useState(false)

  const filtered = useMemo(() => {
    if (tab === 'Now Showing') return movies.filter((m) => m.status === 'now-showing')
    if (tab === 'Drafts') return movies.filter((m) => m.status === 'draft')
    return movies
  }, [movies, tab])

  function handleDelete(id) {
    setMovies((prev) => prev.filter((m) => m.id !== id))
    toast.success('Movie removed')
  }

  return (
    <div>
      <AdminTopbar placeholder="Search movies, genres, or directors..." onMenuClick={openMobileSidebar} />
      <div className="p-4 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display font-bold text-2xl">Movies Management</h1>
            <p className="text-sm text-muted">Curate and manage your cinematic catalog</p>
          </div>
          <Button onClick={() => setModalOpen(true)}><Plus size={15} /> Add Movie</Button>
        </div>

        <div className="flex flex-wrap gap-8 bg-card border border-border rounded-2xl p-5 mb-6 text-sm">
          <div><p className="text-muted text-xs uppercase mb-1">Total Movies</p><p className="font-display font-bold text-2xl">{movies.length}</p></div>
          <div><p className="text-muted text-xs uppercase mb-1">Currently Showing</p><p className="font-display font-bold text-2xl">{movies.filter((m) => m.status === 'now-showing').length}</p></div>
          <div><p className="text-muted text-xs uppercase mb-1">Active Cinemas</p><p className="font-display font-bold text-2xl">42</p></div>
          <div><p className="text-muted text-xs uppercase mb-1">Upcoming Releases</p><p className="font-display font-bold text-2xl">{movies.filter((m) => m.status === 'upcoming').length}</p></div>
        </div>

        <div className="flex gap-6 border-b border-border mb-4">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`pb-3 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                tab === t ? 'border-gold text-gold' : 'border-transparent text-muted hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase text-muted border-b border-border">
                  <th className="py-3 px-6">Movie</th>
                  <th className="py-3 px-3">Genre</th>
                  <th className="py-3 px-3">Duration</th>
                  <th className="py-3 px-3">Rating</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-6">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.slice(0, 10).map((m) => (
                  <tr key={m.id} className="border-b border-border/60">
                    <td className="py-3 px-6">
                      <div className="flex items-center gap-3">
                        <div className="relative w-9 h-12 rounded-md overflow-hidden shrink-0">
                          <img src={m.poster} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-medium">{m.title}</p>
                          <p className="text-xs text-muted">ID: TP-{m.id.slice(0, 4).toUpperCase()}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex gap-1 flex-wrap">
                        {m.genres.slice(0, 2).map((g) => <Pill key={g} tone="subtle" className="text-[10px]">{g}</Pill>)}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-muted">{m.duration} min</td>
                    <td className="py-3 px-3"><RatingBadge rating={m.rating} className="static" /></td>
                    <td className="py-3 px-3">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${m.status === 'draft' ? 'text-muted' : 'text-confirmed'}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {m.status === 'now-showing' ? 'Active' : m.status === 'draft' ? 'Draft' : 'Upcoming'}
                      </span>
                    </td>
                    <td className="py-3 px-6">
                      <div className="flex gap-3">
                        <button className="text-muted hover:text-gold cursor-pointer"><Pencil size={15} /></button>
                        <button onClick={() => handleDelete(m.id)} className="text-muted hover:text-cancelled cursor-pointer"><Trash2 size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 text-xs text-muted">Showing 1-{Math.min(10, filtered.length)} of {filtered.length} movies</div>
        </div>
      </div>

      <AddMovieModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={(movie) => {
          setMovies((prev) => [movie, ...prev])
          toast.success('Movie saved as draft')
        }}
      />
    </div>
  )
}
