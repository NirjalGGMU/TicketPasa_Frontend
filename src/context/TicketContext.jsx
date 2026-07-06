// import { createContext, useContext, useState, useMemo, useCallback } from 'react'
// import { FOOD_MENU } from '../data/foodMenu'

// const TicketContext = createContext(null)

// const emptyBooking = {
//   movieId: null,
//   cinemaId: null,
//   date: null,
//   formatId: 'standard',
//   showtime: null,
//   seats: [],
//   food: {},
//   offerId: null,
//   customer: null,
//   paymentMethod: 'card',
//   bookingId: null,
//   confirmedAt: null,
// }

// function loadInitial() {
//   try {
//     const saved = sessionStorage.getItem('tp_booking')
//     return saved ? { ...emptyBooking, ...JSON.parse(saved) } : emptyBooking
//   } catch {
//     return emptyBooking
//   }
// }

// const ALL_FOOD = Object.values(FOOD_MENU).flat()

// export function TicketProvider({ children }) {
//   const [booking, setBooking] = useState(loadInitial)

//   const persist = useCallback((next) => {
//     setBooking(next)
//     sessionStorage.setItem('tp_booking', JSON.stringify(next))
//   }, [])

//   const update = useCallback(
//     (patch) => {
//       persist({ ...booking, ...patch })
//     },
//     [booking, persist]
//   )

//   const toggleSeat = useCallback(
//     (seat) => {
//       const exists = booking.seats.find((s) => s.id === seat.id)
//       const seats = exists ? booking.seats.filter((s) => s.id !== seat.id) : [...booking.seats, seat]
//       persist({ ...booking, seats })
//     },
//     [booking, persist]
//   )

//   const setFoodQty = useCallback(
//     (id, qty) => {
//       const food = { ...booking.food }
//       if (qty <= 0) delete food[id]
//       else food[id] = qty
//       persist({ ...booking, food })
//     },
//     [booking, persist]
//   )

//   const reset = useCallback(() => {
//     sessionStorage.removeItem('tp_booking')
//     setBooking(emptyBooking)
//   }, [])

//   const confirm = useCallback(() => {
//     const bookingId = `TP-${Math.floor(80000 + Math.random() * 19999)}`
//     const next = { ...booking, bookingId, confirmedAt: new Date().toISOString() }
//     persist(next)
//     return next
//   }, [booking, persist])

//   const totals = useMemo(() => {
//     const seatTotal = booking.seats.reduce((sum, s) => sum + s.price, 0)
//     const foodTotal = Object.entries(booking.food).reduce((sum, [id, qty]) => {
//       const item = ALL_FOOD.find((f) => f.id === id)
//       return sum + (item ? item.price * qty : 0)
//     }, 0)
//     const handlingFee = booking.seats.length ? 60 : 0
//     const discount = booking.offerId ? Math.round((seatTotal + foodTotal) * 0.1) : 0
//     const total = seatTotal + foodTotal + handlingFee - discount
//     return { seatTotal, foodTotal, handlingFee, discount, total: Math.max(total, 0) }
//   }, [booking])

//   const value = useMemo(
//     () => ({ booking, update, toggleSeat, setFoodQty, reset, confirm, totals }),
//     [booking, update, toggleSeat, setFoodQty, reset, confirm, totals]
//   )

//   return <TicketContext.Provider value={value}>{children}</TicketContext.Provider>
// }

// export function useTicket() {
//   return useContext(TicketContext)
// }



import { createContext, useContext, useState, useMemo, useCallback } from 'react'
import { FOOD_MENU } from '../data/foodMenu'

const TicketContext = createContext(null)

const emptyBooking = {
  movieId: null,
  cinemaId: null,
  date: null,
  formatId: 'standard',
  showtime: null,
  seats: [],
  food: {},
  offerId: null,
  customer: null,
  paymentMethod: 'card',
  bookingId: null,
  confirmedAt: null,
}

function loadInitial() {
  try {
    const saved = sessionStorage.getItem('tp_booking')
    return saved ? { ...emptyBooking, ...JSON.parse(saved) } : emptyBooking
  } catch {
    return emptyBooking
  }
}

const ALL_FOOD = Object.values(FOOD_MENU).flat()

export function TicketProvider({ children }) {
  const [booking, setBooking] = useState(loadInitial)

  const persist = useCallback((next) => {
    setBooking(next)
    sessionStorage.setItem('tp_booking', JSON.stringify(next))
  }, [])

  const update = useCallback(
    (patch) => {
      persist({ ...booking, ...patch })
    },
    [booking, persist]
  )

  const toggleSeat = useCallback(
    (seat) => {
      const exists = booking.seats.find((s) => s.id === seat.id)
      const seats = exists ? booking.seats.filter((s) => s.id !== seat.id) : [...booking.seats, seat]
      persist({ ...booking, seats })
    },
    [booking, persist]
  )

  const setFoodQty = useCallback(
    (id, qty) => {
      const food = { ...booking.food }
      if (qty <= 0) delete food[id]
      else food[id] = qty
      persist({ ...booking, food })
    },
    [booking, persist]
  )

  const reset = useCallback(() => {
    sessionStorage.removeItem('tp_booking')
    setBooking(emptyBooking)
  }, [])

  const confirm = useCallback(() => {
    const bookingId = `TP-${Math.floor(80000 + Math.random() * 19999)}`
    const next = { ...booking, bookingId, confirmedAt: new Date().toISOString() }
    persist(next)
    return next
  }, [booking, persist])

  const totals = useMemo(() => {
    const seatTotal = booking.seats.reduce((sum, s) => sum + s.price, 0)
    const foodTotal = Object.entries(booking.food).reduce((sum, [id, qty]) => {
      const item = ALL_FOOD.find((f) => f.id === id)
      return sum + (item ? item.price * qty : 0)
    }, 0)
    const handlingFee = booking.seats.length ? 60 : 0
    const discount = booking.offerId ? Math.round((seatTotal + foodTotal) * 0.1) : 0
    const total = seatTotal + foodTotal + handlingFee - discount
    return { seatTotal, foodTotal, handlingFee, discount, total: Math.max(total, 0) }
  }, [booking])

  const value = useMemo(
    () => ({ booking, update, toggleSeat, setFoodQty, reset, confirm, totals }),
    [booking, update, toggleSeat, setFoodQty, reset, confirm, totals]
  )

  return <TicketContext.Provider value={value}>{children}</TicketContext.Provider>
}

export function useTicket() {
  return useContext(TicketContext)
}
