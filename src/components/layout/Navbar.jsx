import { useState, useEffect, useRef } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { Menu, X, User, LogOut, LayoutDashboard, Ticket } from 'lucide-react'
import Logo from '../icons/Logo'
import LanguageDropdown from './LanguageDropdown'
import SearchBox from './SearchBox'
import Button from '../ui/Button'
import Avatar from '../ui/Avatar'
import { useAuth } from '../../context/AuthContext'
import { useLanguage } from '../../context/LanguageContext'

const LINKS = [
  { to: '/now-showing', key: 'nowShowing' },
  { to: '/upcoming', key: 'upcoming' },
  { to: '/cinemas', key: 'cinemas' },
  { to: '/club', key: 'club' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)
  const { isAuthenticated, user, logout } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-bg/90 backdrop-blur-md border-b border-border shadow-lg' : 'bg-linear-to-b from-black/60 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        <Logo />

        <nav className="hidden lg:flex items-center gap-1">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive ? 'text-gold' : 'text-white/85 hover:text-gold'
                }`
              }
            >
              {t(l.key)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 md:gap-2">
          <SearchBox />
          <LanguageDropdown />

          {isAuthenticated ? (
            <div className="relative" ref={menuRef}>
              <button onClick={() => setMenuOpen((o) => !o)} className="cursor-pointer">
                <Avatar name={user.name} size={34} />
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-card border border-border rounded-xl shadow-2xl overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-border">
                    <p className="text-sm font-semibold truncate">{user.name}</p>
                    <p className="text-xs text-muted truncate">{user.email}</p>
                  </div>
                  <Link to="/profile" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-white/5 transition-colors">
                    <User size={15} /> My Profile
                  </Link>
                  <Link to="/admin" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-white/5 transition-colors">
                    <LayoutDashboard size={15} /> Admin Panel
                  </Link>
                  <button
                    onClick={() => {
                      logout()
                      setMenuOpen(false)
                      navigate('/')
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-cancelled hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <LogOut size={15} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Button to="/login" size="sm" className="hidden sm:inline-flex">
              {t('login')}
            </Button>
          )}

          <button className="lg:hidden w-9 h-9 flex items-center justify-center text-white cursor-pointer" onClick={() => setMobileOpen((o) => !o)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-bg border-t border-border px-4 py-3 flex flex-col gap-1">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `px-3 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 ${isActive ? 'text-gold bg-white/5' : 'text-white/85'}`}
            >
              <Ticket size={15} /> {t(l.key)}
            </NavLink>
          ))}
          {!isAuthenticated && (
            <Button to="/login" size="sm" className="mt-2" onClick={() => setMobileOpen(false)}>
              {t('login')}
            </Button>
          )}
        </div>
      )}
    </header>
  )
}
