import type { ReactNode } from 'react'
import { cn } from '../../utils/format'

interface Props {
  title?: ReactNode
  className?: string
  lift?: boolean
  children: ReactNode
}

export default function Card({ title, className, lift, children }: Props) {
  return (
    <section className={cn('card bg-white p-6', lift && 'card-lift', className)}>
      {title && <h2 className="mb-4 text-xl/7 font-semibold text-navy">{title}</h2>}
      {children}
    </section>
  )
}
