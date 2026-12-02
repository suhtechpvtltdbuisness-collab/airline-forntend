import { useEffect, useState, type FormEvent } from 'react'
import { can, useAdmin } from '../../context/portals'
import { adminClient } from '../../lib/api'
import { Badge, Btn, Input, Modal, Notice, Panel, Table, useAction, useList } from './kit'

interface Role { id: string; name: string; audience: string; description?: string; isSystem: boolean; permissions: string[] }
interface Permission { key: string; audience: string; description: string }

export default function Roles() {
  const { user } = useAdmin()
  const { rows, loading, error, reload } = useList<Role>('/admin/roles')
  const [catalog, setCatalog] = useState<Permission[]>([])
  const [editing, setEditing] = useState<Role | 'new' | null>(null)
  const [picked, setPicked] = useState<string[]>([])
  const action = useAction()
  const manage = can(user, 'roles:manage')

  useEffect(() => {
    adminClient.call<Permission[]>('/admin/permissions', { auth: true }).then(setCatalog).catch(() => setCatalog([]))
  }, [])

  const open = (role: Role | 'new') => { setEditing(role); setPicked(role === 'new' ? [] : role.permissions); action.clear() }
  const toggle = (key: string) => setPicked((p) => (p.includes(key) ? p.filter((k) => k !== key) : [...p, key]))

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const f = new FormData(event.currentTarget)
    void action.run(async () => {
      if (editing === 'new') await adminClient.call('/admin/roles', { method: 'POST', auth: true, body: { name: String(f.get('name')).trim().toUpperCase().replace(/\s+/g, '_'), audience: 'admin', description: f.get('description'), permissions: picked } })
      else if (editing) await adminClient.call(`/admin/roles/${editing.id}`, { method: 'PATCH', auth: true, body: { permissions: picked } })
      setEditing(null); await reload()
    })
  }

  const readOnly = editing !== 'new' && Boolean(editing?.isSystem)
  const choices = catalog.filter((p) => p.audience === 'admin' && p.key !== '*' && can(user, p.key))

  return (
    <Panel title="Roles" actions={manage && <Btn variant="sun" onClick={() => open('new')}>New role</Btn>}>
      {error && <Notice>{error}</Notice>}
      <Table<Role> rows={rows} loading={loading} onRowClick={open} columns={[
        { label: 'Role', render: (r) => <b className="text-navy">{r.name.replaceAll('_', ' ')}</b> },
        { label: 'Audience', render: (r) => r.audience },
        { label: 'Description', render: (r) => r.description ?? '—' },
        { label: 'Permissions', render: (r) => (r.permissions.includes('*') ? 'All' : r.permissions.length) },
        { label: 'Type', render: (r) => <Badge value={r.isSystem ? 'SYSTEM' : 'CUSTOM'} /> },
      ]} />
      {editing && (
        <Modal title={editing === 'new' ? 'New role' : editing.name.replaceAll('_', ' ')} onClose={() => setEditing(null)}>
          <form onSubmit={save} className="space-y-3">
            {action.error && <Notice>{action.error}</Notice>}
            {editing === 'new' && (<><Input label="Name" name="name" required minLength={2} /><Input label="Description" name="description" /></>)}
            {readOnly && <Notice kind="ok">System roles cannot be changed.</Notice>}
            <fieldset disabled={readOnly || !manage} className="space-y-1.5">
              <legend className="mb-1 text-sm font-medium text-navy">Permissions</legend>
              {(readOnly ? catalog.filter((p) => picked.includes(p.key) || (picked.includes('*') && p.key === '*')) : choices).map((p) => (
                <label key={p.key} className="flex items-start gap-2 text-sm">
                  <input type="checkbox" className="mt-1" checked={picked.includes(p.key)} onChange={() => toggle(p.key)} />
                  <span><b className="text-navy">{p.key}</b> <span className="text-muted">{p.description}</span></span>
                </label>
              ))}
            </fieldset>
            {!readOnly && manage && <><p className="text-xs text-muted">You can grant only permissions you hold yourself.</p><Btn type="submit" variant="sun" disabled={action.busy}>{action.busy ? 'Saving…' : 'Save role'}</Btn></>}
          </form>
        </Modal>
      )}
    </Panel>
  )
}
