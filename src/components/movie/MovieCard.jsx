import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RatingBadge } from '../ui/Badge'
import Button from '../ui/Button'

export default function MovieCard({ movie, showBook = false, dateLabel }) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.15 }} className="group w-full">
      <Link to={`/movies/${movie.id}`} className="block relative rounded-xl overflow-hidden aspect-[2/3] bg-card border border-border">
        <RatingBadge rating={movie.rating} />
        <img
          src={movie.poster}
          alt={`${movie.title} poster`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </Link>
      <Link to={`/movies/${movie.id}`}>
        <h3 className="mt-3 font-semibold text-sm md:text-base text-white truncate hover:text-gold transition-colors">
          {movie.title}
        </h3>
      </Link>
      <p className="text-xs md:text-sm text-muted truncate">
        {movie.genres.slice(0, 2).join(', ')}
        {movie.language && <span className="text-muted/70"> · {movie.language}</span>}
      </p>
      {dateLabel && <p className="text-xs text-gold font-semibold mt-1">{dateLabel}</p>}
      {showBook && (
        <Button to={`/movies/${movie.id}`} size="sm" className="w-full mt-3">
          Book Now
        </Button>
      )}
    </motion.div>
  )
}
