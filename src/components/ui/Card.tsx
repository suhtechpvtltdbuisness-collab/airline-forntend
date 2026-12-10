import type { ReactNode } from 'react'
import { cn } from '../../utils/format'

interface Props {
  title?: ReactNode
  /** A step number such as "01": shows the numbered header used on the bill payment screens. */
  step?: string
  subtitle?: ReactNode
  /** Shown at the right of a numbered header, such as a status. */
  aside?: ReactNode
  className?: string
  lift?: boolean
  children: ReactNode
}

export default function Card({ title, step, subtitle, aside, className, lift, children }: Props) {
  if (step) {
    return (
      <section className={cn('card overflow-hidden bg-white', lift && 'card-lift', className)}>
        <header className="flex items-center gap-4 border-b border-line px-6 py-5">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-brand/20 bg-brand/10 text-sm font-bold text-brand">{step}</span>
          <div className="min-w-0 flex-1">
            <h2 className="text-xl/7 font-semibold text-navy">{title}</h2>
            {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
          </div>
          {aside}
        </header>
        <div className="p-6">{children}</div>
      </section>
    )
  }
  return (
    <section className={cn('card bg-white p-6', lift && 'card-lift', className)}>
      {title && <h2 className="mb-4 text-xl/7 font-semibold text-navy">{title}</h2>}
      {children}
    </section>
  )
}
