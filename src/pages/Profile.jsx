import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Pencil, ShieldCheck, Star, Bell } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useLoyalty } from '../context/LoyaltyContext'
import { PROFILE_BOOKING_HISTORY } from '../data/bookings'
import { nowShowing } from '../data/movies'
import Avatar from '../components/ui/Avatar'
import Button from '../components/ui/Button'
import { StatusBadge } from '../components/ui/Badge'
import { FieldGroup, Input } from '../components/ui/Field'
import MovieCard from '../components/movie/MovieCard'

const TABS = ['Booking History', 'Saved Movies', 'Notifications']

export default function Profile() {
  const { user, updateProfile } = useAuth()
  const { loyalty, currentTier, nextTier, pointsToNextTier, progressPercent } = useLoyalty()
  const [tab, setTab] = useState('Booking History')
  const [editing, setEditing] = useState(false)
  const { register, handleSubmit } = useForm({ defaultValues: user })
  const [notifs, setNotifs] = useState({ email: true, sms: true, promo: false })

  function onSave(data) {
    updateProfile(data)
    setEditing(false)
    toast.success('Profile updated')
  }

  const saved = nowShowing().slice(0, 4)

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 pt-28 pb-20">
      <div className="flex flex-wrap items-start justify-between gap-6 mb-10">
        <div className="flex items-center gap-4">
          <Avatar name={user.name} size={64} />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-bold text-2xl">{user.name}</h1>
              <span className="text-[11px] font-bold bg-gold text-black px-2 py-0.5 rounded-full flex items-center gap-1">
                <Star size={10} className="fill-black" /> {currentTier.name.toUpperCase()} MEMBER
              </span>
            </div>
            <p className="text-sm text-muted">{user.email} · Member since {new Date(loyalty.memberSince).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setEditing((e) => !e)}>
            <Pencil size={13} /> {editing ? 'Cancel' : 'Edit Profile'}
          </Button>
          <Button variant="outline" size="sm">
            <ShieldCheck size={13} /> Security Settings
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="bg-card border border-gold/40 rounded-2xl p-6">
          <p className="text-xs uppercase text-muted mb-1 flex items-center gap-1.5"><Star size={12} className="text-gold" /> Club TicketPasa</p>
          <p className="font-display font-bold text-3xl text-gold">{loyalty.points.toLocaleString()}</p>
          <div className="h-1.5 bg-white/10 rounded-full mt-3 mb-1.5 overflow-hidden">
            <div className="h-full bg-gold rounded-full" style={{ width: `${progressPercent}%` }} />
          </div>
          <p className="text-xs text-muted">
            {nextTier ? `${pointsToNextTier.toLocaleString()} points until ${nextTier.name} Tier upgrade` : 'You’ve reached the top tier'}
          </p>
          <div className="grid grid-cols-3 gap-2 mt-4 text-center">
            <div><p className="font-bold">{loyalty.freePopcorn}</p><p className="text-[10px] text-muted uppercase">Free Popcorn</p></div>
            <div><p className="font-bold">{loyalty.guestPasses}</p><p className="text-[10px] text-muted uppercase">Guest Passes</p></div>
            <div><p className="font-bold">{Math.round(loyalty.pointsEarned / 1000)}k</p><p className="text-[10px] text-muted uppercase">Points Earned</p></div>
          </div>
        </div>

        <div className="md:col-span-2 bg-card border border-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">Personal Details</h3>
          </div>
          {editing ? (
            <form onSubmit={handleSubmit(onSave)} className="grid sm:grid-cols-2 gap-4">
              <FieldGroup label="Full Name"><Input {...register('name')} /></FieldGroup>
              <FieldGroup label="Mobile Number"><Input {...register('mobile')} /></FieldGroup>
              <FieldGroup label="Primary Email"><Input {...register('email')} /></FieldGroup>
              <FieldGroup label="Home Cinema"><Input {...register('homeCinema')} /></FieldGroup>
              <Button type="submit" className="sm:col-span-2 mt-1">Save Changes</Button>
            </form>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div><p className="text-xs text-muted uppercase mb-1">Full Name</p><p className="font-medium">{user.name}</p></div>
              <div><p className="text-xs text-muted uppercase mb-1">Mobile Number</p><p className="font-medium">{user.mobile}</p></div>
              <div><p className="text-xs text-muted uppercase mb-1">Primary Email</p><p className="font-medium">{user.email}</p></div>
              <div><p className="text-xs text-muted uppercase mb-1">Home Cinema</p><p className="font-medium">{user.homeCinema}</p></div>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-6 border-b border-border mb-6">
        {TABS.map((tKey) => (
          <button
            key={tKey}
            onClick={() => setTab(tKey)}
            className={`pb-3 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
              tab === tKey ? 'border-gold text-gold' : 'border-transparent text-muted hover:text-white'
            }`}
          >
            {tKey}
          </button>
        ))}
      </div>

      {tab === 'Booking History' && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase text-muted border-b border-border">
                <th className="py-3 pr-4">Movie</th>
                <th className="py-3 pr-4">Date & Time</th>
                <th className="py-3 pr-4">Cinema</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {PROFILE_BOOKING_HISTORY.map((b) => (
                <tr key={b.id} className="border-b border-border/60">
                  <td className="py-4 pr-4 font-medium">{b.movie}</td>
                  <td className="py-4 pr-4 text-muted">{new Date(b.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · {b.time}</td>
                  <td className="py-4 pr-4 text-muted">{b.cinema}</td>
                  <td className="py-4 pr-4"><StatusBadge status={b.status} /></td>
                  <td className="py-4">
                    {b.status === 'Upcoming' && <div className="flex flex-col gap-1"><a className="text-gold hover:underline cursor-pointer">View Ticket</a><a className="text-cancelled hover:underline cursor-pointer text-xs">Cancel Booking</a></div>}
                    {b.status === 'Confirmed' && <a className="text-gold hover:underline cursor-pointer">Receipt</a>}
                    {b.status === 'Cancelled' && (
                      <div>
                        <a className="text-gold hover:underline cursor-pointer">Rebook</a>
                        {b.refund && <p className="text-[11px] text-muted">Refund Incoming</p>}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'Saved Movies' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
          {saved.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      )}

      {tab === 'Notifications' && (
        <div className="max-w-md flex flex-col gap-4">
          {[
            { key: 'email', label: 'Email Notifications', desc: 'Booking confirmations and receipts' },
            { key: 'sms', label: 'SMS Alerts', desc: 'Showtime reminders and OTPs' },
            { key: 'promo', label: 'Promotional Offers', desc: 'Discounts, flash sales, and club news' },
          ].map((n) => (
            <div key={n.key} className="flex items-center justify-between bg-card border border-border rounded-xl p-4">
              <div className="flex items-center gap-3">
                <Bell size={16} className="text-gold" />
                <div>
                  <p className="text-sm font-medium">{n.label}</p>
                  <p className="text-xs text-muted">{n.desc}</p>
                </div>
              </div>
              <button
                onClick={() => setNotifs((p) => ({ ...p, [n.key]: !p[n.key] }))}
                className={`w-11 h-6 rounded-full relative transition-colors cursor-pointer ${notifs[n.key] ? 'bg-gold' : 'bg-white/10'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${notifs[n.key] ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
