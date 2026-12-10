import { ChevronDown, ChevronRight, Headset, Menu, ReceiptIndianRupee } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { Category } from '../../lib/bills'
import { useApi } from '../../lib/useApi'
import { cn } from '../../utils/format'
import { SERVICES, labelOf } from './serviceCatalog'

const complaintLinks = [
  { label: 'Complaint Registration', to: '/recharge/bills/complaints' },
  { label: 'Complaint Tracking', to: '/recharge/bills/complaints/track' },
  { label: 'Search Transaction', to: '/recharge/bills/transactions' },
]

function Group({ icon, title, open, onToggle, scroll, children }: { icon: ReactNode; title: string; open: boolean; onToggle: () => void; scroll?: boolean; children: ReactNode }) {
  const Chevron = open ? ChevronDown : ChevronRight
  return (
    <div>
      <button type="button" onClick={onToggle} aria-expanded={open}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-3.5 text-left font-semibold text-navy hover:bg-soft">
        <span className="text-navy">{icon}</span>
        <span className="flex-1">{title}</span>
        <Chevron aria-hidden className="size-4 text-muted" />
      </button>
      {open && <ul className={cn('space-y-0.5 pb-2 pl-6', scroll && 'max-h-[26rem] overflow-y-auto')}>{children}</ul>}
    </div>
  )
}

function Item({ to, active, children }: { to: string; active: boolean; children: ReactNode }) {
  return (
    <li>
      <Link to={to} aria-current={active ? 'page' : undefined}
        className={cn('block rounded-xl px-3 py-2 text-sm font-medium', active ? 'bg-brand/10 font-semibold text-brand' : 'text-muted hover:bg-soft hover:text-navy')}>
        {children}
      </Link>
    </li>
  )
}

/** The left menu on every bill page: all Bharat Connect categories, then the complaint and search tools. */
export default function QuickMenu({ sticky = false }: { sticky?: boolean }) {
  const { pathname } = useLocation()
  const categories = useApi<Category[]>('/b2c/bills/categories').data
  const all = categories?.map((c) => ({ id: c.id, name: labelOf(c.id, c.name) })) ?? Object.keys(SERVICES).map((id) => ({ id, name: labelOf(id) }))
  const onTool = complaintLinks.some((l) => l.to === pathname)
  const [open, setOpen] = useState({ bills: !onTool, complaint: onTool })

  return (
    <nav aria-label="Quick Menu" className={cn('card overflow-hidden bg-white', sticky && 'lg:sticky lg:top-4')}>
      <p className="flex items-center gap-3 bg-linear-to-r from-navy to-[#1d4e6b] px-5 py-4 text-xl font-bold text-white">
        <Menu aria-hidden className="size-5 text-sun" /> Quick Menu
      </p>
      <div className="p-3">
        <Group icon={<ReceiptIndianRupee aria-hidden className="size-5" />} title="Recharge and Bills" open={open.bills} onToggle={() => setOpen({ ...open, bills: !open.bills })} scroll>
          {all.map(({ id, name }) => {
            const to = `/recharge/${id}`
            return <Item key={id} to={to} active={pathname === to || pathname.startsWith(`${to}/`)}>{name}</Item>
          })}
        </Group>
        <Group icon={<Headset aria-hidden className="size-5" />} title="Complaint" open={open.complaint} onToggle={() => setOpen({ ...open, complaint: !open.complaint })}>
          {complaintLinks.map(({ label, to }) => <Item key={to} to={to} active={pathname === to}>{label}</Item>)}
        </Group>
      </div>
    </nav>
  )
}
