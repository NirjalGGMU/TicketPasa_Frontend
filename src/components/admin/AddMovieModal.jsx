import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { ImagePlus } from 'lucide-react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import { FieldGroup, Input, Textarea, Select } from '../ui/Field'
import { GENRES, LANGUAGES, FORMAT_OPTIONS } from '../../data/movies'

const RATINGS = ['U', 'PG', 'PG-13', 'R']

export default function AddMovieModal({ open, onClose, onCreate }) {
  const { register, handleSubmit, reset } = useForm()
  const [genres, setGenres] = useState([])
  const [formats, setFormats] = useState(['standard'])
  const [poster, setPoster] = useState(null)
  const [banner, setBanner] = useState(null)
  const posterInput = useRef(null)
  const bannerInput = useRef(null)

  function toggle(list, setList, value) {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value])
  }

  function handleImage(e, setter) {
    const file = e.target.files?.[0]
    if (file) setter(URL.createObjectURL(file))
  }

  function submit(data) {
    onCreate({
      ...data,
      genres,
      formats,
      poster: poster || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=1200&fit=crop&q=80',
      backdrop: banner || 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1920&h=1080&fit=crop&q=80',
      duration: Number(data.duration) || 100,
      score: null,
      reviews: 0,
      status: 'draft',
      cast: data.cast?.split(',').map((c) => c.trim()).filter(Boolean) || [],
      id: `${data.title?.toLowerCase().replace(/\s+/g, '-') || 'movie'}-${Date.now()}`,
    })
    reset()
    setGenres([])
    setFormats(['standard'])
    setPoster(null)
    setBanner(null)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Add New Movie" maxWidth="max-w-3xl">
      <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <FieldGroup label="Title" required>
            <Input placeholder="Movie title" {...register('title', { required: true })} />
          </FieldGroup>
          <FieldGroup label="Language" required>
            <Select {...register('language')}>
              {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
            </Select>
          </FieldGroup>
        </div>

        <FieldGroup label="Genres">
          <div className="flex flex-wrap gap-2">
            {GENRES.map((g) => (
              <button
                type="button"
                key={g}
                onClick={() => toggle(genres, setGenres, g)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                  genres.includes(g) ? 'bg-gold text-black border-gold' : 'border-border text-white/70 hover:border-gold/40'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </FieldGroup>

        <div className="grid sm:grid-cols-3 gap-5">
          <FieldGroup label="Duration (min)" required>
            <Input type="number" placeholder="120" {...register('duration')} />
          </FieldGroup>
          <FieldGroup label="Age Rating" required>
            <Select {...register('rating')}>
              {RATINGS.map((r) => <option key={r}>{r}</option>)}
            </Select>
          </FieldGroup>
          <FieldGroup label="Release Date" required>
            <Input type="date" {...register('releaseDate')} />
          </FieldGroup>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <FieldGroup label="Director" required>
            <Input placeholder="Director name" {...register('director')} />
          </FieldGroup>
          <FieldGroup label="Cast (comma separated)" required>
            <Input placeholder="Actor One, Actor Two" {...register('cast')} />
          </FieldGroup>
        </div>

        <FieldGroup label="Synopsis" required>
          <Textarea placeholder="Movie synopsis..." {...register('synopsis')} />
        </FieldGroup>

        <FieldGroup label="Experience Types Available">
          <div className="flex flex-wrap gap-2">
            {FORMAT_OPTIONS.map((f) => (
              <button
                type="button"
                key={f.id}
                onClick={() => toggle(formats, setFormats, f.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                  formats.includes(f.id) ? 'bg-gold text-black border-gold' : 'border-border text-white/70 hover:border-gold/40'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </FieldGroup>

        <div className="grid sm:grid-cols-2 gap-5">
          <FieldGroup label="Poster Image">
            <button
              type="button"
              onClick={() => posterInput.current?.click()}
              className="w-full aspect-[2/3] max-h-40 rounded-xl border border-dashed border-border flex items-center justify-center overflow-hidden bg-bg cursor-pointer hover:border-gold/50"
            >
              {poster ? <img src={poster} alt="" className="w-full h-full object-cover" /> : <ImagePlus className="text-muted" size={22} />}
            </button>
            <input ref={posterInput} type="file" accept="image/*" hidden onChange={(e) => handleImage(e, setPoster)} />
          </FieldGroup>
          <FieldGroup label="Banner Image">
            <button
              type="button"
              onClick={() => bannerInput.current?.click()}
              className="w-full aspect-video max-h-40 rounded-xl border border-dashed border-border flex items-center justify-center overflow-hidden bg-bg cursor-pointer hover:border-gold/50"
            >
              {banner ? <img src={banner} alt="" className="w-full h-full object-cover" /> : <ImagePlus className="text-muted" size={22} />}
            </button>
            <input ref={bannerInput} type="file" accept="image/*" hidden onChange={(e) => handleImage(e, setBanner)} />
          </FieldGroup>
        </div>

        <Button type="submit" size="lg" className="w-full">Save as Draft</Button>
      </form>
    </Modal>
  )
}
