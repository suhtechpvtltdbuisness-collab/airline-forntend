import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import { useApi } from '../../lib/useApi'
import { formValues } from '../../utils/form'
import { fallback } from '../home/searchConfig'
import { today } from '../home/SearchFields'
import BusLayout from './BusLayout'

export default function BusSearchPage() {
  const navigate = useNavigate()
  const live = useApi<(string | { name?: string })[]>('/b2c/buses/cities').data
  const names = live?.flatMap((item) => (typeof item === 'string' ? item : item.name ?? []))
  const cities = names?.length ? names : fallback.cities.map((city) => city.value)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    const values = formValues<Record<string, string>>(event)
    navigate(`/buses/results?${new URLSearchParams(values)}`)
  }

  return (
    <BusLayout title="Book your next bus journey" subtitle="Comfortable seats. Clear choices. A simpler way to travel.">
      <Card title="Search buses">
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <Field key={`from-${cities[0]}`} label="From city" name="from" options={cities} />
          <Field key={`to-${cities[1]}`} label="To city" name="to" options={cities} defaultValue={cities[1]} />
          <Field label="Journey date" name="date" type="date" min={today()} className="sm:col-span-2" required />
          <Button type="submit" className="sm:col-span-2">Search Buses</Button>
        </form>
      </Card>
    </BusLayout>
  )
}
