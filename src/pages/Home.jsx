import { motion } from 'framer-motion'
import { Ticket, PlayCircle, ArrowRight, Landmark, Popcorn, Sparkles, Zap, Calendar } from 'lucide-react'
import { nowShowing, upcomingMovies, MOVIES } from '../data/movies'
import { OFFERS } from '../data/offers'
import MovieCard from '../components/movie/MovieCard'
import Button from '../components/ui/Button'
import { Pill } from '../components/ui/Badge'
import { useLanguage } from '../context/LanguageContext'
import { openTrailer } from '../utils/trailer'

const OFFER_ICONS = { landmark: Landmark, popcorn: Popcorn, sparkles: Sparkles, zap: Zap }

const TRAILERS = MOVIES.slice(0, 3).map((m) => ({ id: m.id, title: `${m.title} — Official Trailer`, movie: m }))

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Home() {
  const trending = nowShowing()[1]
  const { t } = useLanguage()

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[92vh] min-h-[600px] flex items-end overflow-hidden">
        <img src={trending.backdrop} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/60 to-black/30" />
        <div className="absolute inset-0 bg-linear-to-r from-bg/70 via-transparent to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative max-w-7xl mx-auto px-4 md:px-8 pb-20 w-full"
        >
          <Pill tone="gold" className="mb-5">
            <Sparkles size={12} /> Trending Now
          </Pill>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl max-w-2xl leading-[1.05] mb-4">{trending.title}</h1>
          <p className="text-white/75 max-w-lg mb-8 text-sm md:text-base">{trending.synopsis}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Button to={`/movies/${trending.id}`} size="lg">
              <Ticket size={18} /> {t('bookNow')}
            </Button>
            <Button variant="outline" size="lg" onClick={() => openTrailer(trending.youtubeTrailerUrl)}>
              <PlayCircle size={18} /> Watch Trailer
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Now Showing */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="max-w-7xl mx-auto px-4 md:px-8 py-16"
      >
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gold mb-1">{t('nowShowing')}</p>
            <h2 className="font-display font-bold text-2xl md:text-3xl">In Theaters Right Now</h2>
          </div>
          <Button to="/now-showing" variant="ghost" size="sm">
            View All <ArrowRight size={14} />
          </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
          {nowShowing().slice(0, 5).map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      </motion.section>

      {/* Exclusive Offers */}
      <motion.section variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} className="bg-card border-y border-border py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-2 mb-8">
            <Ticket size={16} className="text-gold" />
            <h2 className="font-display font-bold text-xl">Exclusive Offers</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-5">
            {OFFERS.map((offer) => {
              const Icon = OFFER_ICONS[offer.icon]
              return (
                <div key={offer.id} className="bg-bg border border-border rounded-2xl p-6 flex flex-col hover:border-gold/50 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                      <Icon size={18} className="text-gold" />
                    </div>
                    <Pill tone="subtle">{offer.category}</Pill>
                  </div>
                  <h3 className="font-bold mb-1.5">{offer.title}</h3>
                  <p className="text-sm text-muted mb-4 flex-1">{offer.description}</p>
                  <Button to="/club" variant="ghost" size="sm" className="!px-0 justify-start">
                    Learn More <ArrowRight size={13} />
                  </Button>
                </div>
              )
            })}
          </div>
        </div>
      </motion.section>

      {/* Upcoming Releases */}
      <motion.section variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gold mb-1">{t('upcoming')}</p>
            <h2 className="font-display font-bold text-2xl md:text-3xl">Coming Soon to TicketPasa</h2>
          </div>
          <Button to="/upcoming" variant="ghost" size="sm">
            <Calendar size={14} /> Release Calendar
          </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
          {upcomingMovies().slice(0, 4).map((m) => (
            <MovieCard key={m.id} movie={m} dateLabel={new Date(m.releaseDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
          ))}
        </div>
      </motion.section>

      {/* Latest Trailers */}
      <motion.section variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
        <h2 className="font-display font-bold text-2xl md:text-3xl mb-6">Latest Trailers</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {TRAILERS.map((tr) => (
            <div
              key={tr.id}
              onClick={() => openTrailer(tr.movie.youtubeTrailerUrl)}
              className="group relative rounded-2xl overflow-hidden aspect-video border border-border cursor-pointer"
            >
              <img src={tr.movie.backdrop} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <PlayCircle size={52} className="text-gold drop-shadow-lg group-hover:scale-110 transition-transform" />
              </div>
              <p className="absolute bottom-0 left-0 right-0 p-4 font-semibold text-sm bg-linear-to-t from-black/80 to-transparent">{tr.title}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  )
}
