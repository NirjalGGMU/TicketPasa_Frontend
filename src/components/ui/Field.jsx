import { forwardRef } from 'react'
import clsx from 'clsx'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

function fieldClasses(error, success) {
  return clsx(
    'w-full bg-card border rounded-xl px-4 py-3 text-sm text-white placeholder:text-muted/60 outline-none transition-colors duration-150',
    error
      ? 'border-cancelled focus:border-cancelled'
      : success
      ? 'border-confirmed focus:border-confirmed'
      : 'border-border focus:border-gold'
  )
}

export function Label({ children, required }) {
  return (
    <label className="block text-xs font-semibold uppercase tracking-wide text-muted mb-2">
      {children} {required && <span className="text-cancelled">*</span>}
    </label>
  )
}

export function FieldMessage({ error, success }) {
  if (!error && !success) return null
  return (
    <p className={clsx('mt-1.5 text-xs flex items-center gap-1', error ? 'text-cancelled' : 'text-confirmed')}>
      {error ? <AlertCircle size={13} /> : <CheckCircle2 size={13} />}
      {error || success}
    </p>
  )
}

export const Input = forwardRef(function Input({ className, error, success, ...props }, ref) {
  return <input ref={ref} className={clsx(fieldClasses(error, success), className)} {...props} />
})

export const Textarea = forwardRef(function Textarea({ className, error, success, rows = 5, ...props }, ref) {
  return <textarea ref={ref} rows={rows} className={clsx(fieldClasses(error, success), 'resize-none', className)} {...props} />
})

export const Select = forwardRef(function Select({ className, error, success, children, ...props }, ref) {
  return (
    <select ref={ref} className={clsx(fieldClasses(error, success), 'cursor-pointer', className)} {...props}>
      {children}
    </select>
  )
})

export function FieldGroup({ label, required, error, success, children }) {
  return (
    <div>
      {label && <Label required={required}>{label}</Label>}
      {children}
      <FieldMessage error={error} success={success} />
    </div>
  )
}
