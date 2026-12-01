import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { navLinks } from '../../data/site'
import { cn } from '../../utils/format'
import { UserIcon } from '../ui/icons'
import Logo from './Logo'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="bg-navy text-white">
      <div className="mx-auto flex max-w-[90rem] flex-wrap items-center px-4 py-4 lg:h-24 lg:flex-nowrap lg:px-16 lg:py-0">
        <Logo className="w-48 mix-blend-lighten sm:w-64" />
        <button className="ml-auto p-2 lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav
          className={cn(
            'order-last w-full flex-col text-sm font-semibold lg:order-none lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:justify-center lg:gap-16',
            open ? 'flex' : 'hidden',
          )}
        >
          {navLinks.map((link) => (
            <Link key={link.label} to={link.to} onClick={() => setOpen(false)} className="py-3">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link to="/login" className="ml-2 flex h-12 items-center gap-2 rounded-[0.625rem] bg-sun px-4 text-sm font-semibold text-ink lg:ml-0 lg:w-32 lg:px-6">
          <UserIcon className="size-5" /> Login
        </Link>
      </div>
    </header>
  )
}
