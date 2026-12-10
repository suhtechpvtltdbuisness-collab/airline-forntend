import { Bus, Menu, Plane, X } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '../../utils/format'
import { useAuth } from '../../context/AuthContext'
import { UserIcon } from '../ui/icons'
import BrandMark from '../../pages/bills/BrandMark'
import Logo from './Logo'

// The three services as raised tiles. Bill payment carries the Bharat Connect B mnemonic (brand rule: entry point).
const services: { label: string; to: string; icon: ReactNode }[] = [
  { label: 'Flights', to: '/flights', icon: <Plane aria-hidden className="size-6 text-brand" /> },
  { label: 'Buses', to: '/buses', icon: <Bus aria-hidden className="size-6 text-brand" /> },
  { label: 'Recharge and Bills', to: '/recharge', icon: <BrandMark name="b-mnemonic" /> },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { status, user } = useAuth()
  const signedIn = status === 'authed'
  const name = user?.firstName?.trim() || 'My Account'
  return (
    <header className="bg-navy text-white">
      <div className="mx-auto flex max-w-[90rem] flex-wrap items-center gap-y-2 px-4 py-2 lg:h-[5.5rem] lg:flex-nowrap lg:px-16 lg:py-0">
        <Logo className="h-12 w-auto sm:h-14" />
        <button className="ml-auto p-2 lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={cn('order-last w-full flex-col gap-2 pb-2 lg:order-none lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:items-center lg:justify-center lg:gap-4 lg:pb-0', open ? 'flex' : 'hidden')}>
          {services.map(({ label, to, icon }) => {
            const active = pathname.startsWith(to)
            return (
              <Link key={to} to={to} onClick={() => setOpen(false)} aria-current={active ? 'page' : undefined}
                className={cn('flex h-14 items-center gap-3 rounded-xl border-2 bg-white px-4 text-base font-bold text-navy shadow-[0_0.25rem_0_rgb(0_0_0/0.25)] transition hover:-translate-y-0.5',
                  active ? 'border-sun' : 'border-transparent')}>
                {icon}
                {label}
              </Link>
            )
          })}
          <Link to="/help" onClick={() => setOpen(false)} className="py-2 text-sm font-semibold lg:ml-4 lg:py-0">Support</Link>
        </nav>
        <Link to={signedIn ? '/account' : '/login'} className="flex h-10 items-center gap-1.5 whitespace-nowrap rounded-[0.625rem] bg-sun px-2.5 text-xs sm:ml-2 sm:h-11 sm:gap-2 sm:px-4 sm:text-sm font-semibold text-ink lg:ml-0 lg:px-5">
          <UserIcon className="size-4 sm:size-5" /> {signedIn ? name : 'Login / Signup'}
        </Link>
      </div>
    </header>
  )
}
