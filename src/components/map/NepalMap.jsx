import { MapPin } from 'lucide-react'

// Stylized, non-geographic illustration of Nepal used as a dark-themed decorative
// map. Pins are positioned with percentage x/y so they scale with the container.
export default function NepalMap({ pins = [], activeId, onPinClick, className = '' }) {
  return (
    <div className={`relative rounded-2xl overflow-hidden bg-[#0a1410] border border-border ${className}`}>
      <svg viewBox="0 0 100 70" className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="nepalFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#16241c" />
            <stop offset="100%" stopColor="#0c1712" />
          </linearGradient>
          <radialGradient id="glow" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#f5c518" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#f5c518" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100" height="70" fill="url(#nepalFill)" />
        <rect width="100" height="70" fill="url(#glow)" />
        {/* stylized elongated Nepal-like landmass, jagged Himalayan north edge */}
        <path
          d="M2 38 L10 30 L16 33 L22 24 L28 27 L35 18 L42 23 L50 15 L58 21 L65 16 L72 24 L80 20 L88 27 L96 33 L98 42 L90 50 L80 46 L70 52 L60 48 L50 54 L40 49 L30 55 L20 50 L10 52 L2 44 Z"
          fill="#1c2e22"
          stroke="#2a4133"
          strokeWidth="0.6"
        />
        {/* faint contour lines */}
        <path d="M10 40 Q50 30 90 40" stroke="#2a4133" strokeWidth="0.3" fill="none" opacity="0.6" />
        <path d="M8 46 Q50 38 92 46" stroke="#2a4133" strokeWidth="0.3" fill="none" opacity="0.5" />
      </svg>

      {pins.map((pin) => (
        <button
          key={pin.id}
          onClick={() => onPinClick?.(pin)}
          className="absolute -translate-x-1/2 -translate-y-full group cursor-pointer"
          style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
          title={pin.name}
        >
          <MapPin
            size={activeId === pin.id ? 30 : 22}
            className={`drop-shadow-lg transition-all ${activeId === pin.id ? 'text-gold' : 'text-gold/70 group-hover:text-gold'}`}
            fill={activeId === pin.id ? '#F5C518' : 'currentColor'}
            strokeWidth={1.5}
          />
          <span className="absolute left-1/2 -translate-x-1/2 top-full mt-1 whitespace-nowrap text-[10px] bg-black/80 border border-border px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            {pin.name}
          </span>
        </button>
      ))}
    </div>
  )
}
