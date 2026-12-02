import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { can, useAdmin } from '../../context/portals'
import { adminClient } from '../../lib/api'
import { Badge, Btn, FilterBar, Input, Modal, Notice, Pager, Panel, Select, Table, fmtDate, useAction, useList } from './kit'

interface Partner {
  id: string; username?: string; agencyName: string; businessType: string; firstName: string; lastName: string; email: string
  mobile: string; state?: string | null; city?: string | null; pincode?: string | null; status: string; statusReason?: string | null
  assignedAdminId?: string | null; approvedAt?: string | null; lastLoginAt?: string | null; createdAt?: string
}
interface Admin { id: string; name: string; email: string }

export default function Partners() {
  const { user } = useAdmin()
  const [params, setParams] = useSearchParams()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [businessType, setBusinessType] = useState('')
  const { rows, meta, loading, error, reload } = useList<Partner>('/admin/partners', { page, search, status, businessType })
  const [target, setTarget] = useState<Partner | null>(null)
  const [admins, setAdmins] = useState<Admin[]>([])
  const [text, setText] = useState('')
  const [reject, setReject] = useState('')
  const [notice, setNotice] = useState('')
  const action = useAction()
  const manage = can(user, 'partners:manage')
  const approve = can(user, 'partners:approve')
  const assign = can(user, 'partners:assign')

  useEffect(() => {
    if (assign) adminClient.call<Admin[]>('/admin/admins?limit=100', { auth: true }).then(setAdmins).catch(() => setAdmins([]))
  }, [assign])

  // Deep link from an inquiry: /admin/partners?open=<id>
  const openId = params.get('open')
  useEffect(() => {
    if (!openId) return
    adminClient.call<Partner>(`/admin/partners/${openId}`, { auth: true }).then(setTarget).catch(() => undefined)
    setParams({}, { replace: true })
  }, [openId, setParams])

  const act = (fn: () => Promise<unknown>, success: string, refetch = true) =>
    action.run(async () => {
      await fn()
      setNotice(success); setText(''); setReject('')
      if (refetch && target) setTarget(await adminClient.call<Partner>(`/admin/partners/${target.id}`, { auth: true }))
      await reload()
    })
  const post = (path: string, body: unknown, method = 'POST') => adminClient.call(`/admin/partners/${target!.id}${path}`, { method, auth: true, body })

  const close = () => { setTarget(null); setNotice(''); setText(''); action.clear() }
  const pending = target?.status === 'PENDING_APPROVAL'

  return (
    <Panel title="Partners">
      <FilterBar>
        <Input label="Search" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} placeholder="Agency, name, username" />
        <Select label="Status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1) }} options={[{ value: '', label: 'All' }, 'PENDING_APPROVAL', 'ACTIVE', 'SUSPENDED', 'REJECTED']} />
        <Select label="Business type" value={businessType} onChange={(e) => { setBusinessType(e.target.value); setPage(1) }} options={[{ value: '', label: 'All' }, 'TRAVEL', 'BANKING']} />
      </FilterBar>
      {error && <Notice>{error}</Notice>}
      <Table<Partner> rows={rows} loading={loading} onRowClick={(p) => { setTarget(p); setNotice('') }} columns={[
        { label: 'Agency', render: (p) => <b className="text-navy">{p.agencyName}</b> },
        { label: 'Username', render: (p) => p.username ?? '—' },
        { label: 'Contact', render: (p) => `${p.firstName} ${p.lastName}` },
        { label: 'Type', render: (p) => p.businessType },
        { label: 'Status', render: (p) => <Badge value={p.status} /> },
        { label: 'Created', render: (p) => fmtDate(p.createdAt) },
      ]} />
      <Pager meta={meta} onPage={setPage} />
      {target && (
        <Modal title={target.agencyName} onClose={close}>
          <dl className="mb-4 grid grid-cols-[8rem_1fr] gap-y-2 text-sm">
            <dt className="text-muted">Status</dt><dd><Badge value={target.status} />{target.statusReason && <span className="ml-2 text-muted">{target.statusReason}</span>}</dd>
            <dt className="text-muted">Username</dt><dd>{target.username ?? 'Assigned on approval'}</dd>
            <dt className="text-muted">Contact</dt><dd>{target.firstName} {target.lastName}</dd>
            <dt className="text-muted">Email</dt><dd>{target.email}</dd>
            <dt className="text-muted">Mobile</dt><dd>{target.mobile}</dd>
            <dt className="text-muted">Location</dt><dd>{[target.city, target.state, target.pincode].filter(Boolean).join(', ') || '—'}</dd>
            <dt className="text-muted">Last login</dt><dd>{fmtDate(target.lastLoginAt)}</dd>
          </dl>
          {notice && <Notice kind="ok">{notice}</Notice>}
          {action.error && <Notice>{action.error}</Notice>}
          <div className="mt-4 space-y-4">
            {approve && pending && (
              <div className="space-y-2 rounded-xl border border-line p-3">
                <Input label="Username (optional; leave blank to generate)" value={text} onChange={(e) => setText(e.target.value)} />
                <Btn variant="sun" disabled={action.busy} onClick={() => act(() => post('/approve', text ? { username: text } : {}), 'Partner approved. An activation email was requested.')}>Approve</Btn>
                <Input label="Rejection reason (internal, at least 3 characters)" value={reject} onChange={(e) => setReject(e.target.value)} />
                <Btn variant="danger" disabled={action.busy || reject.trim().length < 3} onClick={() => act(() => post('/reject', { reason: reject }), 'Partner rejected.')}>Reject</Btn>
              </div>
            )}
            {manage && (target.status === 'ACTIVE' || target.status === 'SUSPENDED') && (
              <div className="space-y-2 rounded-xl border border-line p-3">
                <Input label="Reason (at least 3 characters)" value={text} onChange={(e) => setText(e.target.value)} />
                <div className="flex flex-wrap gap-2">
                  {target.status === 'ACTIVE'
                    ? <Btn variant="danger" disabled={action.busy || text.trim().length < 3} onClick={() => act(() => post('/status', { status: 'SUSPENDED', reason: text.trim() }, 'PATCH'), 'Partner suspended.')}>Suspend</Btn>
                    : <Btn disabled={action.busy || (text.length > 0 && text.trim().length < 3)} onClick={() => act(() => post('/status', { status: 'ACTIVE', ...(text.trim() && { reason: text.trim() }) }, 'PATCH'), 'Partner reinstated.')}>Reinstate</Btn>}
                  {approve && target.status === 'ACTIVE' && <Btn variant="ghost" disabled={action.busy} onClick={() => act(() => post('/activation-link', undefined), 'Activation link emailed.', false)}>Send activation link</Btn>}
                </div>
              </div>
            )}
            {assign && (
              <div className="flex items-end gap-2">
                <Select label="Assigned administrator" className="flex-1" value={target.assignedAdminId ?? ''} onChange={(e) => act(() => post('/assignment', { adminId: e.target.value || null }, 'PATCH'), 'Assignment updated.')} options={[{ value: '', label: 'Unassigned' }, ...admins.map((a) => ({ value: a.id, label: `${a.name} (${a.email})` }))]} />
              </div>
            )}
            {manage && (
              <form className="grid grid-cols-3 gap-2" onSubmit={(e) => {
                e.preventDefault()
                const f = new FormData(e.currentTarget)
                const body = Object.fromEntries(['state', 'city', 'pincode'].map((k) => [k, String(f.get(k) ?? '').trim()]).filter(([, v]) => v))
                void act(() => post('', body, 'PATCH'), 'Details updated.')
              }}>
                <Input label="State" name="state" defaultValue={target.state ?? ''} />
                <Input label="City" name="city" defaultValue={target.city ?? ''} />
                <Input label="Pincode" name="pincode" defaultValue={target.pincode ?? ''} pattern="[0-9]{6}" />
                <Btn type="submit" variant="ghost" disabled={action.busy} className="col-span-3">Save location</Btn>
              </form>
            )}
          </div>
        </Modal>
      )}
    </Panel>
  )
}
