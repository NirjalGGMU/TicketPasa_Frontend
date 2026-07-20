import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import Logo from '../icons/Logo'
import { ESewaLogo, KhaltiLogo, VisaLogo, MastercardLogo, ConnectIpsLogo, FacebookIcon, InstagramIcon, YoutubeIcon } from '../icons/BrandIcons'
import { useLanguage } from '../../context/LanguageContext'

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Now Showing', to: '/now-showing' },
      { label: 'Upcoming', to: '/upcoming' },
      { label: 'Cinemas', to: '/cinemas' },
      { label: 'Explore Cinemas', to: '/explore-cinemas' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact Us', to: '/about#contact' },
      { label: 'Club TicketPasa', to: '/club' },
      { label: 'Corporate Bookings', to: '/about#contact' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center', to: '/about#contact' },
      { label: 'Privacy Policy', to: '/about' },
      { label: 'Terms of Service', to: '/about' },
      { label: 'Refund Policy', to: '/about' },
    ],
  },
]

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2">
          <Logo />
          <p className="text-sm text-muted mt-4 max-w-xs">
            Your ultimate gateway to cinematic magic. Book tickets, explore trailers, and enjoy exclusive theater experiences across Nepal.
          </p>
          <div className="flex items-center gap-3 mt-5">
            {[FacebookIcon, InstagramIcon, YoutubeIcon].map((Icon, i) => (
              <a key={i} href="#" className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center hover:scale-110 transition-transform">
                <Icon className="w-full h-full" />
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h4 className="text-xs font-bold uppercase tracking-wide text-muted mb-4">{col.title}</h4>
            <ul className="flex flex-col gap-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-white/80 hover:text-gold transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wide text-muted mb-4">Newsletter</h4>
          <p className="text-sm text-white/80 mb-3">Get the latest trailers and showtimes in your inbox.</p>
          <form className="flex" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Email address"
              className="min-w-0 flex-1 bg-white/5 border border-border rounded-l-lg px-3 py-2 text-sm outline-none focus:border-gold"
            />
            <button className="bg-gold text-black px-3 rounded-r-lg font-bold text-sm cursor-pointer">Join</button>
          </form>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted text-center md:text-left">
            © 2026 TicketPasa. All Rights Reserved. · {t('madeWith')} <Heart size={10} className="inline text-cancelled fill-cancelled -mt-0.5" />
          </p>
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <span className="text-xs text-muted mr-1">Payment Partners:</span>
            <div className="bg-white/5 border border-border rounded-md px-2 py-1"><ESewaLogo /></div>
            <div className="bg-white/5 border border-border rounded-md px-2 py-1"><KhaltiLogo /></div>
            <VisaLogo />
            <MastercardLogo />
            <div className="bg-white/5 border border-border rounded-md px-1"><ConnectIpsLogo /></div>
          </div>
        </div>
      </div>
    </footer>
  )
}
