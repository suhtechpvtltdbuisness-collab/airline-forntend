import { useState } from 'react'
import { Link } from 'react-router-dom'
import { can, useAdmin } from '../../context/portals'
import { adminClient } from '../../lib/api'
import { Badge, Btn, FilterBar, Input, Modal, Notice, Pager, Panel, Select, Table, fmtDate, useAction, useList } from './kit'

interface Inquiry {
  id: string; referenceNumber?: string; agencyName: string; businessType: string; firstName: string; lastName: string
  email: string; mobile: string; state?: string; city?: string; pincode?: string; message?: string; status: string
  createdAt?: string; partnerId?: string; note?: string
}

export default function Inquiries() {
  const { user } = useAdmin()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [businessType, setBusinessType] = useState('')
  const { rows, meta, loading, error, reload } = useList<Inquiry>('/admin/partner-inquiries', { page, search, status, businessType })
  const [target, setTarget] = useState<Inquiry | null>(null)
  const [note, setNote] = useState('')
  const [partnerId, setPartnerId] = useState('')
  const action = useAction()
  const manage = can(user, 'inquiries:manage')

  const open = async (row: Inquiry) => {
    setTarget(row); setNote(''); setPartnerId(row.partnerId ?? ''); action.clear()
    const full = await action.run(() => adminClient.call<Inquiry>(`/admin/partner-inquiries/${row.id}`, { auth: true }))
    if (full) { setTarget(full); setPartnerId(full.partnerId ?? '') }
  }

  const change = (next: 'UNDER_REVIEW' | 'REJECTED') =>
    action.run(async () => {
      const res = await adminClient.call<{ partnerId?: string; status?: string }>(`/admin/partner-inquiries/${target!.id}/status`, { method: 'PATCH', auth: true, body: { status: next, ...(note && { note }) } })
      setTarget({ ...target!, status: res?.status ?? next })
      if (res?.partnerId) setPartnerId(res.partnerId)
      await reload()
    })

  return (
    <Panel title="Partner inquiries">
      <FilterBar>
        <Input label="Search" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} placeholder="Agency, name, reference" />
        <Select label="Status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1) }} options={[{ value: '', label: 'All' }, 'PENDING', 'UNDER_REVIEW', 'APPROVED', 'REJECTED']} />
        <Select label="Business type" value={businessType} onChange={(e) => { setBusinessType(e.target.value); setPage(1) }} options={[{ value: '', label: 'All' }, 'TRAVEL', 'BANKING']} />
      </FilterBar>
      {error && <Notice>{error}</Notice>}
      <Table<Inquiry> rows={rows} loading={loading} onRowClick={open} columns={[
        { label: 'Reference', render: (i) => <b className="text-navy">{i.referenceNumber ?? i.id.slice(-6)}</b> },
        { label: 'Agency', render: (i) => i.agencyName },
        { label: 'Contact', render: (i) => `${i.firstName} ${i.lastName}` },
        { label: 'Type', render: (i) => i.businessType },
        { label: 'Status', render: (i) => <Badge value={i.status} /> },
        { label: 'Received', render: (i) => fmtDate(i.createdAt) },
      ]} />
      <Pager meta={meta} onPage={setPage} />
      {target && (
        <Modal title={target.agencyName} onClose={() => setTarget(null)}>
          <dl className="mb-4 grid grid-cols-[8rem_1fr] gap-y-2 text-sm">
            <dt className="text-muted">Reference</dt><dd>{target.referenceNumber ?? '—'}</dd>
            <dt className="text-muted">Status</dt><dd><Badge value={target.status} /></dd>
            <dt className="text-muted">Contact</dt><dd>{target.firstName} {target.lastName}</dd>
            <dt className="text-muted">Email</dt><dd>{target.email}</dd>
            <dt className="text-muted">Mobile</dt><dd>{target.mobile}</dd>
            <dt className="text-muted">Location</dt><dd>{[target.city, target.state, target.pincode].filter(Boolean).join(', ') || '—'}</dd>
            <dt className="text-muted">Message</dt><dd>{target.message ?? '—'}</dd>
            <dt className="text-muted">Received</dt><dd>{fmtDate(target.createdAt)}</dd>
          </dl>
          {action.error && <Notice>{action.error}</Notice>}
          {partnerId && <p className="my-3 text-sm">A partner record exists. <Link to={`/admin/partners?open=${partnerId}`} className="font-semibold text-navy underline">Open partner</Link> to approve or reject.</p>}
          {manage && (
            <div className="space-y-3">
              <Input label="Internal note (at least 3 characters to reject)" value={note} onChange={(e) => setNote(e.target.value)} />
              <div className="flex flex-wrap gap-2">
                <Btn disabled={action.busy} onClick={() => change('UNDER_REVIEW')}>Start review</Btn>
                <Btn variant="danger" disabled={action.busy || note.trim().length < 3} onClick={() => change('REJECTED')}>Reject</Btn>
              </div>
              <p className="text-xs text-muted">Starting a review creates the partner record, assigned to you. Approval happens on the Partners page.</p>
            </div>
          )}
        </Modal>
      )}
    </Panel>
  )
}
