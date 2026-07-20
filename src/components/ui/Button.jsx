import { forwardRef } from 'react'
import clsx from 'clsx'
import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-gold text-black hover:bg-gold-dark disabled:bg-gold/40 disabled:text-black/50',
  outline: 'border border-border text-white hover:border-gold hover:text-gold bg-transparent disabled:opacity-40',
  ghost: 'text-muted hover:text-white bg-transparent',
  danger: 'bg-cancelled text-white hover:bg-red-600 disabled:opacity-40',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-7 py-3.5 text-base rounded-xl gap-2',
}

const Button = forwardRef(function Button(
  { as, to, variant = 'primary', size = 'md', className, children, disabled, ...props },
  ref
) {
  const cls = clsx(
    'inline-flex items-center justify-center font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer disabled:cursor-not-allowed',
    variants[variant],
    sizes[size],
    className
  )

  if (to) {
    return (
      <Link ref={ref} to={to} className={cls} aria-disabled={disabled} {...props}>
        {children}
      </Link>
    )
  }

  const Comp = as || 'button'
  return (
    <Comp ref={ref} className={cls} disabled={disabled} {...props}>
      {children}
    </Comp>
  )
})

export default Button
