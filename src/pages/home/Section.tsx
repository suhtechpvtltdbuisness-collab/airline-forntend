import type { ReactNode } from 'react'

interface Props {
  title: string
  id?: string
  className?: string
  children: ReactNode
}

export default function Section({ title, id, className, children }: Props) {
  return (
    <section id={id} className={className}>
      <div className="mx-auto max-w-[90rem] px-4 lg:px-18">
        <h2 className="text-2xl font-bold text-navy md:text-[1.75rem]/9">{title}</h2>
        {children}
      </div>
    </section>
  )
}
