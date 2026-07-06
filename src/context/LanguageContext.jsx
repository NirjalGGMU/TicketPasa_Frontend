// import { createContext, useContext, useState, useMemo } from 'react'

// const STRINGS = {
//   en: {
//     nowShowing: 'Now Showing',
//     upcoming: 'Upcoming',
//     cinemas: 'Cinemas',
//     club: 'Club TicketPasa',
//     login: 'Login/Register',
//     searchPlaceholder: 'Search movies, cinemas...',
//     madeWith: 'Made with ♥ in Nepal',
//     bookNow: 'Book Now',
//     heroTagline: 'Book your next big-screen moment.',
//   },
//   ne: {
//     nowShowing: 'हालको फिल्म',
//     upcoming: 'आगामी',
//     cinemas: 'सिनेमाहरू',
//     club: 'क्लब टिकटपासा',
//     login: 'लगइन/दर्ता',
//     searchPlaceholder: 'फिल्म, सिनेमा खोज्नुहोस्...',
//     madeWith: 'नेपालमा ♥ बनाइएको',
//     bookNow: 'बुक गर्नुहोस्',
//     heroTagline: 'तपाईंको अर्को ठूलो पर्दाको क्षण बुक गर्नुहोस्।',
//   },
// }

// const LanguageContext = createContext(null)

// export function LanguageProvider({ children }) {
//   const [lang, setLang] = useState(() => localStorage.getItem('tp_lang') || 'en')

//   const value = useMemo(
//     () => ({
//       lang,
//       setLang: (l) => {
//         setLang(l)
//         localStorage.setItem('tp_lang', l)
//       },
//       t: (key) => STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? key,
//     }),
//     [lang]
//   )

//   return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
// }

// export function useLanguage() {
//   return useContext(LanguageContext)
// }




import { createContext, useContext, useState, useMemo } from 'react'

const STRINGS = {
  en: {
    nowShowing: 'Now Showing',
    upcoming: 'Upcoming',
    cinemas: 'Cinemas',
    club: 'Club TicketPasa',
    login: 'Login/Register',
    searchPlaceholder: 'Search movies, cinemas...',
    madeWith: 'Made with ♥ in Nepal',
    bookNow: 'Book Now',
    heroTagline: 'Book your next big-screen moment.',
  },
  ne: {
    nowShowing: 'हालको फिल्म',
    upcoming: 'आगामी',
    cinemas: 'सिनेमाहरू',
    club: 'क्लब टिकटपासा',
    login: 'लगइन/दर्ता',
    searchPlaceholder: 'फिल्म, सिनेमा खोज्नुहोस्...',
    madeWith: 'नेपालमा ♥ बनाइएको',
    bookNow: 'बुक गर्नुहोस्',
    heroTagline: 'तपाईंको अर्को ठूलो पर्दाको क्षण बुक गर्नुहोस्।',
  },
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('tp_lang') || 'en')

  const value = useMemo(
    () => ({
      lang,
      setLang: (l) => {
        setLang(l)
        localStorage.setItem('tp_lang', l)
      },
      t: (key) => STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? key,
    }),
    [lang]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}
