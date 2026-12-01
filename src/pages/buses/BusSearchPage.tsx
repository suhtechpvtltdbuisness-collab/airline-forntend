import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import BusLayout from './BusLayout'

export default function BusSearchPage() {
  const navigate = useNavigate()
  const submit = (event: FormEvent) => {
    event.preventDefault()
    navigate('/buses/results')
  }

  return (
    <BusLayout title="Book your next bus journey" subtitle="Comfortable seats. Clear choices. A simpler way to travel.">
      <Card title="Search buses">
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <Field label="From city" options={['Delhi']} />
          <Field label="To city" options={['Jaipur']} />
          <Field label="Journey date" options={['05 December 2026']} />
          <Field label="Return date (optional)" placeholder="Add a return date" />
          <Button type="submit" className="sm:col-span-2">Search Buses</Button>
        </form>
      </Card>
    </BusLayout>
  )
}
