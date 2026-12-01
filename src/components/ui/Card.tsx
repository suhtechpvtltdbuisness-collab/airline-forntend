import type { ReactNode } from 'react'
import { cn } from '../../utils/format'

interface Props {
  title?: ReactNode
  className?: string
  children: ReactNode
}

export default function Card({ title, className, children }: Props) {
  return (
    <section className={cn('rounded-2xl border border-line bg-white p-6', className)}>
      {title && <h2 className="mb-4 text-xl/7 font-semibold text-navy">{title}</h2>}
      {children}
    </section>
  )
}
