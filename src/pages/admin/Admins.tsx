import { useEffect, useState, type FormEvent } from 'react'
import { can, useAdmin } from '../../context/portals'
import { adminClient } from '../../lib/api'
import { Badge, Btn, FilterBar, Input, Modal, Notice, Pager, Panel, Select, Table, fmtDate, useAction, useList } from './kit'

interface Staff { id: string; email: string; name: string; status: string; role: string; permissions: string[]; lastLoginAt?: string | null }
interface Role { id: string; name: string; audience: string }

export default function Admins() {
  const { user } = useAdmin()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const { rows, meta, loading, error, reload } = useList<Staff>('/admin/admins', { page, search, status })
  const [roles, setRoles] = useState<Role[]>([])
  const [creating, setCreating] = useState(false)
  const [target, setTarget] = useState<Staff | null>(null)
  const action = useAction()
  const manage = can(user, 'admins:manage')

  useEffect(() => {
    if (manage) adminClient.call<Role[]>('/admin/roles', { auth: true }).then((r) => setRoles(r.filter((x) => x.audience === 'admin'))).catch(() => setRoles([]))
  }, [manage])

  const create = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const f = new FormData(event.currentTarget)
    void action.run(async () => {
      await adminClient.call('/admin/admins', { method: 'POST', auth: true, body: { email: f.get('email'), name: f.get('name'), password: f.get('password'), roleId: f.get('roleId') } })
      setCreating(false); await reload()
    })
  }

  const update = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const f = new FormData(event.currentTarget)
    void action.run(async () => {
      await adminClient.call(`/admin/admins/${target!.id}`, { method: 'PATCH', auth: true, body: { name: f.get('name'), status: f.get('status') } })
      setTarget(null); await reload()
    })
  }

  return (
    <Panel title="Administrators" actions={manage && <Btn variant="sun" onClick={() => { setCreating(true); action.clear() }}>Add administrator</Btn>}>
      <FilterBar>
        <Input label="Search" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} placeholder="Name or email" />
        <Select label="Status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1) }} options={[{ value: '', label: 'All' }, 'ACTIVE', 'DISABLED']} />
      </FilterBar>
      {error && <Notice>{error}</Notice>}
      <Table<Staff> rows={rows} loading={loading} onRowClick={manage ? (a) => { setTarget(a); action.clear() } : undefined} columns={[
        { label: 'Name', render: (a) => <b className="text-navy">{a.name}</b> },
        { label: 'Email', render: (a) => a.email },
        { label: 'Role', render: (a) => a.role.replaceAll('_', ' ') },
        { label: 'Status', render: (a) => <Badge value={a.status} /> },
        { label: 'Last login', render: (a) => fmtDate(a.lastLoginAt) },
      ]} />
      <Pager meta={meta} onPage={setPage} />
      {creating && (
        <Modal title="Add administrator" onClose={() => setCreating(false)}>
          <form onSubmit={create} className="space-y-3">
            {action.error && <Notice>{action.error}</Notice>}
            <Input label="Name" name="name" required />
            <Input label="Email" name="email" type="email" required />
            <Input label="Initial password" name="password" type="password" minLength={12} required />
            <Select label="Role" name="roleId" options={roles.map((r) => ({ value: r.id, label: r.name.replaceAll('_', ' ') }))} required />
            <p className="text-xs text-muted">Ask the new administrator to set their own password with “Forgot password”.</p>
            <Btn type="submit" variant="sun" disabled={action.busy || !roles.length}>{action.busy ? 'Creating…' : 'Create administrator'}</Btn>
          </form>
        </Modal>
      )}
      {target && (
        <Modal title={target.email} onClose={() => setTarget(null)}>
          <form onSubmit={update} className="space-y-3">
            {action.error && <Notice>{action.error}</Notice>}
            <Input label="Name" name="name" defaultValue={target.name} required />
            <Select label="Status" name="status" defaultValue={target.status} options={['ACTIVE', 'DISABLED']} />
            <p className="text-xs text-muted">Disabling ends all of this administrator’s sessions. You cannot change your own status.</p>
            <Btn type="submit" disabled={action.busy}>Save changes</Btn>
          </form>
        </Modal>
      )}
    </Panel>
  )
}
