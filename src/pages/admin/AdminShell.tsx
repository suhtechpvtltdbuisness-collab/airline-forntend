import { useState } from 'react'
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import logo from '../../assets/logo.png'
import { AdminProvider, can, useAdmin } from '../../context/portals'
import { cn } from '../../utils/format'
import { Btn } from './kit'

const nav = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/customers', label: 'Customers', perm: 'customers:read' },
  { to: '/admin/inquiries', label: 'Partner inquiries', perm: 'inquiries:read' },
  { to: '/admin/partners', label: 'Partners', perm: 'partners:read' },
  { to: '/admin/admins', label: 'Administrators', perm: 'admins:read' },
  { to: '/admin/roles', label: 'Roles', perm: 'roles:read' },
]

/** Provides the admin session to everything under /admin. */
export function AdminRoot() {
  return <AdminProvider><Outlet /></AdminProvider>
}

/** Sidebar layout; signed-out visitors go to the admin login. */
export function AdminLayout() {
  const { status, user, logout } = useAdmin()
  const location = useLocation()
  const navigate = useNavigate()
  const [menu, setMenu] = useState(false)
  if (status === 'loading') return <p className="grid min-h-screen place-items-center text-muted">Loading…</p>
  if (status === 'anon') return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />

  return (
    <div className="min-h-screen bg-soft lg:grid lg:grid-cols-[15rem_1fr]">
      <aside className={cn('bg-navy text-white lg:block', menu ? 'block' : 'hidden')}>
        <div className="flex h-16 items-center px-5"><Link to="/admin"><img src={logo} alt="Two2Pay admin" className="h-12 w-auto" /></Link></div>
        <nav className="grid gap-1 px-3 pb-4 text-sm font-semibold">
          {nav.filter((item) => !item.perm || can(user, item.perm)).map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setMenu(false)} className={({ isActive }) => cn('rounded-lg px-3 py-2', isActive ? 'bg-white/15 text-sun' : 'text-white/85 hover:bg-white/10')}>{item.label}</NavLink>
          ))}
        </nav>
      </aside>
      <div className="min-w-0">
        <header className="flex h-16 items-center justify-between border-b border-line bg-white px-4 lg:px-8">
          <button type="button" className="text-sm font-semibold text-navy lg:hidden" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
          <p className="hidden text-sm text-muted lg:block">Signed in as <b className="text-navy">{user?.name}</b> · {user?.role.replaceAll('_', ' ')}</p>
          <Btn variant="ghost" onClick={() => logout().then(() => navigate('/admin/login'))}>Logout</Btn>
        </header>
        <main className="p-4 lg:p-8"><Outlet /></main>
      </div>
    </div>
  )
}
