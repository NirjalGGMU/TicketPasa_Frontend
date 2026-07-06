import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { p } from '../data/images'
import { useAuth } from '../context/AuthContext'
import { FieldGroup, Input } from '../components/ui/Field'
import Button from '../components/ui/Button'
import Logo from '../components/icons/Logo'
import { GoogleIcon, FacebookIcon } from '../components/icons/BrandIcons'

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  remember: z.boolean().optional(),
})

const registerSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(9, 'Enter a valid phone number'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export default function Login() {
  const [tab, setTab] = useState('login')
  const { login, register: registerUser } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from || '/'

  const loginForm = useForm({ resolver: zodResolver(loginSchema) })
  const registerForm = useForm({ resolver: zodResolver(registerSchema) })

  function onLogin(data) {
    login(data)
    toast.success('Welcome back!')
    navigate(redirectTo)
  }

  function onRegister(data) {
    registerUser(data)
    toast.success('Account created! Welcome to TicketPasa.')
    navigate(redirectTo)
  }

  function socialLogin(provider) {
    login({ email: `demo@${provider}.com` })
    toast.success(`Signed in with ${provider}`)
    navigate(redirectTo)
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-24">
      <img src={p('emptyRedAuditorium', 1920, 1200)} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/40 to-transparent" />

      <div className="relative w-full max-w-md bg-card/95 border border-border rounded-2xl p-6 md:p-8 shadow-2xl">
        <div className="flex justify-center mb-6">
          <Logo />
        </div>

        <div className="flex bg-bg rounded-xl p-1 mb-6 border border-border">
          {['login', 'register'].map((tKey) => (
            <button
              key={tKey}
              onClick={() => setTab(tKey)}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                tab === tKey ? 'bg-gold text-black' : 'text-white/70'
              }`}
            >
              {tKey === 'login' ? 'Login' : 'Create Account'}
            </button>
          ))}
        </div>

        {tab === 'login' ? (
          <form onSubmit={loginForm.handleSubmit(onLogin)} className="flex flex-col gap-4">
            <FieldGroup label="Email Address" error={loginForm.formState.errors.email?.message}>
              <Input placeholder="name@example.com" {...loginForm.register('email')} error={!!loginForm.formState.errors.email} />
            </FieldGroup>
            <FieldGroup label="Password" error={loginForm.formState.errors.password?.message}>
              <Input type="password" placeholder="Min. 8 characters" {...loginForm.register('password')} error={!!loginForm.formState.errors.password} />
            </FieldGroup>
            <div className="flex items-center justify-between text-sm -mt-1">
              <label className="flex items-center gap-2 text-white/70 cursor-pointer">
                <input type="checkbox" className="accent-[#F5C518]" {...loginForm.register('remember')} /> Remember me
              </label>
              <Link to="/forgot-password" className="text-gold hover:underline">Forgot Password?</Link>
            </div>
            <Button type="submit" size="lg" className="w-full mt-1">Login</Button>
          </form>
        ) : (
          <form onSubmit={registerForm.handleSubmit(onRegister)} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <FieldGroup label="First Name" error={registerForm.formState.errors.firstName?.message}>
                <Input placeholder="John" {...registerForm.register('firstName')} error={!!registerForm.formState.errors.firstName} />
              </FieldGroup>
              <FieldGroup label="Last Name" error={registerForm.formState.errors.lastName?.message}>
                <Input placeholder="Doe" {...registerForm.register('lastName')} error={!!registerForm.formState.errors.lastName} />
              </FieldGroup>
            </div>
            <FieldGroup label="Email Address" error={registerForm.formState.errors.email?.message}>
              <Input placeholder="name@example.com" {...registerForm.register('email')} error={!!registerForm.formState.errors.email} />
            </FieldGroup>
            <FieldGroup label="Phone Number" error={registerForm.formState.errors.phone?.message}>
              <div className="flex gap-2">
                <span className="bg-bg border border-border rounded-xl px-3 py-3 text-sm text-muted shrink-0">🇳🇵 +977</span>
                <Input placeholder="98XXXXXXXX" className="flex-1" {...registerForm.register('phone')} error={!!registerForm.formState.errors.phone} />
              </div>
            </FieldGroup>
            <FieldGroup label="Password" error={registerForm.formState.errors.password?.message}>
              <Input type="password" placeholder="Min. 8 characters" {...registerForm.register('password')} error={!!registerForm.formState.errors.password} />
            </FieldGroup>
            <Button type="submit" size="lg" className="w-full mt-1">Create Account</Button>
          </form>
        )}

        <div className="flex items-center gap-3 my-6">
          <span className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted">Or continue with</span>
          <span className="flex-1 h-px bg-border" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => socialLogin('Google')} className="flex items-center justify-center gap-2 border border-border rounded-xl py-2.5 text-sm font-medium hover:border-gold/50 transition-colors cursor-pointer">
            <GoogleIcon className="w-4 h-4" /> Google
          </button>
          <button onClick={() => socialLogin('Facebook')} className="flex items-center justify-center gap-2 border border-border rounded-xl py-2.5 text-sm font-medium hover:border-gold/50 transition-colors cursor-pointer">
            <FacebookIcon className="w-4 h-4" /> Facebook
          </button>
        </div>
      </div>
    </div>
  )
}
