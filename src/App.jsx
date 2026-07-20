import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { ErrorBoundary } from 'react-error-boundary'
import { AuthProvider } from './context/AuthContext'
import { LanguageProvider } from './context/LanguageContext'
import { TicketProvider } from './context/TicketContext'
import { LoyaltyProvider } from './context/LoyaltyContext'
import ProtectedRoute from './components/ProtectedRoute'

import PublicLayout from './components/layout/PublicLayout'
import AdminLayout from './components/layout/AdminLayout'

import Home from './pages/Home'
import NowShowing from './pages/NowShowing'
import Upcoming from './pages/Upcoming'
import MovieDetails from './pages/MovieDetails'
import CinemaHalls from './pages/CinemaHalls'
import ExploreCinemas from './pages/ExploreCinemas'
import SearchResults from './pages/SearchResults'
import AboutContact from './pages/AboutContact'
import Club from './pages/Club'
import Login from './pages/Login'
import ForgotPassword from './pages/ForgotPassword'
import NotFound from './pages/NotFound'

import SeatSelection from './pages/SeatSelection'
import Checkout from './pages/Checkout'
import BookingConfirmed from './pages/BookingConfirmed'
import ETicket from './pages/ETicket'
import Profile from './pages/Profile'

import AdminDashboard from './pages/admin/Dashboard'
import AdminMovies from './pages/admin/Movies'
import AdminScreenings from './pages/admin/Screenings'
import AdminCinemaHalls from './pages/admin/CinemaHalls'
import AdminUsers from './pages/admin/Users'
import AdminAnalytics from './pages/admin/Analytics'
import AdminBookings from './pages/admin/Bookings'

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-bg text-white px-4 text-center gap-4">
      <p className="text-gold font-display font-bold text-2xl">Something went wrong</p>
      <p className="text-muted text-sm max-w-md">{error?.message || 'An unexpected error occurred.'}</p>
      <button
        onClick={resetErrorBoundary}
        className="bg-gold text-black font-semibold px-5 py-2.5 rounded-xl cursor-pointer"
      >
        Try Again
      </button>
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <LanguageProvider>
        <AuthProvider>
          <LoyaltyProvider>
            <TicketProvider>
            <BrowserRouter>
              <Toaster
                position="top-center"
                toastOptions={{
                  style: { background: '#1a1a1a', color: '#fff', border: '1px solid #2a2a2a' },
                  success: { iconTheme: { primary: '#F5C518', secondary: '#0d0d0d' } },
                }}
              />
              <Routes>
                <Route element={<PublicLayout />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/now-showing" element={<NowShowing />} />
                  <Route path="/upcoming" element={<Upcoming />} />
                  <Route path="/movies/:id" element={<MovieDetails />} />
                  <Route path="/cinemas" element={<CinemaHalls />} />
                  <Route path="/explore-cinemas" element={<ExploreCinemas />} />
                  <Route path="/search" element={<SearchResults />} />
                  <Route path="/about" element={<AboutContact />} />
                  <Route path="/club" element={<Club />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />

                  <Route path="/movies/:id/seats" element={<ProtectedRoute><SeatSelection /></ProtectedRoute>} />
                  <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
                  <Route path="/booking-confirmed" element={<ProtectedRoute><BookingConfirmed /></ProtectedRoute>} />
                  <Route path="/e-ticket" element={<ProtectedRoute><ETicket /></ProtectedRoute>} />
                  <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

                  <Route path="*" element={<NotFound />} />
                </Route>

                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute>
                      <AdminLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<AdminDashboard />} />
                  <Route path="movies" element={<AdminMovies />} />
                  <Route path="screenings" element={<AdminScreenings />} />
                  <Route path="cinema-halls" element={<AdminCinemaHalls />} />
                  <Route path="users" element={<AdminUsers />} />
                  <Route path="analytics" element={<AdminAnalytics />} />
                  <Route path="bookings" element={<AdminBookings />} />
                </Route>
              </Routes>
            </BrowserRouter>
            </TicketProvider>
          </LoyaltyProvider>
        </AuthProvider>
      </LanguageProvider>
    </ErrorBoundary>
  )
}
