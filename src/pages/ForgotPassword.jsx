import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { FieldGroup, Input } from '../components/ui/Field'
import Button from '../components/ui/Button'
import Logo from '../components/icons/Logo'

const emailSchema = z.object({ email: z.string().email('Enter a valid email address') })
const passwordSchema = z
  .object({
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, { message: 'Passwords do not match', path: ['confirm'] })

function strengthOf(pw = '') {
  let score = 0
  if (pw.length >= 8) score++
  if (/[A-Z]/.test(pw)) score++
  if (/[0-9]/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  return score
}

const STRENGTH_LABEL = ['Too weak', 'Weak', 'Okay', 'Good', 'Strong']

export default function ForgotPassword() {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  const emailForm = useForm({ resolver: zodResolver(emailSchema) })
  const pwForm = useForm({ resolver: zodResolver(passwordSchema) })
  const password = pwForm.watch('password') || ''
  const strength = strengthOf(password)

  function onSendLink(data) {
    setEmail(data.email)
    setStep(2)
  }

  function onSetPassword() {
    toast.success('Password updated! Please log in.')
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24 bg-bg">
      <div className="w-full max-w-md bg-card border border-border rounded-2xl p-6 md:p-8">
        <div className="flex justify-center mb-6">
          <Logo />
        </div>

        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${s <= step ? 'bg-gold text-black' : 'bg-white/10 text-muted'}`}>
                {s < step ? <CheckCircle2 size={14} /> : s}
              </div>
              {s < 3 && <div className={`w-8 h-0.5 ${s < step ? 'bg-gold' : 'bg-white/10'}`} />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div>
            <h1 className="font-display font-bold text-2xl text-center mb-2">Forgot Password?</h1>
            <p className="text-muted text-sm text-center mb-6">Enter your email address and we’ll send you a link to reset your password.</p>
            <form onSubmit={emailForm.handleSubmit(onSendLink)} className="flex flex-col gap-4">
              <FieldGroup label="Email Address" error={emailForm.formState.errors.email?.message}>
                <Input placeholder="e.g. name@cinema.com" {...emailForm.register('email')} error={!!emailForm.formState.errors.email} />
              </FieldGroup>
              <Button type="submit" size="lg" className="w-full">Send Reset Link →</Button>
            </form>
            <Link to="/login" className="block text-center text-sm text-muted hover:text-white mt-5 transition-colors">
              Back to Login
            </Link>
          </div>
        )}

        {step === 2 && (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-5">
              <Mail className="text-gold" size={28} />
            </div>
            <h1 className="font-display font-bold text-2xl mb-2">Check your email</h1>
            <p className="text-muted text-sm mb-1">We’ve sent a password reset link to</p>
            <p className="font-semibold mb-6">{email}</p>
            <Button size="lg" className="w-full mb-3" onClick={() => setStep(3)}>
              I’ve reset it — continue
            </Button>
            <button onClick={() => toast.success('Reset link resent!')} className="text-sm text-gold hover:underline cursor-pointer">
              Didn’t get it? Resend link
            </button>
            <Link to="/login" className="flex items-center justify-center gap-1.5 text-sm text-muted hover:text-white mt-6 transition-colors">
              <ArrowLeft size={13} /> Back to Login
            </Link>
          </div>
        )}

        {step === 3 && (
          <div>
            <h1 className="font-display font-bold text-2xl text-center mb-2">Set a new password</h1>
            <p className="text-muted text-sm text-center mb-6">Make it strong — you’ll use this to log in from now on.</p>
            <form onSubmit={pwForm.handleSubmit(onSetPassword)} className="flex flex-col gap-4">
              <FieldGroup label="New Password" error={pwForm.formState.errors.password?.message}>
                <Input type="password" placeholder="Min. 8 characters" {...pwForm.register('password')} error={!!pwForm.formState.errors.password} />
              </FieldGroup>

              {password && (
                <div>
                  <div className="flex gap-1.5 mb-1.5">
                    {[0, 1, 2, 3].map((i) => (
                      <span key={i} className={`h-1.5 flex-1 rounded-full ${i < strength ? 'bg-gold' : 'bg-white/10'}`} />
                    ))}
                  </div>
                  <p className="text-xs text-muted">{STRENGTH_LABEL[strength]}</p>
                </div>
              )}

              <FieldGroup label="Confirm Password" error={pwForm.formState.errors.confirm?.message}>
                <Input type="password" placeholder="Re-enter password" {...pwForm.register('confirm')} error={!!pwForm.formState.errors.confirm} />
              </FieldGroup>
              <Button type="submit" size="lg" className="w-full">Update Password</Button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
