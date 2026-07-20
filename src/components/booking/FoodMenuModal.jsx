import { useState } from 'react'
import toast from 'react-hot-toast'
import { Minus, Plus } from 'lucide-react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import { FOOD_MENU } from '../../data/foodMenu'
import { useTicket } from '../../context/TicketContext'

export default function FoodMenuModal({ open, onClose }) {
  const { booking, setFoodQty } = useTicket()
  const [category, setCategory] = useState('Snacks')

  const itemCount = Object.values(booking.food).reduce((sum, qty) => sum + qty, 0)

  function handleDone() {
    onClose()
    toast.success(itemCount > 0 ? `${itemCount} item${itemCount > 1 ? 's' : ''} added to your order` : 'No snacks added')
  }

  return (
    <Modal open={open} onClose={onClose} title="Food & Beverages" maxWidth="max-w-xl">
      <div className="flex gap-2 mb-5">
        {Object.keys(FOOD_MENU).map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors cursor-pointer ${
              category === cat ? 'bg-gold text-black border-gold' : 'border-border text-white/70 hover:border-gold/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {FOOD_MENU[category].map((item) => {
          const qty = booking.food[item.id] || 0
          return (
            <div key={item.id} className="flex items-center justify-between bg-white/5 rounded-xl px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{item.emoji}</span>
                <div>
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-xs text-gold font-semibold">NPR {item.price}</p>
                </div>
              </div>
              {qty === 0 ? (
                <Button size="sm" variant="outline" onClick={() => setFoodQty(item.id, 1)}>
                  Add
                </Button>
              ) : (
                <div className="flex items-center gap-3 bg-bg border border-border rounded-lg px-2 py-1">
                  <button onClick={() => setFoodQty(item.id, qty - 1)} className="text-white hover:text-gold cursor-pointer">
                    <Minus size={14} />
                  </button>
                  <span className="text-sm font-semibold w-4 text-center">{qty}</span>
                  <button onClick={() => setFoodQty(item.id, qty + 1)} className="text-white hover:text-gold cursor-pointer">
                    <Plus size={14} />
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <Button className="w-full mt-6" size="lg" onClick={handleDone}>
        Done
      </Button>
    </Modal>
  )
}
