export function GoogleIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path fill="#FFC107" d="M43.6 20.5H42V20.5H24v7h11.3C33.7 31.9 29.3 35 24 35c-6.1 0-11-4.9-11-11s4.9-11 11-11c2.8 0 5.3 1 7.3 2.7l5-5C33.1 7.9 28.8 6 24 6 14.1 6 6 14.1 6 24s8.1 18 18 18 18-8.1 18-18c0-1.2-.1-2.4-.4-3.5Z" />
      <path fill="#FF3D00" d="M8.6 14.7l5.8 4.2C15.9 15.5 19.6 13 24 13c2.8 0 5.3 1 7.3 2.7l5-5C33.1 7.9 28.8 6 24 6 17 6 11 9.9 8.6 14.7Z" />
      <path fill="#4CAF50" d="M24 42c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.3 33.4 26.8 34 24 34c-5.3 0-9.7-3.1-11.3-7.6l-5.9 4.5C9.9 38 16.4 42 24 42Z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20.5H24v7h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2C40.9 35.9 44 30.5 44 24c0-1.2-.1-2.4-.4-3.5Z" />
    </svg>
  )
}

export function FacebookIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="22" fill="#1877F2" />
      <path
        fill="#fff"
        d="M27.6 31.5v-8.9h3l.5-3.5h-3.5v-2.1c0-1 .3-1.7 1.8-1.7h1.9v-3.1c-.3 0-1.5-.1-2.8-.1-2.8 0-4.7 1.7-4.7 4.8v2.2h-3.2v3.5h3.2v8.9h3.8Z"
      />
    </svg>
  )
}

export function ESewaLogo({ className = 'h-6' }) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <rect width="24" height="24" rx="6" fill="#60BB46" />
        <path d="M7 12.5l2.8 2.8L17 8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-bold text-[#60BB46] tracking-tight">eSewa</span>
    </div>
  )
}

export function KhaltiLogo({ className = 'h-6' }) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <rect width="24" height="24" rx="6" fill="#5C2D91" />
        <path d="M8 6v12M8 12h5a3 3 0 1 0 0-6H8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-bold text-[#8354c9] tracking-tight">Khalti</span>
    </div>
  )
}

export function VisaLogo({ className = 'h-6' }) {
  return (
    <div className={`flex items-center px-2 h-full rounded bg-white ${className}`}>
      <span className="font-black italic text-[#1a1f71] text-sm tracking-tighter">VISA</span>
    </div>
  )
}

export function MastercardLogo({ className = 'h-6' }) {
  return (
    <div className={`flex items-center ${className}`}>
      <svg viewBox="0 0 40 24" className="w-9 h-6">
        <circle cx="15" cy="12" r="9" fill="#EB001B" />
        <circle cx="25" cy="12" r="9" fill="#F79E1B" fillOpacity="0.9" />
      </svg>
    </div>
  )
}

export function InstagramIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="15%" stopColor="#fdf497" />
          <stop offset="35%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#igGrad)" />
      <rect x="13" y="13" width="22" height="22" rx="7" fill="none" stroke="#fff" strokeWidth="2.4" />
      <circle cx="24" cy="24" r="6" fill="none" stroke="#fff" strokeWidth="2.4" />
      <circle cx="33" cy="15" r="1.6" fill="#fff" />
    </svg>
  )
}

export function YoutubeIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="8" width="44" height="32" rx="9" fill="#FF0000" />
      <path d="M20 17.5l11 6.5-11 6.5v-13Z" fill="#fff" />
    </svg>
  )
}

export function ConnectIpsLogo({ className = 'h-6' }) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <rect width="24" height="24" rx="6" fill="#0f172a" stroke="#F5C518" strokeWidth="1" />
        <path d="M6 12h12M12 6v12" stroke="#F5C518" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="font-bold text-white tracking-tight text-sm">ConnectIPS</span>
    </div>
  )
}
