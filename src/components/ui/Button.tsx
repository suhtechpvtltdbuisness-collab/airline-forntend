import type { ButtonHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/format'

const styles = {
  primary: 'bg-brand text-white disabled:opacity-45',
  outline: 'border border-line bg-white text-navy disabled:opacity-45',
  sun: 'bg-sun text-ink',
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof styles; to?: string }

export default function Button({ variant = 'primary', to, className, type = 'button', ...props }: Props) {
  const classes = cn('flex h-13 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold', styles[variant], className)
  if (to) return <Link to={to} className={classes}>{props.children}</Link>
  return <button type={type} className={classes} {...props} />
}
