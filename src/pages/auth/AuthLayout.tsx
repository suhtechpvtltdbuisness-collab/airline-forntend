import { Zap, ShieldCheck } from 'lucide-react'
import type { FormEvent, ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import artwork from '../../assets/auth.jpg'
import { cn } from '../../utils/format'

interface Props {
  title: string
  subtitle: string
  next: string
  children: ReactNode
}

const PlaneIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="size-7 text-[#1fa7ff]" aria-hidden>
    <path d="M21 16v-2l-8-5V3.500a1.500 1.500 0 0 0-3 0V9l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-5.500Z" />
  </svg>
)

const features = [
  { icon: <PlaneIcon />, label: 'Best Prices' },
  { icon: <ShieldCheck className="size-7 text-[#1fa7ff]" />, label: 'Secure & Reliable' },
  { icon: <Zap className="size-7 fill-sun text-sun" />, label: 'Instant Booking' },
]

/** Demo only: there is no authentication service, so submitting just moves to the next screen. */
export default function AuthLayout({ title, subtitle, next, children }: Props) {
  const navigate = useNavigate()
  const submit = (event: FormEvent) => {
    event.preventDefault()
    navigate(next)
  }

  return (
    <div className="bg-soft">
      <div className="mx-auto grid max-w-[90rem] items-stretch gap-3 px-4 py-10 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] lg:px-16 lg:py-12">
        <div className="card relative hidden min-h-[40rem] overflow-hidden rounded-3xl lg:block">
          <img src={artwork} alt="Go further. Travel better. Book travel and take care of your bills and recharges — all in one place." className="absolute inset-0 size-full object-cover object-left-top" />
          <ul className="absolute inset-x-7 bottom-7 flex items-center rounded-2xl bg-navy/85 px-3 py-4 text-base font-semibold text-white backdrop-blur">
            {features.map((feature, index) => (
              <li key={feature.label} className={cn('flex flex-1 items-center justify-center gap-3', index > 0 && 'border-l border-white/20')}>
                {feature.icon}
                {feature.label}
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={submit} className="card space-y-4 bg-white p-6 sm:p-9">
          <h1 className="text-3xl font-extrabold text-navy lg:text-[2.625rem]/[3rem]">{title}</h1>
          <p className="!mt-1 !mb-5 text-lg font-semibold text-[#3b74d6]">{subtitle}</p>
          {children}
        </form>
      </div>
    </div>
  )
}
