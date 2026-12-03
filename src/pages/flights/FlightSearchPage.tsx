import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import { useApi } from '../../lib/useApi'
import { formValues } from '../../utils/form'
import { fallback } from '../home/searchConfig'
import { today } from '../home/SearchFields'
import FlightLayout from './FlightLayout'

export default function FlightSearchPage() {
  const navigate = useNavigate()
  const live = useApi<{ code?: string; city?: string; name?: string }[]>('/b2c/flights/airports').data
  const names = live?.flatMap(({ code, city, name }) => (code ? [`${city ?? name ?? code} (${code})`] : []))
  const airports = names?.length ? names : fallback.airports.map((airport) => airport.label)
  const code = (label: string) => label.slice(-4, -1)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    const values = formValues<Record<string, string>>(event)
    const search = new URLSearchParams({ from: code(values.from), to: code(values.to), date: values.date, adults: values.adults, ...(values.return && { return: values.return }) })
    navigate(`/flights/results?${search}`)
  }

  return (
    <FlightLayout title="Find your next flight" subtitle="Go further with simple search and clear fares.">
      <Card title="Where would you like to go?">
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <Field key={`from-${airports[0]}`} label="From city" name="from" options={airports} />
          <Field key={`to-${airports[1]}`} label="To city" name="to" options={airports} defaultValue={airports[1]} />
          <Field label="Departure" name="date" type="date" min={today()} required />
          <Field label="Return (optional)" name="return" type="date" min={today()} />
          <Field label="Passengers" name="adults" type="number" min={1} max={9} defaultValue={1} required />
          <Button type="submit" className="sm:col-span-2">Search Flights</Button>
        </form>
      </Card>
      <Card title="Plan a little. Travel a lot.">
        <p className="text-muted">Compare fares, check baggage and review your trip before you pay.</p>
      </Card>
    </FlightLayout>
  )
}
