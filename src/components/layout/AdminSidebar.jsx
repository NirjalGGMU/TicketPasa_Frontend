import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Film, CalendarClock, Building2, Users, BarChart3, Receipt, LogOut, ArrowLeft } from 'lucide-react'
import Logo from '../icons/Logo'
import Avatar from '../ui/Avatar'
import { useAuth } from '../../context/AuthContext'

const NAV = [
  { to: '/admin', end: true, label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/movies', label: 'Movies Management', icon: Film },
  { to: '/admin/screenings', label: 'Screenings', icon: CalendarClock },
  { to: '/admin/cinema-halls', label: 'Cinema Halls', icon: Building2 },
  { to: '/admin/users', label: 'User Directory', icon: Users },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/admin/bookings', label: 'Booking Management', icon: Receipt },
]

export default function AdminSidebar({ mobileOpen, onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <aside
      className={`fixed lg:sticky top-0 left-0 h-screen w-64 shrink-0 bg-card border-r border-border flex flex-col z-50 transition-transform lg:translate-x-0 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="px-5 h-16 flex items-center border-b border-border justify-between">
        <Logo />
      </div>
      <p className="px-5 pt-4 pb-1 text-[11px] uppercase tracking-wider text-muted font-semibold">Super Admin Panel</p>
      <nav className="flex-1 overflow-y-auto px-3 py-2 flex flex-col gap-1">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'bg-gold text-black' : 'text-white/80 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <item.icon size={17} />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-border flex flex-col gap-2">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-xs text-muted hover:text-white transition-colors cursor-pointer px-1">
          <ArrowLeft size={13} /> Back to site
        </button>
        <div className="flex items-center gap-3 px-1">
          <Avatar name={user?.name || 'Admin User'} size={36} />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold truncate">{user?.name || 'Admin User'}</p>
            <p className="text-xs text-muted truncate">System Admin</p>
          </div>
          <button onClick={logout} className="text-muted hover:text-cancelled transition-colors cursor-pointer" title="Logout">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  )
}
