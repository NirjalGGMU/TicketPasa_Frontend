import { useState } from 'react'
import { Search, Bell, Settings, Menu } from 'lucide-react'

export default function AdminTopbar({ placeholder = 'Search...', onMenuClick }) {
  const [value, setValue] = useState('')
  return (
    <div className="sticky top-0 z-30 h-16 bg-bg/90 backdrop-blur border-b border-border flex items-center gap-3 px-4 md:px-6">
      <button className="lg:hidden text-white cursor-pointer" onClick={onMenuClick}>
        <Menu size={20} />
      </button>
      <div className="relative flex-1 max-w-md">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-card border border-border rounded-lg pl-9 pr-3 py-2 text-sm outline-none focus:border-gold transition-colors"
        />
      </div>
      <div className="ml-auto flex items-center gap-1">
        <button className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/5 text-muted hover:text-white transition-colors cursor-pointer relative">
          <Bell size={17} />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-gold" />
        </button>
        <button className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/5 text-muted hover:text-white transition-colors cursor-pointer">
          <Settings size={17} />
        </button>
      </div>
    </div>
  )
}
