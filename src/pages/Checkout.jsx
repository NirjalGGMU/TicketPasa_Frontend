import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, CheckCircle2, UtensilsCrossed, CreditCard, Banknote } from 'lucide-react'
import { getMovieById } from '../data/movies'
import { CINEMAS } from '../data/cinemas'
import { OFFERS } from '../data/offers'
import { FOOD_MENU } from '../data/foodMenu'
import { useTicket } from '../context/TicketContext'
import { useAuth } from '../context/AuthContext'
import { FieldGroup, Input } from '../components/ui/Field'
import Button from '../components/ui/Button'
import FoodMenuModal from '../components/booking/FoodMenuModal'
import { ESewaLogo, KhaltiLogo } from '../components/icons/BrandIcons'
import NotFound from './NotFound'

const schema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(9, 'Enter a valid phone number'),
})

const ALL_FOOD = Object.values(FOOD_MENU).flat()
const bankOffer = OFFERS.find((o) => o.id === 'nabil-bank')

const PAYMENT_METHODS = [
  { id: 'esewa', label: 'eSewa', render: () => <ESewaLogo className="h-5" /> },
  { id: 'khalti', label: 'Khalti', render: () => <KhaltiLogo className="h-5" /> },
  { id: 'card', label: 'Card', icon: CreditCard },
  { id: 'cash', label: 'Cash', icon: Banknote },
]

export default function Checkout() {
  const { booking, update, totals } = useTicket()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [offerOpen, setOfferOpen] = useState(false)
  const [foodOpen, setFoodOpen] = useState(false)

  const movie = getMovieById(booking.movieId)
  const cinema = CINEMAS.find((c) => c.id === booking.cinemaId)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { fullName: user?.name || '', email: user?.email || '', phone: '' },
  })

  if (!movie || booking.seats.length === 0) return <NotFound />

  function onSubmit(customer) {
    update({ customer })
    navigate('/booking-confirmed')
  }

  const foodEntries = Object.entries(booking.food).map(([id, qty]) => ({ item: ALL_FOOD.find((f) => f.id === id), qty }))

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-28 pb-20">
        <h1 className="font-display font-bold text-3xl mb-8">Checkout</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-bold mb-5">Customer Details</h3>
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <FieldGroup label="Full Name" required error={errors.fullName?.message}>
                  <Input placeholder="John Doe" {...register('fullName')} error={!!errors.fullName} />
                </FieldGroup>
                <FieldGroup label="Email Address" required error={errors.email?.message}>
                  <Input placeholder="john@example.com" {...register('email')} error={!!errors.email} />
                </FieldGroup>
              </div>
              <FieldGroup label="Mobile Number" required error={errors.phone?.message}>
                <div className="flex gap-2">
                  <span className="bg-bg border border-border rounded-xl px-3 py-3 text-sm text-muted shrink-0">+977</span>
                  <Input placeholder="98XXXXXXXX" className="flex-1" {...register('phone')} error={!!errors.phone} />
                </div>
              </FieldGroup>
            </div>

            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => setOfferOpen((o) => !o)}
                className="w-full flex items-center justify-between px-6 py-4 cursor-pointer"
              >
                <span className="font-medium text-sm">{bankOffer.title}</span>
                <ChevronDown size={16} className={`text-muted transition-transform ${offerOpen ? 'rotate-180' : ''}`} />
              </button>
              {offerOpen && (
                <div className="px-6 pb-5">
                  <button
                    type="button"
                    onClick={() => update({ offerId: booking.offerId === bankOffer.id ? null : bankOffer.id })}
                    className={`w-full flex items-center justify-between border rounded-xl px-4 py-3 transition-colors cursor-pointer ${
                      booking.offerId === bankOffer.id ? 'border-gold bg-gold/10' : 'border-border'
                    }`}
                  >
                    <div className="text-left">
                      <p className="text-sm font-semibold">{bankOffer.title}</p>
                      <p className="text-xs text-muted">{bankOffer.description}</p>
                    </div>
                    {booking.offerId === bankOffer.id && <CheckCircle2 size={18} className="text-gold shrink-0" />}
                  </button>
                </div>
              )}
            </div>

            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold flex items-center gap-2"><UtensilsCrossed size={16} className="text-gold" /> Food & Beverages</h3>
                <button type="button" onClick={() => setFoodOpen(true)} className="text-sm font-semibold text-gold hover:underline cursor-pointer">
                  Browse Full Menu
                </button>
              </div>
              {foodEntries.length === 0 ? (
                <p className="text-sm text-muted">No snacks added yet — treat yourself!</p>
              ) : (
                <div className="flex flex-col gap-2">
                  {foodEntries.map(({ item, qty }) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{item.emoji} {item.name} × {qty}</span>
                      <span className="text-gold font-semibold">NPR {item.price * qty}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-bold mb-4">Payment Methods</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {PAYMENT_METHODS.map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => update({ paymentMethod: pm.id })}
                    className={`flex flex-col items-center gap-2 border rounded-xl py-4 transition-colors cursor-pointer ${
                      booking.paymentMethod === pm.id ? 'border-gold bg-gold/10' : 'border-border hover:border-gold/40'
                    }`}
                  >
                    {pm.render ? pm.render() : <pm.icon size={20} className="text-white" />}
                    {!pm.render && <span className="text-xs font-medium">{pm.label}</span>}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-4 lg:sticky lg:top-24 self-start">
            <div className="flex gap-3 pb-4 border-b border-border">
              <img src={movie.poster} alt="" className="w-14 h-20 object-cover rounded-lg" />
              <div>
                <p className="font-semibold text-sm leading-tight">{movie.title}</p>
                <p className="text-xs text-muted mt-1">{cinema?.name}</p>
                <p className="text-xs text-muted">{booking.showtime?.time} · Seats: {booking.seats.map((s) => s.id).join(', ')}</p>
              </div>
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between"><span className="text-muted">Tickets ({booking.seats.length})</span><span>NPR {totals.seatTotal}</span></div>
              {totals.foodTotal > 0 && <div className="flex justify-between"><span className="text-muted">Food & Beverages</span><span>NPR {totals.foodTotal}</span></div>}
              <div className="flex justify-between"><span className="text-muted">Internet Handling Fee</span><span>NPR {totals.handlingFee}</span></div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-confirmed"><span>Bank Discount</span><span>-NPR {totals.discount}</span></div>
              )}
            </div>
            <div className="border-t border-border pt-4 flex justify-between items-baseline">
              <span className="text-sm text-muted">Total Amount</span>
              <span className="font-display font-bold text-2xl text-gold">NPR {totals.total}</span>
            </div>
            <Button type="submit" size="lg" className="w-full">Pay Now →</Button>
            <p className="text-xs text-muted text-center">
              By clicking "Pay Now", you agree to our <span className="font-semibold text-white">Terms of Service</span> and <span className="font-semibold text-white">Cancellation Policy</span>.
            </p>
          </div>
        </form>
      </div>
      <FoodMenuModal open={foodOpen} onClose={() => setFoodOpen(false)} />
    </>
  )
}
