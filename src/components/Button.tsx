import { navigate } from '../lib/router'
import type { ReactNode } from 'react'

type ButtonProps = {
  to: string
  children: ReactNode
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Button({ to, children, variant = 'primary', size = 'md', className = '' }: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-bold tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-brand'
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }
  const variants = {
    primary: 'bg-accent text-brand shadow-lg shadow-accent/20 hover:bg-accent-dark hover:shadow-accent/30 hover:-translate-y-0.5',
    outline: 'border border-line text-ink hover:border-accent hover:text-accent',
    ghost: 'text-ink hover:text-accent',
  }

  return (
    <a href={`#/${to}`} onClick={() => navigate({ name: to as never })} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}>
      {children}
    </a>
  )
}
