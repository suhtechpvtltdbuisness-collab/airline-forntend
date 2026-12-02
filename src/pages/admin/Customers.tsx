import { useState } from 'react'
import { can, useAdmin } from '../../context/portals'
import { adminClient } from '../../lib/api'
import { Badge, Btn, FilterBar, Input, Modal, Notice, Pager, Panel, Select, Table, fmtDate, fullName, useAction, useList } from './kit'

interface Customer { id: string; firstName?: string; lastName?: string; mobile?: string; countryCode?: string; email?: string; status: string; createdAt?: string; lastLoginAt?: string }

export default function Customers() {
  const { user } = useAdmin()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const { rows, meta, loading, error, reload } = useList<Customer>('/admin/customers', { page, search, status })
  const [target, setTarget] = useState<Customer | null>(null)
  const [reason, setReason] = useState('')
  const action = useAction()
  const manage = can(user, 'customers:manage')

  const apply = (next: 'BLOCKED' | 'ACTIVE') =>
    action.run(async () => {
      await adminClient.call(`/admin/customers/${target!.id}/status`, { method: 'PATCH', auth: true, body: { status: next, ...(reason && { reason }) } })
      setTarget(null); setReason(''); await reload()
    })

  return (
    <Panel title="Customers">
      <FilterBar>
        <Input label="Search" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} placeholder="Name, mobile or email" />
        <Select label="Status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1) }} options={[{ value: '', label: 'All' }, 'ACTIVE', 'BLOCKED']} />
      </FilterBar>
      {error && <Notice>{error}</Notice>}
      <Table<Customer> rows={rows} loading={loading} onRowClick={setTarget} columns={[
        { label: 'Name', render: (c) => <b className="text-navy">{fullName(c)}</b> },
        { label: 'Mobile', render: (c) => `${c.countryCode ?? ''} ${c.mobile ?? ''}` },
        { label: 'Email', render: (c) => c.email ?? '—' },
        { label: 'Status', render: (c) => <Badge value={c.status} /> },
        { label: 'Joined', render: (c) => fmtDate(c.createdAt) },
      ]} />
      <Pager meta={meta} onPage={setPage} />
      {target && (
        <Modal title={fullName(target)} onClose={() => { setTarget(null); action.clear() }}>
          <dl className="mb-4 grid grid-cols-[8rem_1fr] gap-y-2 text-sm">
            <dt className="text-muted">Mobile</dt><dd>{target.countryCode} {target.mobile}</dd>
            <dt className="text-muted">Email</dt><dd>{target.email ?? '—'}</dd>
            <dt className="text-muted">Status</dt><dd><Badge value={target.status} /></dd>
            <dt className="text-muted">Joined</dt><dd>{fmtDate(target.createdAt)}</dd>
            <dt className="text-muted">Last login</dt><dd>{fmtDate(target.lastLoginAt)}</dd>
          </dl>
          {action.error && <Notice>{action.error}</Notice>}
          {manage ? (
            <div className="space-y-3">
              <Input label="Reason (optional, internal)" value={reason} onChange={(e) => setReason(e.target.value)} />
              {target.status === 'BLOCKED'
                ? <Btn variant="primary" disabled={action.busy} onClick={() => apply('ACTIVE')}>Unblock customer</Btn>
                : <Btn variant="danger" disabled={action.busy} onClick={() => apply('BLOCKED')}>Block customer</Btn>}
              <p className="text-xs text-muted">Blocking signs the customer out immediately.</p>
            </div>
          ) : <p className="text-sm text-muted">You can view customers but not change them.</p>}
        </Modal>
      )}
    </Panel>
  )
}
