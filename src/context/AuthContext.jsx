// import { createContext, useContext, useState, useMemo } from 'react'
// import { CURRENT_USER } from '../data/users'

// const AuthContext = createContext(null)

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(() => {
//     const saved = localStorage.getItem('tp_user')
//     return saved ? JSON.parse(saved) : null
//   })

//   const value = useMemo(
//     () => ({
//       user,
//       isAuthenticated: !!user,
//       login: ({ email }) => {
//         const profile = { ...CURRENT_USER, email: email || CURRENT_USER.email }
//         localStorage.setItem('tp_user', JSON.stringify(profile))
//         setUser(profile)
//         return profile
//       },
//       register: ({ firstName, lastName, email }) => {
//         const profile = { ...CURRENT_USER, name: `${firstName} ${lastName}`.trim() || CURRENT_USER.name, email: email || CURRENT_USER.email }
//         localStorage.setItem('tp_user', JSON.stringify(profile))
//         setUser(profile)
//         return profile
//       },
//       logout: () => {
//         localStorage.removeItem('tp_user')
//         setUser(null)
//       },
//       updateProfile: (patch) => {
//         setUser((prev) => {
//           const next = { ...prev, ...patch }
//           localStorage.setItem('tp_user', JSON.stringify(next))
//           return next
//         })
//       },
//     }),
//     [user]
//   )

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
// }

// export function useAuth() {
//   return useContext(AuthContext)
// }



import { createContext, useContext, useState, useMemo } from 'react'
import { CURRENT_USER } from '../data/users'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('tp_user')
    return saved ? JSON.parse(saved) : null
  })

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      login: ({ email }) => {
        const profile = { ...CURRENT_USER, email: email || CURRENT_USER.email }
        localStorage.setItem('tp_user', JSON.stringify(profile))
        setUser(profile)
        return profile
      },
      register: ({ firstName, lastName, email }) => {
        const profile = { ...CURRENT_USER, name: `${firstName} ${lastName}`.trim() || CURRENT_USER.name, email: email || CURRENT_USER.email }
        localStorage.setItem('tp_user', JSON.stringify(profile))
        setUser(profile)
        return profile
      },
      logout: () => {
        localStorage.removeItem('tp_user')
        setUser(null)
      },
      updateProfile: (patch) => {
        setUser((prev) => {
          const next = { ...prev, ...patch }
          localStorage.setItem('tp_user', JSON.stringify(next))
          return next
        })
      },
    }),
    [user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
