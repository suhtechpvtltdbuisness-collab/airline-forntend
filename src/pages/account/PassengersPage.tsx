import { useState, type FormEvent } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import { customerClient, errorText } from '../../lib/api'
import { useApi } from '../../lib/useApi'
import AccountLayout from './AccountLayout'

interface SavedPassenger { id: string; name: string; age?: number; gender?: string }

const titleCase = (value = '') => value.charAt(0) + value.slice(1).toLowerCase()

export default function PassengersPage() {
  const { data, error, reload } = useApi<SavedPassenger[]>('/b2c/passengers', true)
  const [adding, setAdding] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState('')

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true)
    setFailure('')
    try {
      await action()
      reload()
      return true
    } catch (problem) {
      setFailure(errorText(problem))
      return false
    } finally {
      setBusy(false)
    }
  }

  const add = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const body = { name: String(form.get('name')).trim(), age: Number(form.get('age')), gender: String(form.get('gender')).toUpperCase() }
    if (await run(() => customerClient.call('/b2c/passengers', { method: 'POST', auth: true, body }))) setAdding(false)
  }

  const remove = (id: string) => run(() => customerClient.call(`/b2c/passengers/${encodeURIComponent(id)}`, { method: 'DELETE', auth: true }))

  return (
    <AccountLayout title="Saved Passengers" subtitle="Save details to make your next booking faster.">
      {!data && <p className="text-muted">{error || 'Loading passengers…'}</p>}
      {data && !data.length && <p className="text-muted">No saved passengers yet.</p>}
      {data?.map((passenger) => (
        <Card key={passenger.id} title={passenger.name}>
          <p className="mb-4 text-muted">{[passenger.age !== undefined && `${passenger.age} years`, titleCase(passenger.gender)].filter(Boolean).join(' · ')}</p>
          <Button variant="outline" disabled={busy} onClick={() => remove(passenger.id)}>Remove Passenger</Button>
        </Card>
      ))}
      {failure && <p role="alert" className="text-sm font-semibold text-red-600">{failure}</p>}
      {adding ? (
        <Card title="New passenger">
          <form onSubmit={add} className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" name="name" className="sm:col-span-2" required />
            <Field label="Age" name="age" type="number" min={0} max={120} required />
            <Field label="Gender" name="gender" options={['Male', 'Female', 'Other']} />
            <Button type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save Passenger'}</Button>
            <Button variant="outline" onClick={() => setAdding(false)}>Cancel</Button>
          </form>
        </Card>
      ) : (
        <Button onClick={() => setAdding(true)}>Add Passenger</Button>
      )}
    </AccountLayout>
  )
}
