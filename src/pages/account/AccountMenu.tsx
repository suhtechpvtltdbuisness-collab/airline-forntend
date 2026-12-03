import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { cn } from '../../utils/format'

// `highlight` marks the entries the design shows as active.
const items = [
  { label: 'Dashboard', to: '/account', highlight: true },
  { label: 'My Profile', to: '/account/profile', highlight: true },
  { label: 'My Flight Bookings', to: '/account/bookings?type=FLIGHT' },
  { label: 'My Bus Bookings', to: '/account/bookings?type=BUS' },
  { label: 'Recharge History', to: '/account/recharges', highlight: true },
  { label: 'Payment History', to: '/account/payments' },
  { label: 'Saved Passengers', to: '/account/passengers', highlight: true },
  { label: 'Refund Status', to: '/account/refund' },
  { label: 'Help & Support', to: '/help' },
]

export default function AccountMenu() {
  const { pathname } = useLocation()
  const { logout } = useAuth()
  const navigate = useNavigate()
  return (
    <nav className="grid grid-cols-2 rounded-2xl bg-navy py-4 text-sm font-semibold text-white lg:block">
      {items.map(({ label, to, highlight }) => (
        <Link key={label} to={to} className={cn('flex h-9 items-center px-6', highlight && pathname === to && 'text-sun')}>{label}</Link>
      ))}
      <button type="button" onClick={() => logout().then(() => navigate('/login'))} className="flex h-9 items-center px-6 text-left">Logout</button>
    </nav>
  )
}
