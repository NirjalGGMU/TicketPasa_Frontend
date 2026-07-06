export default function EmptyState({ icon: Icon, title, description, actions }) {
  return (
    <div className="flex flex-col items-center text-center py-16 px-6">
      <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mb-5">
        {Icon && <Icon className="text-gold" size={28} />}
      </div>
      <h3 className="text-xl font-bold font-display mb-2">{title}</h3>
      {description && <p className="text-muted text-sm max-w-md mb-6">{description}</p>}
      {actions && <div className="flex flex-wrap items-center justify-center gap-3">{actions}</div>}
    </div>
  )
}
