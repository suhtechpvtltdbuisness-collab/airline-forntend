import type { FormEvent, ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import artwork from '../../assets/auth.jpg'

interface Props {
  title: string
  subtitle: string
  next: string
  children: ReactNode
}

/** Demo only: there is no authentication service, so submitting just moves to the next screen. */
export default function AuthLayout({ title, subtitle, next, children }: Props) {
  const navigate = useNavigate()
  const submit = (event: FormEvent) => {
    event.preventDefault()
    navigate(next)
  }

  return (
    <div className="bg-soft">
      <div className="mx-auto grid max-w-[90rem] items-start gap-4 px-4 py-16 lg:grid-cols-[39rem_minmax(0,1fr)] lg:pr-20 lg:pl-18">
        <div className="relative hidden h-160 overflow-hidden rounded-3xl text-white lg:block">
          <img src={artwork} alt="" className="size-full object-cover" />
          <div className="absolute top-12 left-12">
            <p className="text-[2.5rem]/[3.25rem] font-bold">Go further.</p>
            <p className="mt-5 text-[2.5rem]/[3.25rem] font-bold text-sun">Travel better.</p>
            <p className="mt-2 max-w-[30rem] text-xl/7 font-semibold">One account for your next journey and everyday payments.</p>
          </div>
        </div>
        <form onSubmit={submit} className="space-y-4 rounded-3xl bg-white p-6 sm:p-12 sm:pt-13">
          <h1 className="text-3xl font-bold text-navy sm:text-[2.5rem]/[3.25rem]">{title}</h1>
          <p className="text-muted">{subtitle}</p>
          {children}
        </form>
      </div>
    </div>
  )
}
