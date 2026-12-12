import React from 'react'
import { twMerge } from 'tailwind-merge'

const base = 'inline-flex items-center w-full justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed'

const variants = {
  primary: 'bg-blue-600 text-white hover:bg-blue-600/90',
  //secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200 border border-slate-300',
  //danger: 'bg-red-600 text-white hover:bg-red-700',
  //ghost: 'text-slate-600 hover:bg-orange-500/10 hover:text-orange-500',
  //used: 'bg-orange-500 text-white hover:bg-orange-500 hover:opacity-80',
  //used2: 'bg-white text-orange-500 hover:bg-white hover:opacity-80 border border-orange-500',
}

type ButtonProps = React.ComponentPropsWithoutRef<'button'> & {
  variant?: keyof typeof variants
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={twMerge(base, variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  )
}