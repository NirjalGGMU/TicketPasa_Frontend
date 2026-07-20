import { Film, Home, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-[radial-gradient(circle_at_50%_30%,rgba(245,197,24,0.06),transparent_60%)]">
      <div className="w-16 h-16 rounded-2xl border border-gold/30 bg-gold/10 flex items-center justify-center mb-8">
        <Film className="text-gold" size={30} />
      </div>
      <p className="font-display font-black text-6xl md:text-7xl text-white/10 mb-2">404</p>
      <h1 className="font-display font-extrabold text-2xl md:text-3xl -mt-8 mb-4">CUT! THIS SCENE DOESN’T EXIST.</h1>
      <p className="text-muted max-w-md mb-8">
        The reel has ended prematurely. It seems the page you are looking for has been edited out of the final cut or never made it past the script.
      </p>
      <div className="flex items-center gap-3">
        <Button to="/" size="lg">
          <Home size={16} /> Go Home
        </Button>
        <Button variant="outline" size="lg" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} /> Previous Scene
        </Button>
      </div>
      <p className="text-muted/60 text-sm italic mt-10 max-w-md">
        “Of all the pages in all the websites in all the world, you had to walk into this one.”
      </p>
    </div>
  )
}
