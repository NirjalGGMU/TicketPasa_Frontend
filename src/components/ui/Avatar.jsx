function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join('')
}

export default function Avatar({ name, size = 44, className = '' }) {
  return (
    <div
      className={`rounded-full bg-linear-to-br from-gold to-gold-dark text-black font-bold flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      title={name}
    >
      {initials(name) || '?'}
    </div>
  )
}
