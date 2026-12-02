import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { navLinks } from '../../data/site'
import { cn } from '../../utils/format'
import { useAuth } from '../../context/AuthContext'
import { UserIcon } from '../ui/icons'
import Logo from './Logo'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { status, user } = useAuth()
  const signedIn = status === 'authed'
  const name = user?.firstName?.trim() || 'My Account'
  return (
    <header className="bg-navy text-white">
      <div className="mx-auto flex max-w-[90rem] flex-wrap items-center px-4 py-2 lg:h-[4.5rem] lg:flex-nowrap lg:px-16 lg:py-0">
        <Logo className="h-12 w-auto sm:h-14" />
        <button className="ml-auto p-2 lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav
          className={cn(
            'order-last w-full flex-col text-sm font-semibold lg:order-none lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:justify-center lg:gap-16',
            open ? 'flex' : 'hidden',
          )}
        >
          {navLinks.map((link, index) => (
            <Link key={link.label} to={link.to} onClick={() => setOpen(false)} className={cn('group relative py-3 lg:self-center', index === 0 && 'lg:ml-auto', index === navLinks.length - 1 && 'lg:ml-auto lg:mr-8')}>
              {link.label}
              <span className="absolute inset-x-0 bottom-1 h-0.5 origin-left scale-x-0 bg-sun transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>
        <Link to={signedIn ? '/account' : '/login'} className="flex h-10 items-center gap-1.5 whitespace-nowrap rounded-[0.625rem] bg-sun px-2.5 text-xs sm:ml-2 sm:h-11 sm:gap-2 sm:px-4 sm:text-sm font-semibold text-ink lg:ml-0 lg:px-5">
          <UserIcon className="size-4 sm:size-5" /> {signedIn ? name : 'Login / Signup'}
        </Link>
      </div>
    </header>
  )
}
