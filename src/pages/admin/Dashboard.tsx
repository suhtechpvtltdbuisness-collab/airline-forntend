import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { can, useAdmin } from '../../context/portals'
import { adminClient, query } from '../../lib/api'
import { Panel } from './kit'

const tiles = [
  { label: 'Customers', path: '/admin/customers', perm: 'customers:read', to: '/admin/customers' },
  { label: 'Pending inquiries', path: '/admin/partner-inquiries', params: { status: 'PENDING' }, perm: 'inquiries:read', to: '/admin/inquiries' },
  { label: 'Partners', path: '/admin/partners', perm: 'partners:read', to: '/admin/partners' },
  { label: 'Administrators', path: '/admin/admins', perm: 'admins:read', to: '/admin/admins' },
]

export default function Dashboard() {
  const { user } = useAdmin()
  const [counts, setCounts] = useState<Record<string, number | null>>({})

  useEffect(() => {
    tiles.filter((t) => can(user, t.perm)).forEach((t) =>
      adminClient.full(t.path + query({ limit: 1, ...t.params }), { auth: true })
        .then((res) => setCounts((c) => ({ ...c, [t.label]: res.meta?.total ?? 0 })))
        .catch(() => setCounts((c) => ({ ...c, [t.label]: null }))))
  }, [user])

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-navy">Welcome, {user?.name}</h1><p className="text-muted">Here is where the platform stands today.</p></div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.filter((t) => can(user, t.perm)).map((t) => (
          <Link key={t.label} to={t.to} className="rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <p className="text-sm text-muted">{t.label}</p>
            <p className="mt-1 text-4xl font-bold text-brand">{counts[t.label] === undefined ? '…' : counts[t.label] ?? '—'}</p>
          </Link>
        ))}
      </div>
      <Panel title="Your access"><p className="text-sm text-muted">Role <b className="text-navy">{user?.role}</b> · {user?.permissions.includes('*') ? 'all permissions' : `${user?.permissions.length} permissions`}</p></Panel>
    </div>
  )
}
