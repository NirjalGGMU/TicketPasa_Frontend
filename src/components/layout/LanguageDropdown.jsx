import { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

const OPTIONS = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'ne', label: 'नेपाली', flag: '🇳🇵' },
]

export default function LanguageDropdown({ dark }) {
  const { lang, setLang } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const current = OPTIONS.find((o) => o.code === lang) || OPTIONS[0]

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1.5 text-sm font-medium px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
          dark ? 'text-white/90 hover:bg-white/10' : 'text-white/90 hover:bg-white/10'
        }`}
      >
        <span>{current.flag}</span>
        <span className="hidden sm:inline">{current.label}</span>
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-36 bg-card border border-border rounded-xl shadow-xl overflow-hidden z-50">
          {OPTIONS.map((o) => (
            <button
              key={o.code}
              onClick={() => {
                setLang(o.code)
                setOpen(false)
              }}
              className={`w-full flex items-center gap-2 px-3 py-2.5 text-sm hover:bg-white/5 transition-colors cursor-pointer ${
                o.code === lang ? 'text-gold font-semibold' : 'text-white'
              }`}
            >
              <span>{o.flag}</span>
              {o.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
