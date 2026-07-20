// import { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react'
// import { MEMBERSHIP_TIERS, CURRENT_USER } from '../data/users'

// const LoyaltyContext = createContext(null)

// const defaultLoyalty = {
//   points: CURRENT_USER.points,
//   freePopcorn: CURRENT_USER.freePopcorn,
//   guestPasses: CURRENT_USER.guestPasses,
//   pointsEarned: CURRENT_USER.pointsEarned,
//   memberSince: CURRENT_USER.memberSince,
// }

// function loadInitial() {
//   try {
//     const saved = localStorage.getItem('tp_loyalty')
//     return saved ? { ...defaultLoyalty, ...JSON.parse(saved) } : defaultLoyalty
//   } catch {
//     return defaultLoyalty
//   }
// }

// export function tierForPoints(points) {
//   return MEMBERSHIP_TIERS.find((t) => points >= t.min && points <= t.max) || MEMBERSHIP_TIERS[0]
// }

// export function LoyaltyProvider({ children }) {
//   const [loyalty, setLoyalty] = useState(loadInitial)

//   const persist = useCallback((next) => {
//     setLoyalty(next)
//     localStorage.setItem('tp_loyalty', JSON.stringify(next))
//   }, [])

//   // Guarantee the tp_loyalty key exists in localStorage from first load,
//   // not only after the first addPoints() call.
//   useEffect(() => {
//     if (!localStorage.getItem('tp_loyalty')) {
//       localStorage.setItem('tp_loyalty', JSON.stringify(loyalty))
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [])

//   const addPoints = useCallback(
//     (amount) => {
//       persist({ ...loyalty, points: loyalty.points + amount, pointsEarned: loyalty.pointsEarned + amount })
//     },
//     [loyalty, persist]
//   )

//   const value = useMemo(() => {
//     const currentTier = tierForPoints(loyalty.points)
//     const currentIndex = MEMBERSHIP_TIERS.findIndex((t) => t.id === currentTier.id)
//     const nextTier = MEMBERSHIP_TIERS[currentIndex + 1] || null
//     const pointsToNextTier = nextTier ? Math.max(0, nextTier.min - loyalty.points) : 0
//     const tierSpan = nextTier ? nextTier.min - currentTier.min : 1
//     const progressPercent = nextTier
//       ? Math.min(100, Math.round(((loyalty.points - currentTier.min) / tierSpan) * 100))
//       : 100

//     return {
//       loyalty,
//       addPoints,
//       currentTier,
//       nextTier,
//       pointsToNextTier,
//       progressPercent,
//     }
//   }, [loyalty, addPoints])

//   return <LoyaltyContext.Provider value={value}>{children}</LoyaltyContext.Provider>
// }

// export function useLoyalty() {
//   return useContext(LoyaltyContext)
// }



import { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react'
import { MEMBERSHIP_TIERS, CURRENT_USER } from '../data/users'

const LoyaltyContext = createContext(null)

const defaultLoyalty = {
  points: CURRENT_USER.points,
  freePopcorn: CURRENT_USER.freePopcorn,
  guestPasses: CURRENT_USER.guestPasses,
  pointsEarned: CURRENT_USER.pointsEarned,
  memberSince: CURRENT_USER.memberSince,
}

function loadInitial() {
  try {
    const saved = localStorage.getItem('tp_loyalty')
    return saved ? { ...defaultLoyalty, ...JSON.parse(saved) } : defaultLoyalty
  } catch {
    return defaultLoyalty
  }
}

export function tierForPoints(points) {
  return MEMBERSHIP_TIERS.find((t) => points >= t.min && points <= t.max) || MEMBERSHIP_TIERS[0]
}

export function LoyaltyProvider({ children }) {
  const [loyalty, setLoyalty] = useState(loadInitial)

  const persist = useCallback((next) => {
    setLoyalty(next)
    localStorage.setItem('tp_loyalty', JSON.stringify(next))
  }, [])

  // Guarantee the tp_loyalty key exists in localStorage from first load,
  // not only after the first addPoints() call.
  useEffect(() => {
    if (!localStorage.getItem('tp_loyalty')) {
      localStorage.setItem('tp_loyalty', JSON.stringify(loyalty))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const addPoints = useCallback(
    (amount) => {
      persist({ ...loyalty, points: loyalty.points + amount, pointsEarned: loyalty.pointsEarned + amount })
    },
    [loyalty, persist]
  )

  const value = useMemo(() => {
    const currentTier = tierForPoints(loyalty.points)
    const currentIndex = MEMBERSHIP_TIERS.findIndex((t) => t.id === currentTier.id)
    const nextTier = MEMBERSHIP_TIERS[currentIndex + 1] || null
    const pointsToNextTier = nextTier ? Math.max(0, nextTier.min - loyalty.points) : 0
    const tierSpan = nextTier ? nextTier.min - currentTier.min : 1
    const progressPercent = nextTier
      ? Math.min(100, Math.round(((loyalty.points - currentTier.min) / tierSpan) * 100))
      : 100

    return {
      loyalty,
      addPoints,
      currentTier,
      nextTier,
      pointsToNextTier,
      progressPercent,
    }
  }, [loyalty, addPoints])

  return <LoyaltyContext.Provider value={value}>{children}</LoyaltyContext.Provider>
}

export function useLoyalty() {
  return useContext(LoyaltyContext)
}
